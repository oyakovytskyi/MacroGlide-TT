'use client';

import { useState, useEffect } from 'react';
import AuthWrapper from "@/components/auth/AuthWrapper";
import ChatSidebar from "@/components/chat/ChatSidebar";
import ChatMain from "@/components/chat/ChatMain";
import { connectSocket, disconnectSocket } from '@/lib/socket';

export default function Home() {
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    connectSocket();
    return () => {
      disconnectSocket();
    };
  }, []);

  return (
    <AuthWrapper>
      <div className="flex h-screen overflow-hidden relative">
        <ChatSidebar
          activeChatId={activeChatId}
          onChatSelect={(id) => {
            setActiveChatId(id);
            setIsSidebarOpen(false);
          }}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
        <ChatMain
          activeChatId={activeChatId}
          onOpenSidebar={() => setIsSidebarOpen(true)}
        />
      </div>
    </AuthWrapper>
  );
}
