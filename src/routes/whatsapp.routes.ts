import { Router, Request, Response } from 'express';
import { getState, setState } from '../services/stateManager'; // <-- IMPORTAMOS NOSSO GERENCIADOR

const router = Router();
const WHATSAPP_VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN;

// ... (a rota GET continua igual) ...
router.get('/webhook', (req, res) => { /* ...código existente... */ });

// Rota para receber eventos do WhatsApp
router.post('/webhook', async (req: Request, res: Response) => { // <-- Adicionamos async aqui
    const body = req.body;

    // A API da Meta pode enviar vários eventos, mas só nos importamos com mensagens
    if (body.object === 'whatsapp_business_account') {
        const entry = body.entry?.[0];
        const change = entry?.changes?.[0];
        const message = change?.value?.messages?.[0];

        if (message && message.type === 'text') {
            const from = message.from; // Número do usuário
            const text = message.text.body; // Texto da mensagem

            console.log(`Mensagem de ${from}: "${text}"`);

            // 1. Tenta recuperar o estado da conversa
            let state = await getState(from);

            if (!state) {
                // 2. Se não há estado, é a primeira mensagem. Iniciamos um novo.
                console.log(`Novo usuário! Iniciando estado para ${from}`);
                state = {
                    currentFlow: 'boasVindas',
                    step: 'inicio',
                };
            }

            // 3. LOG POR ENQUANTO: Aqui chamaremos o fluxo correto no futuro
            console.log(`Estado atual do usuário ${from}:`, state);

            // 4. Salva o estado (mesmo que seja o inicial)
            await setState(from, state);

            // TODO: Enviar uma resposta de volta para o usuário
        }
    }

    res.sendStatus(200); // Responde 200 OK para a Meta
});

export default router;