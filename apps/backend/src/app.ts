import express from 'express';
import cors from 'cors';
import { corsOptions } from './config/cors';
import favouriteRoutes from './routes/favouriteRoutes';
import busRoutes from './routes/busRoutes';
import busRoutePreference from './routes/busRoutePreference';

const app = express();

app.use(cors(corsOptions));
app.use(express.json());
app.use('/api/bus-route-preference', busRoutePreference);
app.use('/api/bus-routes', busRoutes);

app.use('/api/favourite-routes', favouriteRoutes);

export default app;