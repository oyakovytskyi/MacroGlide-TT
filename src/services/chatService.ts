import api from '@/lib/axios';
import { Chat, Message, SearchUsersResponse, CreateSingleChatRequest, CreateGroupChatRequest } from '@/types/chat';

export const chatService = {
    async getChats(): Promise<Chat[]> {
        const response = await api.get('/chats');
        return response.data;
    },

    async getMessages(chatId: string): Promise<Message[]> {
        const response = await api.get(`/messages/${chatId}`);
        return response.data;
    },

    async searchUsers(query: string): Promise<SearchUsersResponse[]> {
        const response = await api.get(`/users/search?query=${query}`);
        return response.data;
    },

    async getAllUsers(): Promise<SearchUsersResponse[]> {
        const response = await api.get('/users/search?query=');
        return response.data;
    },

    async createSingleChat(data: CreateSingleChatRequest): Promise<Chat> {
        const response = await api.post('/chats/single', data);
        return response.data;
    },

    async createGroupChat(data: CreateGroupChatRequest): Promise<Chat> {
        const response = await api.post('/chats/group', data);
        return response.data;
    },
};
