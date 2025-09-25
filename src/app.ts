import express from 'express';
import dotenv from 'dotenv';

dotenv.config(); 

//rota
import whatsappRoutes from './routes/whatsapp.routes';

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).send('Servidor do Chatbot para Academias está no ar!');
});

//usar a rota
app.use(whatsappRoutes); 

export default app;