import React from "react";

const ChatMessage = ({ message, isUser }) => {
  return (
    <div
      className={`flex w-full ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`flex max-w-[85%] sm:max-w-[75%] gap-3 ${
          isUser ? "flex-row-reverse" : "flex-row"
        }`}
      >
        {/* Avatar */}
        <div
          className={`w-9 h-9 shrink-0 rounded-xl flex items-center justify-center text-sm border ${
            isUser
              ? "bg-blue-500/10 border-blue-500/20"
              : "bg-gradient-to-br from-purple-500/20 to-blue-500/20 border-white/10"
          }`}
        >
          {isUser ? "👤" : "🤖"}
        </div>

        {/* Message */}
        <div>
          <div
            className={`px-4 py-3 rounded-2xl text-sm leading-6 ${
              isUser
                ? "bg-blue-500 text-white rounded-tr-md"
                : "bg-white/5 border border-white/10 text-gray-300 rounded-tl-md"
            }`}
          >
            {message}
          </div>

          {/* Time */}
          <div
            className={`mt-1 text-[10px] text-gray-500 ${
              isUser ? "text-right" : "text-left"
            }`}
          >
            Just now
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;