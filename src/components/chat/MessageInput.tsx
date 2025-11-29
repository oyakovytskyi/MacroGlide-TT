'use client';

import { useState } from 'react';
import { Input, Button } from '@heroui/react';
import { Icon } from '@iconify/react';

interface MessageInputProps {
    chatId: string | null;
    onSendMessage: (text: string) => void;
}

export default function MessageInput({ chatId, onSendMessage }: MessageInputProps) {
    const [message, setMessage] = useState('');

    const handleSend = () => {
        if (!message.trim() || !chatId) return;
        onSendMessage(message);
        setMessage('');
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="h-20 border-t border-zinc-800 flex items-center px-6 gap-3 bg-zinc-950">
            <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyUp={handleKeyPress}
                placeholder="Type a message"
                disabled={!chatId}
                variant="bordered"
                classNames={{
                    input: 'text-sm',
                    inputWrapper: 'bg-zinc-900 border-zinc-800',
                }}
            />
            <Button
                isIconOnly
                onPress={handleSend}
                disabled={!message.trim() || !chatId}
                className="flex-shrink-0 bg-transparent"
            >
                <Icon icon="famicons:paper-plane-outline" className="text-[22px]" />
            </Button>
        </div>
    );
}
