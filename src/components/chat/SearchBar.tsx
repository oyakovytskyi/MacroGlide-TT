'use client';

import { useState, useEffect, useRef } from 'react';
import { Input } from '@heroui/react';
import { Icon } from '@iconify/react';
import { chatService } from '@/services/chatService';
import { SearchUsersResponse } from '@/types/chat';

interface SearchBarProps {
    onChatCreated: () => void;
}

export default function SearchBar({ onChatCreated }: SearchBarProps) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchUsersResponse[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        const searchUsers = async () => {
            if (query.trim().length < 2) {
                setResults([]);
                setIsOpen(false);
                return;
            }

            setLoading(true);
            try {
                const users = await chatService.searchUsers(query);
                setResults(users);
                setIsOpen(users.length > 0);
            } catch (error) {
                console.error('Search failed:', error);
                setResults([]);
            } finally {
                setLoading(false);
            }
        };

        const debounce = setTimeout(searchUsers, 300);
        return () => clearTimeout(debounce);
    }, [query]);

    const handleUserSelect = async (userId: string) => {
        try {
            await chatService.createSingleChat({ otherUserId: userId });
            setQuery('');
            setResults([]);
            setIsOpen(false);
            onChatCreated();
        } catch (error) {
            console.error('Failed to create chat:', error);
        }
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search or start a new chat"
                startContent={<Icon icon="mdi:magnify" className="text-gray-400" />}
                variant="bordered"
                classNames={{
                    input: 'text-sm',
                    inputWrapper: 'bg-zinc-900 border-zinc-800',
                }}
            />
            {isOpen && (
                <div className="absolute z-10 w-full mt-2 bg-zinc-900 border border-zinc-800 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {loading ? (
                        <div className="p-4 text-center text-gray-400">Searching...</div>
                    ) : (
                        results.map((user) => (
                            <button
                                key={user.id}
                                onClick={() => handleUserSelect(user.id)}
                                className="w-full p-3 flex items-center gap-3 hover:bg-zinc-800 transition-colors"
                            >
                                <div className="w-10 h-10 rounded-full bg-zinc-700 flex items-center justify-center">
                                    {user.avatarUrl ? (
                                        <img src={user.avatarUrl} alt={user.displayName} className="w-full h-full rounded-full" />
                                    ) : (
                                        <Icon icon="mdi:account" className="text-gray-400 text-xl" />
                                    )}
                                </div>
                                <span className="text-sm">{user.displayName}</span>
                            </button>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}
