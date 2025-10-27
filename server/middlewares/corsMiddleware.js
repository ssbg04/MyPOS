import cors from 'cors';

const corsOptions = {
    origin: ['http://localhost:3000'], // can use '*' for all origins
    // allowedHeaders: ['Content-Type', 'Authorization'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
};

export default cors(corsOptions);