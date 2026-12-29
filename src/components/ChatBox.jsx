import React, { useEffect, useRef, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import Message from "./Message";
import { generateImageResponse, generateTextResponse } from "../utils/aiEngine";

const STARTER_PROMPTS = [
  { label: "Write a React component", mode: "text", prompt: "Write a React counter component" },
  { label: "Express API starter", mode: "text", prompt: "Write a basic Express API server" },
  { label: "Generate jungle image", mode: "image", prompt: "Realistic jungle with wild animals" },
  { label: "Hello in Bengali", mode: "text", prompt: "হ্যালো! তুমি কেমন আছো?" },
];

const ChatBox = () => {
  const containerRef = useRef(null);
  const timeoutRef = useRef(null);
  const imageCounterRef = useRef(0);

  const {
    user,
    selectedChat,
    createNewChat,
    addMessageToChat,
    deductCredits,
    publishImage,
    navigate,
    theme,
  } = useAppContext();

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [prompt, setPrompt] = useState("");
  const [mode, setMode] = useState("text");
  const [isPublished, setIsPublished] = useState(false);

  const stopGeneration = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setLoading(false);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const sendPrompt = (rawPrompt, targetMode = mode) => {
    const cleanPrompt = String(rawPrompt || "").trim();
    if (!cleanPrompt || loading) return;

    setError("");
    const cost = targetMode === "image" ? 2 : 1;
    if ((user?.credits ?? 0) < cost) {
      setError(
        `Not enough credits. ${targetMode === "image" ? "Image generation" : "Text generation"} requires ${cost} credit${cost > 1 ? "s" : ""}.`
      );
      return;
    }

    let chatId = selectedChat?._id;
    if (!chatId) {
      const created = createNewChat();
      chatId = created?._id || `chat-${Date.now()}`;
    }

    const userMessage = {
      id: `msg-u-${Date.now()}`,
      isImage: false,
      isPublished: false,
      role: "user",
      content: cleanPrompt,
      timestamp: Date.now(),
    };

    addMessageToChat(chatId, userMessage);
    setPrompt("");
    setLoading(true);

    const delay = targetMode === "image" ? 900 : 650;
    const currentIsPublished = isPublished;

    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;

      if (!deductCredits(cost)) {
        setError("Insufficient credits to complete this request.");
        setLoading(false);
        return;
      }

      if (targetMode === "image") {
        const imageUrl = generateImageResponse(cleanPrompt, imageCounterRef.current++);
        const aiMessage = {
          id: `msg-a-${Date.now()}`,
          isImage: true,
          isPublished: currentIsPublished,
          role: "assistant",
          content: imageUrl,
          timestamp: Date.now(),
        };
        addMessageToChat(chatId, aiMessage);
        if (currentIsPublished) {
          publishImage(imageUrl, cleanPrompt);
        }
      } else {
        const replyText = generateTextResponse(cleanPrompt);
        const aiMessage = {
          id: `msg-a-${Date.now()}`,
          isImage: false,
          isPublished: false,
          role: "assistant",
          content: replyText,
          timestamp: Date.now(),
        };
        addMessageToChat(chatId, aiMessage);
      }

      setLoading(false);
    }, delay);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (loading) {
      stopGeneration();
      return;
    }
    sendPrompt(prompt, mode);
  };

  useEffect(() => {
    if (selectedChat) {
      setMessages(selectedChat.messages || []);
    } else {
      setMessages([]);
    }
  }, [selectedChat]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const frameId = requestAnimationFrame(() => {
      el.scrollTo({
        top: el.scrollHeight,
        behavior: "smooth",
      });
    });

    return () => cancelAnimationFrame(frameId);
  }, [messages, loading]);

  return (
    <div className="flex-1 min-h-0 h-full flex flex-col justify-between m-5 md:m-10 xl:mx-30 max-md:mt-14 2xl:pr-40">
      {/* Scrollable chat messages area */}
      <div
        ref={containerRef}
        className="flex-1 min-h-0 mb-4 overflow-y-auto space-y-4 pr-1"
      >
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center gap-4 text-primary">
            <img
              src={theme === "dark" ? assets.logo_full : assets.logo_full_dark}
              alt="Logo"
              className="w-full max-w-56 sm:max-w-68"
            />
            <p className="mt-2 text-3xl sm:text-5xl text-center text-gray-400 dark:text-white">
              Ask me anything
            </p>
            <div className="flex flex-wrap justify-center gap-2 mt-2 max-w-xl">
              {STARTER_PROMPTS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setMode(item.mode);
                    sendPrompt(item.prompt, item.mode);
                  }}
                  className="text-xs px-3 py-1.5 rounded-full border border-purple-300 dark:border-purple-600/60 text-purple-700 dark:text-purple-200 bg-purple-50/70 dark:bg-purple-900/20 hover:bg-purple-100 dark:hover:bg-purple-900/40 transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, index) => (
          <Message
            key={msg.id ?? `${index}-${msg.timestamp ?? ""}`}
            message={msg}
          />
        ))}

        {/* Three Dots Loading */}
        {loading && (
          <div className="loader flex items-center gap-1.5 py-2">
            <div className="w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce"></div>
          </div>
        )}
      </div>

      {/* Fixed bottom input area */}
      <div className="shrink-0">
        {error && (
          <div className="max-w-2xl mx-auto mb-3 px-4 py-2 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-700 text-red-700 dark:text-red-200 text-xs flex items-center justify-between gap-2">
            <span>{error}</span>
            <button
              type="button"
              onClick={() => navigate("/credits")}
              className="underline font-medium shrink-0 cursor-pointer"
            >
              Buy Credits
            </button>
          </div>
        )}

        {mode === "image" && (
          <label className="flex items-center justify-center gap-2 mb-3 text-sm cursor-pointer">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="accent-purple-600"
            />
            <span className="text-xs text-gray-600 dark:text-gray-300">
              Publish Generated Image to Community (2 credits)
            </span>
          </label>
        )}

        {/* Prompt Input Box */}
        <form
          onSubmit={onSubmit}
          className="bg-primary/20 dark:bg-[#583C79]/30 border border-primary dark:border-[#80609F]/30 rounded-full w-full max-w-2xl p-3 pl-4 mx-auto flex gap-3 items-center"
        >
          <select
            onChange={(e) => setMode(e.target.value)}
            value={mode}
            disabled={loading}
            className="text-sm pl-2 pr-1 outline-none bg-transparent cursor-pointer"
          >
            <option className="bg-white text-gray-900 dark:bg-purple-900 dark:text-white" value="text">
              Text
            </option>
            <option className="bg-white text-gray-900 dark:bg-purple-900 dark:text-white" value="image">
              Image
            </option>
          </select>

          <input
            onChange={(e) => setPrompt(e.target.value)}
            value={prompt}
            type="text"
            placeholder={
              mode === "image"
                ? "Describe the image you want to create..."
                : "Ask QuickGPT"
            }
            className="flex-1 w-full text-sm bg-transparent outline-none"
            required={!loading}
          />

          <button
            type={loading ? "button" : "submit"}
            onClick={loading ? stopGeneration : undefined}
            title={loading ? "Stop generating" : "Send prompt"}
            className="shrink-0 cursor-pointer"
          >
            <img
              src={loading ? assets.stop_icon : assets.send_icon}
              className="w-8"
              alt={loading ? "Stop" : "Send"}
            />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatBox;