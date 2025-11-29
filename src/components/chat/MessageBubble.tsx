'use client';

import { Icon } from '@iconify/react';
import { Message } from '@/types/chat';
import { useAppSelector } from '@/store/store';

interface MessageBubbleProps {
    message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
    const currentUser = useAppSelector((state) => state.auth.user);
    const isSent = message.sender.id === currentUser?.id;
    const formatTime = (timestamp: string) => {
        const date = new Date(timestamp);
        return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    };

    return (
        <div className={`flex ${isSent ? 'justify-end' : 'justify-start'} mb-4 gap-2`}>
            {/* Avatar for received messages (left side) */}
            {!isSent && (
                <div className="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center flex-shrink-0 mt-1">
                    {message.sender.avatarUrl ? (
                        <img
                            src={message.sender.avatarUrl}
                            alt={message.sender.displayName}
                            className="w-full h-full rounded-full object-cover"
                        />
                    ) : (
                        <Icon icon="mdi:account" className="text-gray-400 text-lg" />
                    )}
                </div>
            )}

            {/* Message content */}
            <div className={`max-w-[70%] flex flex-col ${isSent ? 'items-end' : 'items-start'}`}>
                {!isSent && (
                    <span className="text-xs text-gray-400 mb-1 ml-2">{message.sender.displayName}</span>
                )}
                <div
                    className={`px-4 py-2 rounded-2xl ${isSent
                        ? 'rounded-br-sm'
                        : 'rounded-bl-sm'
                        }`}
                    style={{
                        backgroundColor: isSent ? '#0d355d' : '#4a4a4a'
                    }}
                >
                    <p className="text-sm text-white break-words mb-1">{message.text}</p>
                    <span className="text-xs text-gray-300 opacity-70">{formatTime(message.sentAt)}</span>
                </div>
            </div>

            {/* Avatar for sent messages (right side) */}
            {isSent && (
                <div className="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center flex-shrink-0 mt-1">
                    {currentUser?.avatarUrl ? (
                        <img
                            src={currentUser.avatarUrl}
                            alt={currentUser.displayName}
                            className="w-full h-full rounded-full object-cover"
                        />
                    ) : (
                        <Icon icon="mdi:account" className="text-gray-400 text-lg" />
                    )}
                </div>
            )}
        </div>
    );
}
