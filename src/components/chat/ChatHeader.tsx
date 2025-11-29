'use client';

import { Button } from '@heroui/react';
import { Icon } from '@iconify/react';
import { Chat } from '@/types/chat';
import UserAvatar from '@/components/shared/UserAvatar';

interface ChatHeaderProps {
    chat: Chat | null;
    onOpenSidebar: () => void;
}

export default function ChatHeader({ chat, onOpenSidebar }: ChatHeaderProps) {
    return (
        <div className="h-16 border-b border-zinc-800 flex items-center px-4 md:px-6 bg-zinc-950">
            <Button
                isIconOnly
                variant="light"
                className="md:hidden mr-2 text-gray-400"
                onPress={onOpenSidebar}
            >
                <Icon icon="mdi:menu" className="text-2xl" />
            </Button>

            {chat && (
                <>
                    <div className="mr-3">
                        <UserAvatar
                            avatarUrl={chat.avatarUrl}
                            name={chat.name}
                            className="w-[35px] h-[35px]"
                            iconClassName="text-xl"
                        />
                    </div>
                    <h2 className="text-header-title text-white">{chat.name}</h2>
                </>
            )}
        </div>
    );
}
