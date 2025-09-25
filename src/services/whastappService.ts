import axios from 'axios';
import 'dotenv/config';

const GRAPH_API_VERSION = 'v19.0';
const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN;
const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;

if (!WHATSAPP_TOKEN || !PHONE_NUMBER_ID) {
    throw new Error("Variáveis de ambiente do WhatsApp não configuradas!");
}

const graphApi = axios.create({
    baseURL: `https://graph.facebook.com/${GRAPH_API_VERSION}`,
    headers: {
        'Authorization': `Bearer ${WHATSAPP_TOKEN}`,
        'Content-Type': 'application/json',
    },
});

/**
 * Envia uma mensagem de texto para um número de WhatsApp.
 * @param to - O número do destinatário (ex: 5511999998888)
 * @param text - O texto da mensagem a ser enviada
 */
export const sendMessage = async (to: string, text: string): Promise<void> => {
    try {
        console.log(`Enviando mensagem para ${to}: "${text}"`);
        
        const payload = {
            messaging_product: 'whatsapp',
            to: to,
            text: {
                body: text,
            },
        };

        await graphApi.post(`/${PHONE_NUMBER_ID}/messages`, payload);

        console.log('Mensagem enviada com sucesso!');

    } catch (error: any) {
        console.error('Erro ao enviar mensagem:', error.response?.data || error.message);
    }
};