'use client';

import { useEffect, useState } from 'react';
import { chatService } from '@/services/chatService';
import { Chat, Message } from '@/types/chat';
import ChatListItem from './ChatListItem';
import { getSocket } from '@/lib/socket';

interface ChatListProps {
    activeChatId: string | null;
    onChatSelect: (chatId: string) => void;
    refreshTrigger: number;
}

export default function ChatList({ activeChatId, onChatSelect, refreshTrigger }: ChatListProps) {
    const [chats, setChats] = useState<Chat[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchChats = async () => {
            try {
                const data = await chatService.getChats();
                setChats(data);
            } catch (error) {
                console.error('Failed to fetch chats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchChats();
    }, [refreshTrigger]);

    useEffect(() => {
        const socket = getSocket();

        const handleNewMessage = (message: Message) => {
            setChats((prevChats) => {
                const chatIndex = prevChats.findIndex((chat) => chat.id === message.chatId);

                if (chatIndex === -1) {
                    return prevChats;
                }

                const updatedChats = [...prevChats];
                updatedChats[chatIndex] = {
                    ...updatedChats[chatIndex],
                    lastMessage: {
                        id: message.id,
                        text: message.text,
                        sentAt: message.sentAt,
                    },
                };

                updatedChats.sort((a, b) => {
                    const aTime = a.lastMessage ? new Date(a.lastMessage.sentAt).getTime() : 0;
                    const bTime = b.lastMessage ? new Date(b.lastMessage.sentAt).getTime() : 0;
                    return bTime - aTime;
                });

                return updatedChats;
            });
        };

        socket.on('new_message', handleNewMessage);

        return () => {
            socket.off('new_message', handleNewMessage);
        };
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center p-8">
                <div className="text-gray-400">Loading chats...</div>
            </div>
        );
    }

    if (chats.length === 0) {
        return (
            <div className="flex items-center justify-center p-8">
                <div className="text-gray-400 text-sm text-center">
                    No chats yet. Search for users to start chatting!
                </div>
            </div>
        );
    }

    return (
        <div className="overflow-y-auto flex-1">
            {chats.map((chat) => (
                <ChatListItem
                    key={chat.id}
                    chat={chat}
                    isActive={chat.id === activeChatId}
                    onClick={() => onChatSelect(chat.id)}
                />
            ))}
        </div>
    );
}
