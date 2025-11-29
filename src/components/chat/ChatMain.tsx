import { useState, useEffect } from 'react';
import { Chat, Message } from '@/types/chat';
import { chatService } from '@/services/chatService';
import ChatHeader from './ChatHeader';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import { getSocket } from '@/lib/socket';
import toast from 'react-hot-toast';
import { Icon } from '@iconify/react';

interface ChatMainProps {
    activeChatId: string | null;
    onOpenSidebar: () => void;
}

export default function ChatMain({ activeChatId, onOpenSidebar }: ChatMainProps) {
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

            const userStr = localStorage.getItem('user');
            if (userStr) {
                try {
                    const currentUser = JSON.parse(userStr);
                    if (message.sender.id !== currentUser.id) {
                        toast.custom((t) => (
                            <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-md w-full bg-zinc-900 shadow-lg rounded-lg pointer-events-auto flex ring-1 ring-zinc-800`}>
                                <div className="flex-1 p-4">
                                    <div className="flex items-start gap-3">
                                        <div className="flex-shrink-0">
                                            <Icon icon="mdi:message-text" className="h-6 w-6 text-blue-500" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-white">
                                                New message from {message.sender.displayName}
                                            </p>
                                            <p className="mt-1 text-sm text-gray-400 line-clamp-2">
                                                {message.text}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ));
                    }
                } catch (error) {
                    console.error('Failed to parse user:', error);
                }
            }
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
            <ChatHeader chat={activeChat} onOpenSidebar={onOpenSidebar} />
            <MessageList chatId={activeChatId} newMessage={newMessage} />
            <MessageInput chatId={activeChatId} onSendMessage={handleSendMessage} />
        </div>
    );
}
