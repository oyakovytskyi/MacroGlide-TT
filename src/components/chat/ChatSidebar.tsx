'use client';

import { useState } from 'react';
import { Button, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure } from '@heroui/react';
import { Icon } from '@iconify/react';
import { useAppDispatch } from '@/store/store';
import { logout } from '@/store/features/authSlice';
import SearchBar from './SearchBar';
import ChatList from './ChatList';
import toast from 'react-hot-toast';

interface ChatSidebarProps {
    activeChatId: string | null;
    onChatSelect: (chatId: string) => void;
}

export default function ChatSidebar({ activeChatId, onChatSelect }: ChatSidebarProps) {
    const dispatch = useAppDispatch();
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const { isOpen, onOpen, onClose } = useDisclosure();

    const handleLogout = () => {
        dispatch(logout());
        toast.success('Logged out successfully');
        onClose();
    };

    const handleChatCreated = () => {
        setRefreshTrigger((prev) => prev + 1);
    };

    return (
        <>
            <div className="w-96 bg-zinc-950 border-r border-zinc-800 flex flex-col h-screen">
                <div className="p-4 border-b border-zinc-800">
                    <div className="flex items-center justify-between mb-4">
                        <h1 className="text-xl font-bold">Chats</h1>
                        <Button
                            isIconOnly
                            variant="light"
                            size="sm"
                            onPress={onOpen}
                            className="text-gray-400 hover:text-white"
                        >
                            <Icon icon="mdi:logout" className="text-xl" />
                        </Button>
                    </div>
                    <SearchBar onChatCreated={handleChatCreated} />
                </div>
                <ChatList
                    activeChatId={activeChatId}
                    onChatSelect={onChatSelect}
                    refreshTrigger={refreshTrigger}
                />
            </div>

            <Modal isOpen={isOpen} onClose={onClose} placement="center">
                <ModalContent>
                    <ModalHeader className="flex flex-col gap-1">Confirm Logout</ModalHeader>
                    <ModalBody>
                        <p>Are you sure you want to logout?</p>
                    </ModalBody>
                    <ModalFooter>
                        <Button variant="light" onPress={onClose}>
                            Cancel
                        </Button>
                        <Button color="danger" onPress={handleLogout}>
                            Logout
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
        </>
    );
}
