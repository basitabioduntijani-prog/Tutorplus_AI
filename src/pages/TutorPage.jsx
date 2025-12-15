import React, { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { processVoiceQuery } from "../services/api";

export default function TutorPage() {
  const location = useLocation();

  const language = location.state?.language || "English";
  const subject = location.state?.subject || "General Studies";

  const CHAT_KEY = `tutorplus_chat_${subject}`;

  const [mode, setMode] = useState("tutor");
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState(() => {
    try {
      const saved = localStorage.getItem(CHAT_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      {
        sender: "ai",
        text: `Hello 👋 I’m your AI tutor for **${subject}**. Ask me anything!`,
      },
    ];
  });

  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const chatEndRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const streamRef = useRef(null);

  /* ---------------- AUTO SCROLL ---------------- */
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, isTyping]);

  /* ---------------- TEXT MESSAGE ---------------- */
  const handleSendMessage = () => {
    if (!message.trim()) return;

    const updated = [...chat, { sender: "student", text: message }];
    setChat(updated);
    setMessage("");
    localStorage.setItem(CHAT_KEY, JSON.stringify(updated));

    setIsTyping(true);

    // ⛔ Replace with real AI call later
    setTimeout(() => {
      const aiReply = `Here’s a clear explanation of **${subject}** 👇\n\n${message}`;
      setIsTyping(false);

      setChat((prev) => {
        const finalChat = [...prev, { sender: "ai", text: aiReply }];
        localStorage.setItem(CHAT_KEY, JSON.stringify(finalChat));
        return finalChat;
      });
    }, 1200);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  /* ---------------- VOICE RECORDING ---------------- */
  const startRecording = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      alert("Audio recording not supported");
      return;
    }

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    streamRef.current = stream;

    const recorder = new MediaRecorder(stream, { mimeType: "audio/webm" });
    mediaRecorderRef.current = recorder;
    audioChunksRef.current = [];

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) audioChunksRef.current.push(e.data);
    };

    recorder.onstop = uploadVoice;
    recorder.start();
    setIsRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
    streamRef.current?.getTracks().forEach((t) => t.stop());
    setIsRecording(false);
  };

  const uploadVoice = async () => {
    try {
      const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
      const audioFile = new File([blob], "voice.webm", { type: "audio/webm" });

      setChat((prev) => [
        ...prev,
        { sender: "student", text: "🎤 Voice message sent" },
      ]);

      setIsTyping(true);

      const data = await processVoiceQuery(
        audioFile,
        subject,
        language.toLowerCase().startsWith("en") ? "en" : "fr"
      );

      const aiText =
        data.response_text || data.answer || "I couldn’t hear clearly.";

      setChat((prev) => [...prev, { sender: "ai", text: aiText }]);
    } catch (err) {
      alert("Voice processing failed");
      console.error(err);
    } finally {
      setIsTyping(false);
    }
  };

  /* ---------------- TEST MODE ---------------- */
  const testQuestion = {
    question: `What best describes ${subject}?`,
    options: ["Definition", "Example", "Language", "None"],
    answer: "Definition",
  };

  const [selectedOption, setSelectedOption] = useState("");
  const [testFeedback, setTestFeedback] = useState("");

  const handleTestSubmit = () => {
    setTestFeedback(
      selectedOption === testQuestion.answer
        ? "✅ Correct! Well done."
        : `❌ Incorrect. Correct answer is: ${testQuestion.answer}`
    );
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10 pt-24 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Learning Mode</h1>
      <p className="text-gray-600 mb-6">
        Subject: <b>{subject}</b> · Language: <b>{language}</b>
      </p>

      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setMode("tutor")}
          className={`px-6 py-2 rounded-lg ${
            mode === "tutor" ? "bg-blue-600 text-white" : "border"
          }`}
        >
          👨‍🏫 Tutor
        </button>
        <button
          onClick={() => setMode("test")}
          className={`px-6 py-2 rounded-lg ${
            mode === "test" ? "bg-green-600 text-white" : "border"
          }`}
        >
          📝 Test
        </button>
      </div>

      {mode === "tutor" && (
        <div className="bg-white rounded-xl shadow p-4 h-[60vh] flex flex-col">
          <div className="flex-1 overflow-y-auto bg-gray-100 p-4 rounded-lg space-y-4">
            {chat.map((m, i) => (
              <div
                key={i}
                className={`flex ${
                  m.sender === "student" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`px-4 py-3 rounded-lg max-w-[75%] text-sm shadow ${
                    m.sender === "student"
                      ? "bg-blue-600 text-white"
                      : "bg-white border"
                  }`}
                >
                  <ReactMarkdown>{m.text}</ReactMarkdown>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="italic text-gray-500">AI is typing…</div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="flex gap-2 mt-3">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask your question..."
              className="flex-1 border px-4 py-2 rounded-lg"
            />

            <button
              onClick={isRecording ? stopRecording : startRecording}
              className={`px-4 rounded-lg ${
                isRecording
                  ? "bg-red-600 text-white animate-pulse"
                  : "bg-gray-200"
              }`}
            >
              🎤
            </button>

            <button
              onClick={handleSendMessage}
              className="bg-blue-600 text-white px-6 rounded-lg"
            >
              Send
            </button>
          </div>
        </div>
      )}

      {mode === "test" && (
        <div className="bg-white p-6 rounded-xl shadow">
          <p className="font-semibold mb-4">{testQuestion.question}</p>
          {testQuestion.options.map((opt) => (
            <label key={opt} className="block mb-2">
              <input
                type="radio"
                name="test"
                onChange={() => setSelectedOption(opt)}
              />{" "}
              {opt}
            </label>
          ))}
          <button
            onClick={handleTestSubmit}
            className="bg-green-600 text-white px-6 py-3 rounded-lg mt-4"
          >
            Submit
          </button>
          {testFeedback && (
            <div className="mt-4 p-3 bg-green-50 border-l-4 border-green-600">
              {testFeedback}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
