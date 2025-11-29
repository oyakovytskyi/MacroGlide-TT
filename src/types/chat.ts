export interface User {
    id: string;
    displayName: string;
    avatarUrl: string | null;
}

export interface Message {
    id: string;
    text: string;
    chatId: string;
    senderId: string;
    sender: User;
    sentAt: string;
}

export interface ChatMember {
    id: string;
    displayName: string;
    avatarUrl: string | null;
}

export interface Chat {
    id: string;
    name: string;
    isGroup: boolean;
    avatarUrl: string | null;
    members: ChatMember[];
    lastMessage?: {
        id: string;
        text: string;
        sentAt: string;
    };
}

export interface CreateSingleChatRequest {
    otherUserId: string;
}

export interface CreateGroupChatRequest {
    name: string;
    memberIds: string[];
}

export interface SearchUsersResponse {
    id: string;
    displayName: string;
    avatarUrl: string | null;
}
