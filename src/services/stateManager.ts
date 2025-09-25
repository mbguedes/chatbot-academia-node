// src/services/stateManager.ts
import { getRedisClient } from './redisService'; // <-- MUDANÇA AQUI

interface IConversationState {
    currentFlow: string;
    step: string;
    context?: Record<string, any>; 
}

const PREFIX = 'whatsapp-session:';

export const setState = async (userId: string, state: IConversationState): Promise<void> => {
    const redisClient = await getRedisClient(); // <-- MUDANÇA AQUI
    await redisClient.set(`${PREFIX}${userId}`, JSON.stringify(state), { EX: 3600 });
};

export const getState = async (userId: string): Promise<IConversationState | null> => {
    const redisClient = await getRedisClient(); // <-- MUDANÇA AQUI
    const stateString = await redisClient.get(`${PREFIX}${userId}`);
    if (stateString) {
        return JSON.parse(stateString) as IConversationState;
    }
    return null;
};