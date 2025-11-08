export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    // Handle CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    // Only POST allowed
    if (request.method !== "POST") {
      return new Response("Only POST allowed", { status: 405, headers: corsHeaders });
    }

    try {
      const { text } = await request.json();
      if (!text) {
        return new Response("Missing text", { status: 400, headers: corsHeaders });
      }

      // Detect if Hindi script is present
      const hasHindi = /[\u0900-\u097F]/.test(text);
      let lang = "en";

      // If contains Hindi, use Hindi voice model
      if (hasHindi) {
        lang = "hi";
      }

      // If it's mixed (English + Hindi), choose multilingual fallback
      const hasEnglish = /[A-Za-z]/.test(text);
      if (hasHindi && hasEnglish) {
        lang = "hi"; 
      }

      // Call the open-source multilingual TTS model via Workers AI
      const result = await env.AI.run("@cf/myshell-ai/melotts", {
        prompt: text,
        lang, 
      });

      // Convert base64 → binary
      const audioBase64 = result.audio;
      const audioBytes = Uint8Array.from(atob(audioBase64), (c) => c.charCodeAt(0));

      // Return MP3 audio
      return new Response(audioBytes, {
        headers: {
          "Content-Type": "audio/mp3",
          "Content-Length": audioBytes.length.toString(),
          ...corsHeaders,
        },
      });
    } catch (e) {
      return new Response(JSON.stringify({ error: e.message }), {
        status: 500,
        headers: corsHeaders,
      });
    }
  },
};
