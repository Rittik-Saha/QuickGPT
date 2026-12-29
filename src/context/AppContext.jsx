import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { dummyUserData, dummyChats, dummyPublishedImages } from "../assets/assets";

const AppContext = createContext();

const STORAGE_KEYS = {
  theme: "theme",
  user: "quickgpt_user",
  accounts: "quickgpt_accounts",
  publishedImages: "quickgpt_published_images",
  chatsPrefix: "quickgpt_chats_",
};

const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
};

const sanitizeUser = (account) => {
  if (!account) return null;
  const { password: _password, ...safe } = account;
  return safe;
};

const getSeedAccounts = () => {
  const existing = readStorage(STORAGE_KEYS.accounts, null);
  if (Array.isArray(existing) && existing.length > 0) return existing;

  const seeded = [
    {
      _id: dummyUserData._id,
      name: dummyUserData.name,
      email: dummyUserData.email.toLowerCase(),
      password: "password123",
      credits: dummyUserData.credits,
    },
  ];
  writeStorage(STORAGE_KEYS.accounts, seeded);
  return seeded;
};

const getSeedChats = (user) => {
  if (!user) return [];
  return dummyChats.map((chat, idx) => ({
    ...chat,
    _id: String(chat._id || `seed-${idx}`),
    userId: user._id,
    userName: user.name,
  }));
};

export const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => readStorage(STORAGE_KEYS.user, null));
  const [chats, setChats] = useState([]);
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [theme, setTheme] = useState(() => localStorage.getItem(STORAGE_KEYS.theme) || "light");
  const [publishedImages, setPublishedImages] = useState(() => {
    const saved = readStorage(STORAGE_KEYS.publishedImages, null);
    return Array.isArray(saved) && saved.length > 0 ? saved : dummyPublishedImages;
  });

  const selectedChat = chats.find((c) => c._id === selectedChatId) ?? null;

  const setSelectedChat = useCallback((chatOrId) => {
    if (!chatOrId) {
      setSelectedChatId(null);
      return;
    }
    setSelectedChatId(typeof chatOrId === "string" ? chatOrId : chatOrId._id);
  }, []);

  const syncUserRecord = useCallback((updatedUser) => {
    const safe = sanitizeUser(updatedUser);
    setUser(safe);
    if (safe) {
      writeStorage(STORAGE_KEYS.user, safe);
      const accounts = getSeedAccounts();
      const nextAccounts = accounts.map((acc) =>
        acc._id === safe._id ? { ...acc, ...safe } : acc
      );
      writeStorage(STORAGE_KEYS.accounts, nextAccounts);
    } else {
      localStorage.removeItem(STORAGE_KEYS.user);
    }
  }, []);

  const login = useCallback((email, password) => {
    const normalizedEmail = String(email || "").trim().toLowerCase();
    const accounts = getSeedAccounts();
    const found = accounts.find((acc) => acc.email.toLowerCase() === normalizedEmail);

    if (!found) {
      return { ok: false, error: "No account found with this email. Please sign up first." };
    }
    if (found.password !== password) {
      return { ok: false, error: "Incorrect password. Please try again." };
    }

    const safe = sanitizeUser(found);
    setUser(safe);
    writeStorage(STORAGE_KEYS.user, safe);
    return { ok: true, user: safe };
  }, []);

  const register = useCallback((name, email, password) => {
    const cleanName = String(name || "").trim();
    const normalizedEmail = String(email || "").trim().toLowerCase();

    if (cleanName.length < 2) {
      return { ok: false, error: "Please enter a valid name (at least 2 characters)." };
    }
    if (String(password || "").length < 6) {
      return { ok: false, error: "Password must be at least 6 characters long." };
    }

    const accounts = getSeedAccounts();
    if (accounts.some((acc) => acc.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, error: "An account with this email already exists." };
    }

    const newAccount = {
      _id: `user-${Date.now()}`,
      name: cleanName,
      email: normalizedEmail,
      password,
      credits: 200,
    };

    const nextAccounts = [...accounts, newAccount];
    writeStorage(STORAGE_KEYS.accounts, nextAccounts);

    const safe = sanitizeUser(newAccount);
    setUser(safe);
    writeStorage(STORAGE_KEYS.user, safe);
    return { ok: true, user: safe };
  }, []);

  const loginAsDemo = useCallback(() => {
    const accounts = getSeedAccounts();
    const demo = accounts.find((acc) => acc._id === dummyUserData._id) || accounts[0];
    const safe = sanitizeUser(demo);
    setUser(safe);
    writeStorage(STORAGE_KEYS.user, safe);
    return { ok: true, user: safe };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setChats([]);
    setSelectedChatId(null);
    localStorage.removeItem(STORAGE_KEYS.user);
    navigate("/");
  }, [navigate]);

  const persistChats = useCallback(
    (nextChats) => {
      if (!user) return;
      writeStorage(`${STORAGE_KEYS.chatsPrefix}${user._id}`, nextChats);
    },
    [user]
  );

  const createNewChat = useCallback(() => {
    if (!user) return null;
    const now = new Date().toISOString();
    const newChat = {
      _id: `chat-${Date.now()}`,
      userId: user._id,
      userName: user.name,
      name: "New Chat",
      messages: [],
      createdAt: now,
      updatedAt: now,
    };

    setChats((prev) => {
      const next = [newChat, ...prev];
      persistChats(next);
      return next;
    });
    setSelectedChatId(newChat._id);
    navigate("/");
    return newChat;
  }, [user, persistChats, navigate]);

  const deleteChat = useCallback(
    (chatId) => {
      setChats((prev) => {
        const next = prev.filter((c) => c._id !== chatId);
        persistChats(next);
        setSelectedChatId((currentId) => {
          if (currentId !== chatId) return currentId;
          return next[0]?._id ?? null;
        });
        return next;
      });
    },
    [persistChats]
  );

  const addMessageToChat = useCallback(
    (chatId, message) => {
      const now = new Date().toISOString();
      setChats((prev) => {
        const exists = prev.some((c) => c._id === chatId);
        let next;
        if (exists) {
          next = prev.map((chat) => {
            if (chat._id !== chatId) return chat;
            const nextMessages = [...(chat.messages || []), message];
            const firstUserMsg = nextMessages.find((m) => m.role === "user" && !m.isImage);
            return {
              ...chat,
              name: firstUserMsg ? String(firstUserMsg.content).slice(0, 32) : chat.name,
              messages: nextMessages,
              updatedAt: now,
            };
          });
          // Move updated chat to top
          const updated = next.find((c) => c._id === chatId);
          next = [updated, ...next.filter((c) => c._id !== chatId)];
        } else {
          const newChat = {
            _id: chatId,
            userId: user?._id || "local",
            userName: user?.name || "User",
            name: !message.isImage ? String(message.content).slice(0, 32) : "New Chat",
            messages: [message],
            createdAt: now,
            updatedAt: now,
          };
          next = [newChat, ...prev];
        }
        persistChats(next);
        return next;
      });
    },
    [persistChats, user]
  );

  const deductCredits = useCallback(
    (amount) => {
      if (!user) return false;
      const current = Number(user.credits ?? 0);
      if (current < amount) return false;
      syncUserRecord({ ...user, credits: current - amount });
      return true;
    },
    [user, syncUserRecord]
  );

  const purchasePlan = useCallback(
    (plan) => {
      if (!user || !plan) return false;
      const amount = Number(plan.credits ?? 0);
      const current = Number(user.credits ?? 0);
      syncUserRecord({ ...user, credits: current + amount });
      return true;
    },
    [user, syncUserRecord]
  );

  const publishImage = useCallback(
    (imageUrl, promptText = "") => {
      const entry = {
        imageUrl,
        userName: user?.name || "QuickGPT User",
        prompt: promptText,
        createdAt: new Date().toISOString(),
      };
      setPublishedImages((prev) => {
        const next = [entry, ...prev];
        writeStorage(STORAGE_KEYS.publishedImages, next);
        return next;
      });
    },
    [user]
  );

  // Sync dark mode class
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  // Load chats whenever user changes
  useEffect(() => {
    if (user) {
      const key = `${STORAGE_KEYS.chatsPrefix}${user._id}`;
      const savedChats = readStorage(key, null);
      const initialChats = Array.isArray(savedChats) ? savedChats : getSeedChats(user);
      if (!Array.isArray(savedChats)) {
        writeStorage(key, initialChats);
      }
      setChats(initialChats);
      setSelectedChatId(initialChats[0]?._id ?? null);
    } else {
      setChats([]);
      setSelectedChatId(null);
    }
  }, [user?._id]);

  const value = {
    navigate,
    user,
    setUser: syncUserRecord,
    login,
    register,
    loginAsDemo,
    logout,
    chats,
    setChats,
    selectedChat,
    setSelectedChat,
    createNewChat,
    deleteChat,
    addMessageToChat,
    deductCredits,
    purchasePlan,
    publishedImages,
    publishImage,
    theme,
    setTheme,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);