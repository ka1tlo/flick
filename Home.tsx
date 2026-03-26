import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useChat, Message } from "@/contexts/ChatContext";
import { useUser } from "@/contexts/UserContext";
import { useTheme } from "@/contexts/ThemeContext";
import { getTranslation, Language } from "@/lib/translations";
import {
  Menu,
  Search,
  Plus,
  Phone,
  Video,
  Info,
  Send,
  Smile,
  Paperclip,
  X,
  Users,
  Settings as SettingsIcon,
  Sun,
  Moon,
  User as UserIcon,
  MessageCircle,
  ChevronLeft,
  Archive,
  MoreVertical,
} from "lucide-react";
import { useRef, useState, useEffect } from "react";

export default function Home() {
  const { chats, archivedChats, addMessage, markChatAsRead, addChat, archiveChat, unarchiveChat } = useChat();
  const { theme, setTheme } = useTheme();
  const {
    currentUser,
    savedContacts,
    language,
    setLanguage,
    createGroup,
    addContact,
    updateCurrentUser,
  } = useUser();

  const [menuOpen, setMenuOpen] = useState(false);
  const [menuAnimating, setMenuAnimating] = useState(false);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(
    chats.length > 0 ? chats[0].id : null
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [messageText, setMessageText] = useState("");
  const [currentTab, setCurrentTab] = useState<
    "chats" | "contacts" | "profile" | "chat_detail" | "settings" | "archive"
  >("chats");
  const [searchUsername, setSearchUsername] = useState("");
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [showStickers, setShowStickers] = useState(false);
  
  // Profile state
  const [newUsername, setNewUsername] = useState(currentUser.username);
  const [newName, setNewName] = useState(currentUser.name);
  const [newPhone, setNewPhone] = useState(currentUser.phone);
  const [newAbout, setNewAbout] = useState(currentUser.about || "");
  const [restrictions, setRestrictions] = useState(
    currentUser.restrictions || {
      allowMessages: true,
      allowCalls: true,
      allowStories: true,
    }
  );

  // Settings state
  const [settingsSection, setSettingsSection] = useState<"general" | "notifications" | "privacy" | "storage">("general");
  const [notificationSound, setNotificationSound] = useState(true);
  const [notificationVibration, setNotificationVibration] = useState(true);
  const [showOnlineStatus, setShowOnlineStatus] = useState(true);
  const [compactView, setCompactView] = useState(false);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);

  // Swipe state
  const [swipeStart, setSwipeStart] = useState<number | null>(null);
  const [swipedChatId, setSwipedChatId] = useState<string | null>(null);

  const menuRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  const stickers = ["😀", "😂", "😍", "🤔", "😎", "🥳", "😢", "😡", "🎉", "🎊", "❤️", "👍", "👏", "🙏", "🤝", "💪"];

  const t = (key: any) => getTranslation(language as Language, key);

  const menuItems = [
    { icon: "📝", label: "Новый аккаунт", action: "new_account" },
    { icon: "📌", label: "Сохранённые", action: "saved" },
    { icon: "📦", label: "Архив", action: "archive" },
    { icon: "✨", label: "Истории", action: "stories" },
    { icon: "👥", label: t("contacts"), action: "contacts" },
    { icon: "➕", label: t("createGroup"), action: "create_group" },
    { icon: "⚙️", label: t("settings"), action: "settings" },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }
  }, [menuOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedChatId, chats]);

  // Update profile state when currentUser changes
  useEffect(() => {
    setNewUsername(currentUser.username);
    setNewName(currentUser.name);
    setNewPhone(currentUser.phone);
    setNewAbout(currentUser.about || "");
    setRestrictions(currentUser.restrictions || { allowMessages: true, allowCalls: true, allowStories: true });
  }, [currentUser]);

  const selectedChat = currentTab === "archive" 
    ? archivedChats.find((c) => c.id === selectedChatId)
    : chats.find((c) => c.id === selectedChatId);

  const handleMenuAction = (action: string) => {
    if (action === "create_group") {
      setShowCreateGroup(true);
    } else if (action === "contacts") {
      setCurrentTab("contacts");
    } else if (action === "settings") {
      setCurrentTab("settings");
    } else if (action === "archive") {
      setCurrentTab("archive");
    }
    setMenuAnimating(true);
    setTimeout(() => {
      setMenuOpen(false);
      setMenuAnimating(false);
    }, 300);
  };

  const toggleMenu = () => {
    if (menuOpen) {
      setMenuAnimating(true);
      setTimeout(() => {
        setMenuOpen(false);
        setMenuAnimating(false);
      }, 300);
    } else {
      setMenuOpen(true);
      setMenuAnimating(true);
    }
  };

  const handleSelectChat = (chatId: string) => {
    setSelectedChatId(chatId);
    markChatAsRead(chatId);
    setSwipedChatId(null);
  };

  const handleClickProfile = () => {
    setCurrentTab("profile");
    setSwipedChatId(null);
  };

  const handleSendMessage = () => {
    if (messageText.trim() && selectedChatId) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: messageText,
        sender: "user",
        timestamp: new Date(),
        read: true,
      };

      addMessage(selectedChatId, newMessage);
      setMessageText("");

      setTimeout(() => {
        const responses: { [key: string]: string } = {
          maksim: "Спасибо! Всё хорошо!",
          anna: "Пожалуйста! Рада помочь!",
          work: "Принято! Буду там!",
          ivan: "Окей, жду!",
          friends: "Я в деле!",
          elena: "Ответ на твоё сообщение",
        };

        const responseText = responses[selectedChatId] || "Спасибо за сообщение!";

        const replyMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: responseText,
          sender: "other",
          timestamp: new Date(),
          read: true,
        };

        addMessage(selectedChatId, replyMessage);
      }, 1000);
    }
  };

  const handleSendSticker = (sticker: string) => {
    setMessageText((prev) => prev + sticker);
  };

  const handleCreateGroup = () => {
    if (groupName.trim()) {
      const newGroupId = `group_${Date.now()}`;
      const newChat = {
        id: newGroupId,
        name: groupName,
        avatar: groupName.charAt(0).toUpperCase(),
        lastMessage: "",
        time: new Date().toLocaleTimeString("ru-RU", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        unread: 0,
        isGroup: true,
        isOnline: true,
        isArchived: false,
        messages: [],
      };
      addChat(newChat);
      createGroup(groupName, groupName.charAt(0).toUpperCase(), []);
      setGroupName("");
      setShowCreateGroup(false);
    }
  };

  const handleAddContact = () => {
    if (searchUsername.trim()) {
      const success = addContact(searchUsername);
      if (!success) {
        alert(t("userNotFound"));
      }
      setSearchUsername("");
    }
  };

  const handleSaveProfile = () => {
    updateCurrentUser({
      username: newUsername,
      name: newName,
      phone: newPhone,
      about: newAbout,
      restrictions,
    });
    alert("Профиль сохранён!");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleSwipeStart = (e: React.TouchEvent | React.MouseEvent, chatId: string) => {
    if ('touches' in e) {
      setSwipeStart((e as React.TouchEvent).touches[0].clientX);
    } else {
      setSwipeStart((e as React.MouseEvent).clientX);
    }
  };

  const handleSwipeEnd = (e: React.TouchEvent | React.MouseEvent, chatId: string) => {
    if (!swipeStart) return;
    
    let swipeEnd = 0;
    if ('changedTouches' in e) {
      swipeEnd = (e as React.TouchEvent).changedTouches[0].clientX;
    } else {
      swipeEnd = (e as React.MouseEvent).clientX;
    }
    
    const diff = swipeStart - swipeEnd;

    if (diff > 50) {
      // Swipe left
      setSwipedChatId(chatId);
    } else if (diff < -50) {
      // Swipe right
      setSwipedChatId(null);
    }
    setSwipeStart(null);
  };

  const handleArchiveChat = (chatId: string) => {
    archiveChat(chatId);
    setSwipedChatId(null);
    if (selectedChatId === chatId) {
      setSelectedChatId(chats.length > 0 ? chats[0].id : null);
    }
    // Show toast notification
    if (typeof window !== "undefined") {
      const event = new CustomEvent("showToast", { detail: { message: "Чат архивирован", type: "info" } });
      window.dispatchEvent(event);
    }
  };

  const handleUnarchiveChat = (chatId: string) => {
    unarchiveChat(chatId);
    setSwipedChatId(null);
    // Show toast notification
    if (typeof window !== "undefined") {
      const event = new CustomEvent("showToast", { detail: { message: "Чат восстановлен", type: "info" } });
      window.dispatchEvent(event);
    }
  };

  // Desktop Layout
  if (!isMobile) {
    return (
      <div className="flex h-screen bg-background text-foreground">
        {/* Sidebar */}
        <div className="w-80 bg-card border-r border-border flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between mb-4">
                <div
                  className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={handleClickProfile}
                >
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold text-sm">
                  {currentUser.avatar}
                </div>
                <div>
                  <p className="font-medium text-sm">{currentUser.name}</p>
                  <p className="text-xs text-muted-foreground">
                    @{currentUser.username}
                  </p>
                </div>
              </div>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="rounded-full"
                >
                  {theme === "dark" ? (
                    <Sun className="w-4 h-4" />
                  ) : (
                    <Moon className="w-4 h-4" />
                  )}
                </Button>
                <div ref={menuRef} className="relative">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleMenu}
                    className={`rounded-full transition-transform duration-300 ${
                      menuOpen ? "hamburger-open" : ""
                    }`}
                  >
                    <Menu className="w-4 h-4" />
                  </Button>

                  {menuOpen && (
                    <div
                      className={`absolute top-10 right-0 bg-card border border-border rounded-lg shadow-lg z-50 w-48 overflow-hidden ${
                        menuAnimating ? "menu-open" : ""
                      }`}
                    >
                      {menuItems.map((item, idx) => (
                        <button
                          key={item.action}
                          onClick={() => handleMenuAction(item.action)}
                          className="w-full px-4 py-3 text-left hover:bg-muted text-sm border-b border-border/30 last:border-b-0 transition-all duration-200 hover:translate-x-1 flex items-center gap-3"
                          style={{
                            animation: menuAnimating
                              ? `slideInMenu 0.3s ease-out ${idx * 0.05}s forwards`
                              : "none",
                          }}
                        >
                          <span className="text-lg">{item.icon}</span>
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder={t("searchChats")}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 rounded-full text-sm"
              />
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 p-3 border-b border-border">
            <Button
              variant={currentTab === "chats" ? "default" : "ghost"}
              size="sm"
              onClick={() => setCurrentTab("chats")}
              className="rounded-full text-xs"
            >
              <MessageCircle className="w-4 h-4 mr-1" />
              {t("chats")}
            </Button>
            <Button
              variant={currentTab === "contacts" ? "default" : "ghost"}
              size="sm"
              onClick={() => setCurrentTab("contacts")}
              className="rounded-full text-xs"
            >
              <Users className="w-4 h-4 mr-1" />
              {t("contacts")}
            </Button>
            <Button
              variant={currentTab === "archive" ? "default" : "ghost"}
              size="sm"
              onClick={() => setCurrentTab("archive")}
              className="rounded-full text-xs"
            >
              <Archive className="w-4 h-4 mr-1" />
              {t("archive")}
            </Button>
          </div>

          {/* Chats/Contacts/Archive List */}
          <div className="flex-1 overflow-y-auto">
            {currentTab === "chats" ? (
              chats.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => handleSelectChat(chat.id)}
                  onTouchStart={(e) => handleSwipeStart(e, chat.id)}
                  onTouchEnd={(e) => handleSwipeEnd(e, chat.id)}
                  onMouseDown={(e) => handleSwipeStart(e, chat.id)}
                  onMouseUp={(e) => handleSwipeEnd(e, chat.id)}
                  className={`w-full px-4 py-3 hover:bg-muted transition-colors text-left border-b border-border/30 relative select-none ${
                    selectedChatId === chat.id ? "bg-muted" : ""
                  }`}
                >
                  {swipedChatId === chat.id && (
                    <div className="absolute right-0 top-0 bottom-0 bg-red-500 flex items-center px-4 gap-2 animate-in">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleArchiveChat(chat.id);
                        }}
                        className="text-white text-sm font-medium hover:bg-red-600 px-3 py-1 rounded transition-colors"
                      >
                        Архив
                      </button>
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                      {chat.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-
(Content truncated due to size limit. Use line ranges to read remaining content)