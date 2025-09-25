// src/services/redisService.ts
import { createClient, RedisClientType } from 'redis';
import 'dotenv/config';

// Nossa variável de cliente, que começará como nula.
let redisClient: RedisClientType | null = null;

// Função para obter o cliente. Ela garante que a conexão só seja criada uma vez.
export const getRedisClient = async (): Promise<RedisClientType> => {
    // Se o cliente ainda não foi criado, crie-o.
    if (!redisClient) {
        const client = createClient({
            url: process.env.REDIS_URL, 
        });

        client.on('error', (err) => console.log('Redis Client Error', err));

        await client.connect();
        
        console.log('✅ Conectado ao Redis com sucesso!');
        redisClient = client as RedisClientType;
    }

    return redisClient;
};