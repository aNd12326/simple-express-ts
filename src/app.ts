// Express app configuration (middlewares, routes)
import express from 'express';
import itemRoutes from './routes/itemRoutes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

//routes
app.use(express.json());

// Routes
app.use('/api/items', itemRoutes);

//global error handler (should be after all routes)
app.use(errorHandler);

export default app;
