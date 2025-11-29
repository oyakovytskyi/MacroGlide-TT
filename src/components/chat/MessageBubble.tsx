'use client';

import { Message } from '@/types/chat';
import { useAppSelector } from '@/store/store';
import { formatMessageTime } from '@/utils/dateUtils';
import UserAvatar from '@/components/shared/UserAvatar';

interface MessageBubbleProps {
    message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
    const { user: currentUser } = useAppSelector((state) => state.auth);
    const isSent = message.sender.id === currentUser?.id;

    return (
        <div className={`flex ${isSent ? 'justify-end' : 'justify-start'} mb-4 gap-2`}>
            {!isSent && (
                <div className="mt-1">
                    <UserAvatar
                        avatarUrl={message.sender.avatarUrl}
                        name={message.sender.displayName}
                        className="w-8 h-8"
                        iconClassName="text-lg"
                    />
                </div>
            )}

            <div className={`max-w-[70%] flex flex-col ${isSent ? 'items-end' : 'items-start'}`}>
                {!isSent && (
                    <span className="text-xs text-gray-400 mb-1 ml-2">{message.sender.displayName}</span>
                )}
                <div
                    className={`rounded-2xl px-4 py-2 ${isSent
                        ? 'bg-blue-600 text-white rounded-br-none'
                        : 'bg-zinc-800 text-white rounded-bl-none'
                        }`}
                >
                    <p className="text-sm break-words">{message.text}</p>
                    <div className={`flex items-center gap-1 mt-1 ${isSent ? 'justify-end' : 'justify-start'}`}>
                        <span className={`text-[10px] ${isSent ? 'text-blue-200' : 'text-gray-400'}`}>
                            {formatMessageTime(message.sentAt)}
                        </span>
                    </div>
                </div>
            </div>

            {isSent && (
                <div className="mt-1">
                    <UserAvatar
                        avatarUrl={currentUser?.avatarUrl || null}
                        name={currentUser?.displayName || 'User'}
                        className="w-8 h-8"
                        iconClassName="text-lg"
                    />
                </div>
            )}
        </div>
    );
}
