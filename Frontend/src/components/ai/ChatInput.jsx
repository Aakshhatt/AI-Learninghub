import React, { useState } from "react";

const ChatInput = ({ onSend, disabled = false }) => {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage || disabled) return;

    onSend(trimmedMessage);
    setMessage("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="flex items-end gap-3 p-2 rounded-2xl bg-white/5 border border-white/10 focus-within:border-blue-500/50 transition">

        {/* Textarea */}
        <textarea
          value={message}
          onChange={(e) => {
            if (e.target.value.length <= 1000) {
              setMessage(e.target.value);
            }
          }}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          rows={1}
          placeholder="Ask AI anything about your learning journey..."
          className="flex-1 min-h-[48px] max-h-32 px-3 py-3 bg-transparent text-white placeholder-gray-500 outline-none resize-none text-sm"
        />

        {/* Send Button */}
        <button
          type="submit"
          disabled={!message.trim() || disabled}
          className="w-11 h-11 shrink-0 rounded-xl bg-blue-500 text-white flex items-center justify-center hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed transition"
          aria-label="Send message"
        >
          ➤
        </button>
      </div>

      {/* Bottom info */}
      <div className="flex items-center justify-between mt-2 px-2">
        <span className="text-[10px] text-gray-500">
          Enter to send • Shift + Enter for new line
        </span>

        <span className="text-[10px] text-gray-600">
          {message.length}/1000
        </span>
      </div>
    </form>
  );
};

export default ChatInput;