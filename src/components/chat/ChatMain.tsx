'use client';

import { useState, useEffect } from 'react';
import { Chat, Message } from '@/types/chat';
import { chatService } from '@/services/chatService';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import { getSocket } from '@/lib/socket';

interface ChatMainProps {
    activeChatId: string | null;
}

export default function ChatMain({ activeChatId }: ChatMainProps) {
    const [activeChat, setActiveChat] = useState<Chat | null>(null);
    const [newMessage, setNewMessage] = useState<Message | null>(null);

    useEffect(() => {
        if (!activeChatId) {
            setActiveChat(null);
            return;
        }

        const fetchChat = async () => {
            try {
                const chats = await chatService.getChats();
                const chat = chats.find((c) => c.id === activeChatId);
                setActiveChat(chat || null);
            } catch (error) {
                console.error('Failed to fetch chat:', error);
            }
        };

        fetchChat();
    }, [activeChatId]);

    useEffect(() => {
        const socket = getSocket();

        if (activeChatId) {
            socket.emit('join_chat', { chatId: activeChatId });
        }

        const handleNewMessage = (message: Message) => {
            setNewMessage(message);
        };

        socket.on('new_message', handleNewMessage);

        return () => {
            if (activeChatId) {
                socket.emit('leave_chat', { chatId: activeChatId });
            }
            socket.off('new_message', handleNewMessage);
        };
    }, [activeChatId]);

    const handleSendMessage = (text: string) => {
        if (!activeChatId) return;

        const socket = getSocket();
        socket.emit('send_message', {
            chatId: activeChatId,
            text,
        });
    };

    return (
        <div className="flex-1 flex flex-col bg-black">
            <ChatHeader chat={activeChat} />
            <MessageList chatId={activeChatId} newMessage={newMessage} />
            <MessageInput chatId={activeChatId} onSendMessage={handleSendMessage} />
        </div>
    );
}
