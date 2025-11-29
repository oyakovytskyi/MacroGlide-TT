'use client';

import { Icon } from '@iconify/react';
import { Chat } from '@/types/chat';

interface ChatListItemProps {
    chat: Chat;
    isActive: boolean;
    onClick: () => void;
}

export default function ChatListItem({ chat, isActive, onClick }: ChatListItemProps) {
    const formatTime = (timestamp: string) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now.getTime() - date.getTime();
        const hours = Math.floor(diff / (1000 * 60 * 60));

        if (hours < 24) {
            return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
        }
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    return (
        <button
            onClick={onClick}
            className={`w-full p-3 flex items-center gap-3 hover:bg-zinc-800 transition-colors ${isActive ? 'bg-zinc-800' : ''
                }`}
        >
            <div className="w-12 h-12 rounded-full bg-zinc-700 flex items-center justify-center flex-shrink-0">
                {chat.avatarUrl ? (
                    <img src={chat.avatarUrl} alt={chat.name} className="w-full h-full rounded-full" />
                ) : (
                    <Icon icon="mdi:account" className="text-gray-400 text-2xl" />
                )}
            </div>
            <div className="flex-1 min-w-0 text-left">
                <div className="flex items-center justify-between mb-1">
                    <h3 className="font-medium text-sm truncate">{chat.name}</h3>
                    {chat.lastMessage && (
                        <span className="text-xs text-gray-400 ml-2 flex-shrink-0">
                            {formatTime(chat.lastMessage.sentAt)}
                        </span>
                    )}
                </div>
                {chat.lastMessage && (
                    <p className="text-sm text-gray-400 truncate">{chat.lastMessage.text}</p>
                )}
            </div>
        </button>
    );
}
