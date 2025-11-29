'use client';

import { Chat } from '@/types/chat';
import { formatChatListTime } from '@/utils/dateUtils';
import UserAvatar from '@/components/shared/UserAvatar';

interface ChatListItemProps {
    chat: Chat;
    isActive: boolean;
    onClick: () => void;
}

export default function ChatListItem({ chat, isActive, onClick }: ChatListItemProps) {
    return (
        <button
            onClick={onClick}
            className={`w-full p-3 flex items-center gap-3 transition-colors ${isActive ? 'bg-chat-active' : 'hover:bg-chat-hover'
                }`}
        >
            <UserAvatar
                avatarUrl={chat.avatarUrl}
                name={chat.name}
                className="w-[43px] h-[43px]"
            />
            <div className="flex-1 min-w-0 text-left">
                <div className="flex items-center justify-between mb-1">
                    <h3 className="text-item-name text-white truncate">{chat.name}</h3>
                    {chat.lastMessage && (
                        <span className="text-item-message text-white/50 ml-2 flex-shrink-0">
                            {formatChatListTime(chat.lastMessage.sentAt)}
                        </span>
                    )}
                </div>
                {chat.lastMessage && (
                    <p className="text-item-message text-white/50 truncate">{chat.lastMessage.text}</p>
                )}
            </div>
        </button>
    );
}
