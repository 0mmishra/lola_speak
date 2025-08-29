import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

export default function VideoPlayer() {
  const videoRef = useRef(null);

  const [script, setScript] = useState([]);
  const [idx, setIdx] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");

  // ✅ Greeting lesson script only
  const defaultScript = [
    { time: 13, expected: "Hello" },
    { time: 18, expected: "Good morning" },
    { time: 22, expected: "Good afternoon" },
    { time: 25, expected: "Good evening" },
    { time: 29, expected: "How are you" },
    { time: 35, expected: "I’m fine, thank you" },
    { time: 38, expected: "Nice to meet you" }
  ];

  useEffect(() => {
    // Try to load script1.json, fallback to default
    fetch("/script1.json")
      .then((r) => {
        if (!r.ok) throw new Error("Not found");
        return r.json();
      })
      .then((data) => setScript(data))
      .catch(() => setScript(defaultScript));
  }, []);

  // ✅ Pause video at checkpoints
  useEffect(() => {
    const video = videoRef.current;
    if (!video || script.length === 0) return;

    const checkTime = () => {
      const target = script[idx]?.time;
      if (target && Math.floor(video.currentTime) === Math.floor(target)) {
        video.pause();
        startListening();
      }
    };

    video.addEventListener("timeupdate", checkTime);
    return () => video.removeEventListener("timeupdate", checkTime);
  }, [script, idx]);

  // ✅ Speech recognition
  const startListening = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert("Speech Recognition not supported in this browser.");
      return;
    }

    const recognition = new SR();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    setIsListening(true);
    recognition.start();

    recognition.onresult = (e) => {
      const said = e.results[0][0].transcript;
      setTranscript(said);
      setIsListening(false);

      const expected = script[idx]?.expected?.trim();
      const ok =
        expected && expected.length > 0
          ? said.toLowerCase().includes(expected.toLowerCase())
          : true;

      if (ok) {
        setIdx((n) => n + 1);
        videoRef.current?.play();
      } else {
        alert("❌ Try again");
        startListening();
      }
    };

    recognition.onerror = () => {
      setIsListening(false);
      alert("Speech error. Try again.");
    };
  };

  return (
    <div className="lesson-container">
  <h2>Lesson 1 – Greeting</h2>

  <div className="video-wrapper">
    <video ref={videoRef} controls>
      <source src="/greeting.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  </div>


      {/* ✅ Info */}
      <p>
        Expected:{" "}
        {script[idx]?.expected ? (
          <strong>{script[idx].expected}</strong>
        ) : script.length === 0 ? (
          <span>⚠️ No script available</span>
        ) : (
          <em>✔ Lesson completed!</em>
        )}
      </p>

      <p>Your Speech: {transcript}</p>
      <p>{isListening ? "🎤 Listening..." : ""}</p>
      <p>
        Checkpoint {Math.min(idx + 1, script.length)} / {script.length}
      </p>

      <Link to="/">← Back to Lessons</Link>
    </div>
  );
}
