"use client";

import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import ProtectedRoute from "../../components/ProtectedRoute";

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hello! I am the Aetrix Triage Assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
      const response = await axios.post(`${apiUrl}/triage`, { message: userMsg.content });
      
      const assistantMsg = { role: "assistant", content: response.data.reply || "I'm sorry, I couldn't process that request." };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [...prev, { role: "assistant", content: "Error connecting to the triage backend." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="flex flex-col h-[calc(100vh-5rem)] bg-slate-900 overflow-hidden relative pt-6 rounded-xl border border-white/10 mt-6 shadow-2xl">
        <div className="flex-1 overflow-y-auto px-4 md:px-8 pb-32">
          <div className="max-w-4xl mx-auto space-y-6">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div 
                  className={`max-w-[85%] md:max-w-[75%] rounded-2xl p-4 shadow-lg backdrop-blur-sm ${
                    msg.role === "user" 
                      ? "bg-blue-600/80 text-white border border-blue-500/50 rounded-br-none" 
                      : "bg-slate-800/80 text-slate-200 border border-slate-700/50 rounded-bl-none"
                  }`}
                >
                  <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                 <div className="rounded-2xl p-4 bg-slate-800/80 text-slate-400 border border-slate-700/50 flex space-x-2 items-center rounded-bl-none">
                    <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce"></div>
                    <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                    <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "0.4s" }}></div>
                 </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-slate-900 via-slate-900 to-transparent p-4 pb-6">
          <div className="max-w-4xl mx-auto">
            <form onSubmit={handleSend} className="relative flex items-center bg-slate-800 rounded-full border border-slate-600 shadow-2xl focus-within:border-blue-500/80 focus-within:ring-4 focus-within:ring-blue-500/20 transition-all">
              <input
                type="text"
                className="flex-1 bg-transparent px-6 py-4 text-slate-200 placeholder-slate-400 focus:outline-none"
                placeholder="Describe the patient's symptoms..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="mr-2 bg-blue-600 hover:bg-blue-500 text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 ml-0.5">
                  <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
