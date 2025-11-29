'use client';

import { Chat } from '@/types/chat';
import UserAvatar from '@/components/shared/UserAvatar';

interface ChatHeaderProps {
    chat: Chat | null;
}

export default function ChatHeader({ chat }: ChatHeaderProps) {
    if (!chat) return null;

    return (
        <div className="h-16 border-b border-zinc-800 flex items-center px-6 bg-zinc-950">
            <div className="mr-3">
                <UserAvatar
                    avatarUrl={chat.avatarUrl}
                    name={chat.name}
                    className="w-[35px] h-[35px]"
                    iconClassName="text-xl"
                />
            </div>
            <h2 className="text-header-title text-white">{chat.name}</h2>
        </div>
    );
}
