import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import moment from "moment";

const Sidebar = ({ isMenuOpen, setIsMenuOpen }) => {
  const {
    chats,
    selectedChat,
    setSelectedChat,
    createNewChat,
    deleteChat,
    logout,
    theme,
    setTheme,
    user,
    navigate,
  } = useAppContext();
  const [search, setSearch] = useState("");

  const filteredChats = (chats || []).filter((chat) => {
    const firstMsg = chat.messages?.[0];
    const searchableText =
      firstMsg && !firstMsg.isImage
        ? String(firstMsg.content || "")
        : String(chat.name || "");
    return searchableText.toLowerCase().includes(search.toLowerCase());
  });

  const handleNewChat = () => {
    createNewChat();
    setIsMenuOpen(false);
  };

  const handleDeleteChat = (e, chatId) => {
    e.stopPropagation();
    deleteChat(chatId);
  };

  return (
    <>
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      <div
        className={`flex flex-col h-screen sticky top-0 w-72 shrink-0 p-4 bg-white dark:bg-linear-to-b dark:from-[#242124] dark:to-[#000000] border-r border-[#80609F]/30 backdrop-blur-3xl transition-all duration-300 max-md:fixed left-0 top-0 z-40 ${
          !isMenuOpen && "max-md:-translate-x-full"
        }`}
      >
        {/* Logo */}
        <img
          onClick={() => {
            navigate("/");
            setIsMenuOpen(false);
          }}
          src={theme === "dark" ? assets.logo_full : assets.logo_full_dark}
          alt="Logo"
          className="w-full max-w-44 shrink-0 cursor-pointer"
        />

        {/* New Chat Button */}
        <button
          type="button"
          onClick={handleNewChat}
          className="flex justify-center items-center w-full py-2 mt-4 shrink-0 text-white bg-linear-to-r from-[#A456F7] to-[#3D81F6] hover:opacity-95 text-sm rounded-md cursor-pointer transition-opacity"
        >
          <span className="mr-2 text-xl">+</span> New Chat
        </button>

        {/* Search Conversations */}
        <div className="flex items-center gap-2 p-2.5 mt-3 shrink-0 border border-gray-400 dark:border-white/20 rounded-md">
          <img
            src={assets.search_icon}
            className="w-4 not-dark:invert"
            alt="Search"
          />
          <input
            onChange={(e) => setSearch(e.target.value)}
            value={search}
            type="text"
            placeholder="Search conversations"
            className="w-full text-sm bg-transparent placeholder:text-gray-400 outline-none"
          />
        </div>

        {/* Recent Chats */}
        {chats?.length > 0 && (
          <p className="mt-3 text-sm shrink-0 text-gray-700 dark:text-gray-200">
            Recent Chats
          </p>
        )}

        <div className="flex-1 min-h-0 overflow-y-auto mt-2 text-sm space-y-2 pr-1">
          {filteredChats.map((chat) => {
            const firstMsg = chat.messages?.[0];
            const titleText =
              firstMsg && !firstMsg.isImage
                ? String(firstMsg.content).slice(0, 32)
                : chat.name || "New Chat";
            const isActive = selectedChat?._id === chat._id;

            return (
              <div
                onClick={() => {
                  navigate("/");
                  setSelectedChat(chat);
                  setIsMenuOpen(false);
                }}
                key={chat._id}
                className={`p-2 px-3.5 border rounded-md cursor-pointer flex items-center justify-between gap-2 group transition-colors ${
                  isActive
                    ? "bg-purple-100/80 dark:bg-[#57317C]/35 border-purple-400 dark:border-[#A456F7]/60"
                    : "bg-white dark:bg-[#57317C]/15 hover:bg-gray-100 dark:hover:bg-[#57317C]/25 border-gray-300 dark:border-[#80609F]/20"
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-gray-900 dark:text-white">
                    {titleText}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-[#B2A6C0]">
                    {moment(chat.updatedAt).fromNow()}
                  </p>
                </div>
                <img
                  onClick={(e) => handleDeleteChat(e, chat._id)}
                  src={assets.bin_icon}
                  title="Delete chat"
                  className="hidden group-hover:block max-md:block w-4 shrink-0 cursor-pointer not-dark:invert opacity-70 hover:opacity-100"
                  alt="Delete"
                />
              </div>
            );
          })}

          {chats?.length > 0 && filteredChats.length === 0 && (
            <p className="text-xs text-gray-400 py-3 text-center">
              No matching conversations
            </p>
          )}
        </div>

        {/* Community Images */}
        <div
          onClick={() => {
            navigate("/community");
            setIsMenuOpen(false);
          }}
          className="flex items-center gap-2 p-2.5 mt-2.5 shrink-0 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-[1.02] transition-all"
        >
          <img
            src={assets.gallery_icon}
            className="w-4.5 not-dark:invert"
            alt="Gallery"
          />
          <div className="flex flex-col text-sm">
            <p>Community Images</p>
          </div>
        </div>

        {/* Credit Purchase Option */}
        <div
          onClick={() => {
            navigate("/credits");
            setIsMenuOpen(false);
          }}
          className="flex items-center gap-2 p-2.5 mt-2.5 shrink-0 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-[1.02] transition-all"
        >
          <img
            src={assets.diamond_icon}
            className="w-4.5 dark:invert"
            alt="Credits"
          />
          <div className="flex flex-col text-sm">
            <p>Credits : {user?.credits ?? 0}</p>
            <p className="text-xs text-gray-400">
              Purchase credits to use QuickGPT
            </p>
          </div>
        </div>

        {/* Dark Mode Toggle */}
        <div className="flex items-center justify-between gap-2 p-2.5 mt-2.5 shrink-0 border border-gray-300 dark:border-white/15 rounded-md">
          <div className="flex items-center gap-2 text-sm">
            <img
              src={assets.theme_icon}
              className="w-4 not-dark:invert"
              alt="Theme"
            />
            <p>Dark Mode</p>
          </div>
          <label className="relative inline-flex cursor-pointer">
            <input
              onChange={() => setTheme(theme === "dark" ? "light" : "dark")}
              type="checkbox"
              className="sr-only peer"
              checked={theme === "dark"}
            />
            <div className="w-9 h-5 bg-gray-400 rounded-full peer-checked:bg-purple-600 transition-all" />
            <span className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform peer-checked:translate-x-4" />
          </label>
        </div>

        {/* User Account */}
        <div className="flex items-center gap-3 p-2.5 mt-2.5 shrink-0 border border-gray-300 dark:border-white/15 rounded-md group">
          <img src={assets.user_icon} className="w-7 rounded-full" alt="User" />
          <p className="flex-1 text-sm dark:text-primary truncate">
            {user ? user.name : "Login your account"}
          </p>
          {user && (
            <img
              onClick={logout}
              src={assets.logout_icon}
              title="Logout"
              className="h-5 cursor-pointer not-dark:invert opacity-70 hover:opacity-100"
              alt="Logout"
            />
          )}
        </div>

        <img
          onClick={() => setIsMenuOpen(false)}
          src={assets.close_icon}
          className="absolute top-3 right-3 w-5 h-5 cursor-pointer md:hidden not-dark:invert"
          alt="Close"
        />
      </div>
    </>
  );
};

export default Sidebar;