import React, { useState } from "react";
import "./App.css"; 

const WORKER_URL = import.meta.env.VITE_WORKER_URL;

export default function App() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");
  const [audioUrl, setAudioUrl] = useState("");

  const handleSpeak = async () => {
    if (!text.trim()) {
      alert("Please enter some text!");
      return;
    }

    setStatus(" Generating speech...");
    setAudioUrl("");

    try {
      const res = await fetch(WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      if (!res.ok) throw new Error("Server error");

      const arrayBuffer = await res.arrayBuffer();
      const blob = new Blob([arrayBuffer], { type: "audio/mp3" });
      const url = URL.createObjectURL(blob);
      setAudioUrl(url);
      setStatus(" Playing speech");
      const audio = new Audio(url);
      audio.play();
    } catch (err) {
      setStatus(" Error: " + err.message);
    }
  };

  return (
    <div className="app-container">
      <h1> Multilingual Text-to-Speech</h1>
      <p>
        Type a sentence mixing Hindi & English
      </p>

      <textarea
        className="tts-textarea"
        placeholder="Enter your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <br />
      <button className="tts-button" onClick={handleSpeak}>
         Speak
      </button>

      <div className="tts-status">{status}</div>

      {audioUrl && (
        <audio className="tts-audio" src={audioUrl} controls autoPlay />
      )}
    </div>
  );
}
