import express, { Application } from 'express';
import hashRoutes from './routes/hashRoutes';
import { errorHandler } from './middleware/errorHandler';

const app: Application = express();

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

app.use('/api', hashRoutes);

app.use(errorHandler);

export default app;
