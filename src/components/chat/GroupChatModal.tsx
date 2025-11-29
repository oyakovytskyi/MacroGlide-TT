'use client';

import { useState, useEffect } from 'react';
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, Input, Checkbox } from '@heroui/react';
import { Icon } from '@iconify/react';
import { chatService } from '@/services/chatService';
import { SearchUsersResponse } from '@/types/chat';
import toast from 'react-hot-toast';

interface GroupChatModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export default function GroupChatModal({ isOpen, onClose, onSuccess }: GroupChatModalProps) {
    const [groupName, setGroupName] = useState('');
    const [users, setUsers] = useState<SearchUsersResponse[]>([]);
    const [selectedUserIds, setSelectedUserIds] = useState<Set<string>>(new Set());
    const [loading, setLoading] = useState(false);
    const [fetchingUsers, setFetchingUsers] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        if (isOpen) {
            fetchUsers();
        } else {
            setGroupName('');
            setSelectedUserIds(new Set());
            setSearchQuery('');
        }
    }, [isOpen]);

    const fetchUsers = async () => {
        setFetchingUsers(true);
        try {
            const data = await chatService.getAllUsers();
            const userStr = localStorage.getItem('user');
            if (userStr) {
                const currentUser = JSON.parse(userStr);
                setUsers(data.filter(u => u.id !== currentUser.id));
            } else {
                setUsers(data);
            }
        } catch (error) {
            console.error('Failed to fetch users:', error);
            toast.error('Failed to load users');
        } finally {
            setFetchingUsers(false);
        }
    };

    const toggleUser = (userId: string) => {
        const newSelected = new Set(selectedUserIds);
        if (newSelected.has(userId)) {
            newSelected.delete(userId);
        } else {
            newSelected.add(userId);
        }
        setSelectedUserIds(newSelected);
    };

    const handleCreate = async () => {
        if (!groupName.trim()) {
            toast.error('Please enter a group name');
            return;
        }

        if (selectedUserIds.size < 2) {
            toast.error('Please select at least 2 members');
            return;
        }

        setLoading(true);
        try {
            await chatService.createGroupChat({
                name: groupName.trim(),
                memberIds: Array.from(selectedUserIds),
            });
            toast.success(`Group chat "${groupName}" created successfully!`);
            onSuccess();
            onClose();
        } catch (error: any) {
            console.error('Failed to create group chat:', error);
            toast.error(error.response?.data?.message || 'Failed to create group chat');
        } finally {
            setLoading(false);
        }
    };

    const filteredUsers = users.filter(user =>
        user.displayName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="2xl" scrollBehavior="inside">
            <ModalContent>
                <ModalHeader className="flex flex-col gap-1">
                    <h2 className="text-xl font-bold">Create Group Chat</h2>
                    <p className="text-sm text-gray-400">Select at least 2 members</p>
                </ModalHeader>
                <ModalBody>
                    <div className="space-y-4">
                        <Input
                            label="Group Name"
                            placeholder="Enter group name"
                            value={groupName}
                            onChange={(e) => setGroupName(e.target.value)}
                            variant="bordered"
                            startContent={<Icon icon="mdi:account-group" className="text-gray-400" />}
                        />

                        <Input
                            label="Search Members"
                            placeholder="Search users..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            variant="bordered"
                            startContent={<Icon icon="mdi:magnify" className="text-gray-400" />}
                        />

                        {selectedUserIds.size > 0 && (
                            <div className="flex items-center gap-2 text-sm text-blue-500">
                                <Icon icon="mdi:account-multiple" />
                                <span>{selectedUserIds.size} member{selectedUserIds.size !== 1 ? 's' : ''} selected</span>
                            </div>
                        )}

                        <div className="space-y-2 max-h-64 overflow-y-auto">
                            {fetchingUsers ? (
                                <div className="flex justify-center py-8">
                                    <Icon icon="mdi:loading" className="text-2xl animate-spin text-gray-400" />
                                </div>
                            ) : filteredUsers.length === 0 ? (
                                <p className="text-center text-gray-400 py-8">No users found</p>
                            ) : (
                                filteredUsers.map((user) => (
                                    <div
                                        key={user.id}
                                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-zinc-800 cursor-pointer transition-colors"
                                        onClick={() => toggleUser(user.id)}
                                    >
                                        <Checkbox
                                            isSelected={selectedUserIds.has(user.id)}
                                            onValueChange={() => toggleUser(user.id)}
                                        />
                                        <div className="w-10 h-10 rounded-full bg-zinc-700 flex items-center justify-center flex-shrink-0">
                                            {user.avatarUrl ? (
                                                <img src={user.avatarUrl} alt={user.displayName} className="w-full h-full rounded-full" />
                                            ) : (
                                                <Icon icon="mdi:account" className="text-gray-400 text-xl" />
                                            )}
                                        </div>
                                        <span className="flex-1">{user.displayName}</span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </ModalBody>
                <ModalFooter>
                    <Button variant="light" onPress={onClose}>
                        Cancel
                    </Button>
                    <Button
                        color="primary"
                        onPress={handleCreate}
                        isLoading={loading}
                        isDisabled={!groupName.trim() || selectedUserIds.size < 2}
                    >
                        Create Group
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
}
