import React, { useEffect, useRef, useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import Message from './Message'

const ChatBox = () => {
  const containerRef = useRef(null)

  const { selectedChat, theme } = useAppContext()

  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  const [prompt, setPrompt] = useState('')
  const [mode, setMode] = useState('text')
  const [isPublished, setIsPublished] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
  }

  useEffect(() => {
    if (selectedChat) {
      setMessages(selectedChat.messages || [])
    } else {
      setMessages([])
    }
  }, [selectedChat])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const frameId = requestAnimationFrame(() => {
      el.scrollTo({
        top: el.scrollHeight,
        behavior: 'smooth',
      })
    })

    return () => cancelAnimationFrame(frameId)
  }, [messages, loading])

  return (
    <div className="flex-1 min-h-0 h-full flex flex-col justify-between m-5 md:m-10 xl:mx-30 max-md:mt-14 2xl:pr-40">
      {/* শুধুমাত্র এই অংশটি স্ক্রল ও auto-scroll করবে */}
      <div
        ref={containerRef}
        className="flex-1 min-h-0 mb-4 overflow-y-auto space-y-4 pr-1"
      >
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center gap-2 text-primary">
            <img
              src={theme === 'dark' ? assets.logo_full : assets.logo_full_dark}
              alt="Logo"
              className="w-full max-w-56 sm:max-w-68"
            />
            <p className="mt-5 text-4xl sm:text-6xl text-center text-gray-400 dark:text-white">
              Ask me anything
            </p>
          </div>
        )}

        {messages.map((msg, index) => (
          <Message
            key={msg.id ?? `${index}-${msg.timestamp ?? ''}`}
            message={msg}
          />
        ))}

        {/* Three Dots Loading */}
        {loading && (
          <div className="loader flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce"></div>
          </div>
        )}
      </div>

      {/* নিচের অংশ স্থির ("লক") থাকবে */}
      <div className="shrink-0">
        {mode === 'image' && (
          <label className="flex items-center justify-center gap-2 mb-3 text-sm">
            <p className="text-xs">Publish Generated Image to Community</p>
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
            />
          </label>
        )}

        {/* Prompt Input Box */}
        <form
          onSubmit={onSubmit}
          className="bg-primary/20 dark:bg-[#583C79]/30 border border-primary dark:border-[#80609F]/30 rounded-full w-full max-w-2xl p-3 pl-4 mx-auto flex gap-4 items-center"
        >
          <select
            onChange={(e) => setMode(e.target.value)}
            value={mode}
            className="text-sm pl-3 pr-2 outline-none"
          >
            <option className="dark:bg-purple-900" value="text">
              Text
            </option>
            <option className="dark:bg-purple-900" value="image">
              Image
            </option>
          </select>

          <input
            onChange={(e) => setPrompt(e.target.value)}
            value={prompt}
            type="text"
            placeholder="Ask QuickGPT"
            className="flex-1 w-full text-sm outline-none"
            required
          />

          <button disabled={loading}>
            <img
              src={loading ? assets.stop_icon : assets.send_icon}
              className="w-8 cursor-pointer"
              alt=""
            />
          </button>
        </form>
      </div>
    </div>
  )
}

export default ChatBox