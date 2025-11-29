'use client';

import { useState, useEffect } from 'react';
import AuthWrapper from "@/components/auth/AuthWrapper";
import ChatSidebar from "@/components/chat/ChatSidebar";
import ChatMain from "@/components/chat/ChatMain";
import { connectSocket, disconnectSocket } from '@/lib/socket';

export default function Home() {
  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  useEffect(() => {
    connectSocket();
    return () => {
      disconnectSocket();
    };
  }, []);

  return (
    <AuthWrapper>
      <div className="flex h-screen overflow-hidden">
        <ChatSidebar activeChatId={activeChatId} onChatSelect={setActiveChatId} />
        <ChatMain activeChatId={activeChatId} />
      </div>
    </AuthWrapper>
  );
}
