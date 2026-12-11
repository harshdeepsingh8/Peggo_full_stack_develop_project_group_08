import express from 'express';
import cors from 'cors';
import { clerkMiddleware } from '@clerk/express';
import { corsOptions } from './config/cors';
import favouriteRoutes from './routes/favouriteRoutes';

const app = express();

app.use(cors(corsOptions));
app.use(express.json());
app.use(clerkMiddleware());

app.use('/api/favourite-routes', favouriteRoutes);

export default app;