import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ChatInput from "./ChatInput";
import ChatMessage from "./ChatMessage";
import TypingIndicator from "./TypingIndicator";
import AIInsight from "./AIInsight";
import { sendChatMessage } from "../../services/aiService";
import { useAuth } from "../../context/AuthContext";
import {
  calculateProfileCompletion,
  MIN_PROFILE_COMPLETION,
} from "../../data/profileConstants";

const AIChat = () => {
  const { isLoggedIn, user, setAuthMode } = useAuth();
  const profileCompletion = isLoggedIn ? calculateProfileCompletion(user || {}) : 0;
  const isUnlocked = isLoggedIn && profileCompletion >= MIN_PROFILE_COMPLETION;

  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your AI Learning Assistant. Tell me what you want to learn, and I'll help you plan your journey.",
      isUser: false,
    },
  ]);

  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (userMessage) => {
    const newUserMessage = {
      id: Date.now(),
      text: userMessage,
      isUser: true,
    };

    const nextMessages = [...messages, newUserMessage];
    setMessages(nextMessages);
    setIsTyping(true);

    // Not logged in: the AI endpoint requires auth (to prevent abuse of the
    // API key). Prompt the person to log in rather than silently failing.
    if (!isLoggedIn) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            text: "Please log in so I can give you a personalized answer — it only takes a few seconds!",
            isUser: false,
          },
        ]);
        setIsTyping(false);
        setAuthMode("login");
      }, 500);
      return;
    }

    // Logged in but the profile isn't filled out enough for a personalized
    // answer yet — send them to complete it instead of chatting generically.
    if (!isUnlocked) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            text: `I use your profile (skills, goals, background) to give you real answers instead of generic ones. You're at ${profileCompletion}% — complete it to at least ${MIN_PROFILE_COMPLETION}% and I'll be ready to help.`,
            isUser: false,
          },
        ]);
        setIsTyping(false);
      }, 500);
      return;
    }

    try {
      const reply = await sendChatMessage(userMessage, nextMessages);

      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, text: reply, isUser: false },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: `Sorry, something went wrong: ${error.message}`,
          isUser: false,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSuggestion = (text) => {
    handleSend(text);
  };

  const clearChat = () => {
    setMessages([
      {
        id: Date.now(),
        text: "Hi! I'm your AI Learning Assistant. Tell me what you want to learn, and I'll help you plan your journey.",
        isUser: false,
      },
    ]);
  };

  return (
    <section id="ai-chat" className="py-24">
      <div className="max-w-6xl mx-auto px-6 -mt-25">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">

          <span className="eyebrow-badge">
            <span>✦</span> AI Learning Assistant
          </span>

          <h2 className="section-heading mt-5">
            Talk to Your
            <span className="text-blue-400"> AI Learning Companion.</span>
          </h2>

          <p className="section-subtext mt-4">
            Ask questions, explore careers, discover skills, or get guidance
            for your personalized learning journey.
          </p>

        </div>

        {/* Chat Container */}
        <div className="mt-12 max-w-4xl mx-auto">

          <div className="glass-card overflow-hidden">

            {/* Chat Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">

              <div className="flex items-center gap-3">

                <div className="relative">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-white/10 text-xl">
                    🤖
                  </div>

                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-400 border-2 border-[#12101f]" />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-white">
                    AI Learning Assistant
                  </h3>

                  <p className="text-xs text-green-400 mt-0.5">
                    Online
                  </p>
                </div>

              </div>

              <button
                type="button"
                onClick={clearChat}
                className="px-3 py-2 text-xs text-gray-400 border border-white/10 rounded-lg hover:text-white hover:border-blue-500/40 transition"
              >
                New Chat
              </button>

            </div>

            {/* Messages */}
            <div className="h-[430px] overflow-y-auto px-5 py-6 space-y-5">

              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  message={message.text}
                  isUser={message.isUser}
                />
              ))}

              {isTyping && <TypingIndicator />}

              <div ref={messagesEndRef} />

            </div>

            {/* Suggestions */}
            <div className="px-5 pb-4">

              <p className="text-xs text-gray-500 mb-2">
                Try asking
              </p>

              <div className="flex flex-wrap gap-2">

                {[
                  "Create a Full Stack roadmap",
                  "How do I start AI?",
                  "What skills should I learn?",
                  "Help me choose a career",
                ].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleSuggestion(item)}
                    disabled={isTyping}
                    className="suggestion-chip px-3 py-2 rounded-lg text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {item}
                  </button>
                ))}

              </div>

            </div>

            {/* Input */}
            <div className="px-5 pb-5">
              {isLoggedIn && !isUnlocked && (
                <div className="mb-3 flex items-center justify-between gap-3 rounded-xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-xs text-amber-300">
                  <span>
                    🔒 Complete your profile to {MIN_PROFILE_COMPLETION}% (you're at{" "}
                    {profileCompletion}%) to unlock personalized answers.
                  </span>
                  <Link
                    to="/profile"
                    className="whitespace-nowrap rounded-lg bg-amber-500/20 px-3 py-1.5 font-semibold text-amber-200 hover:bg-amber-500/30"
                  >
                    Complete →
                  </Link>
                </div>
              )}

              <ChatInput
                onSend={handleSend}
                disabled={isTyping}
              />

              <AIInsight />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AIChat;