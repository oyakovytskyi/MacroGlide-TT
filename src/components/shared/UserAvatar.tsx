'use client';

import { Icon } from '@iconify/react';

interface UserAvatarProps {
    avatarUrl: string | null;
    name: string;
    className?: string;
    iconClassName?: string;
}

export default function UserAvatar({ avatarUrl, name, className = "w-10 h-10", iconClassName = "text-2xl" }: UserAvatarProps) {
    return (
        <div className={`${className} rounded-full bg-zinc-700 flex items-center justify-center flex-shrink-0 overflow-hidden`}>
            {avatarUrl ? (
                <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
            ) : (
                <Icon icon="mdi:account" className={`text-gray-400 ${iconClassName}`} />
            )}
        </div>
    );
}
