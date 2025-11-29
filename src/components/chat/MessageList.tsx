'use client';

import { useEffect, useState, useRef } from 'react';
import { chatService } from '@/services/chatService';
import { Message } from '@/types/chat';
import MessageBubble from './MessageBubble';

interface MessageListProps {
    chatId: string | null;
    newMessage: Message | null;
}

export default function MessageList({ chatId, newMessage }: MessageListProps) {
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (!chatId) {
            setMessages([]);
            return;
        }

        const fetchMessages = async () => {
            setLoading(true);
            try {
                const data = await chatService.getMessages(chatId);
                const sortedMessages = data.sort((a, b) =>
                    new Date(a.sentAt).getTime() - new Date(b.sentAt).getTime()
                );
                setMessages(sortedMessages);
            } catch (error) {
                console.error('Failed to fetch messages:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchMessages();
    }, [chatId]);

    useEffect(() => {
        if (newMessage && newMessage.chatId === chatId) {
            setMessages((prev) => [...prev, newMessage]);
        }
    }, [newMessage, chatId]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    if (!chatId) {
        return (
            <div className="flex-1 flex items-center justify-center text-gray-400">
                Select a chat to start messaging
            </div>
        );
    }

    if (loading) {
        return (
            <div className="flex-1 flex items-center justify-center text-gray-400">
                Loading messages...
            </div>
        );
    }

    return (
        <div className="flex-1 overflow-y-auto p-6">
            {messages.length === 0 ? (
                <div className="flex items-center justify-center h-full text-gray-400">
                    No messages yet. Start the conversation!
                </div>
            ) : (
                <>
                    {messages.map((message) => (
                        <MessageBubble key={message.id} message={message} />
                    ))}
                    <div ref={messagesEndRef} />
                </>
            )}
        </div>
    );
}
