'use client';

import { Icon } from '@iconify/react';
import { Chat } from '@/types/chat';

interface ChatHeaderProps {
    chat: Chat | null;
}

export default function ChatHeader({ chat }: ChatHeaderProps) {
    if (!chat) return null;

    return (
        <div className="h-16 border-b border-zinc-800 flex items-center px-6 bg-zinc-950">
            <div className="w-10 h-10 rounded-full bg-zinc-700 flex items-center justify-center mr-3">
                {chat.avatarUrl ? (
                    <img src={chat.avatarUrl} alt={chat.name} className="w-full h-full rounded-full" />
                ) : (
                    <Icon icon="mdi:account" className="text-gray-400 text-xl" />
                )}
            </div>
            <h2 className="font-semibold">{chat.name}</h2>
        </div>
    );
}
