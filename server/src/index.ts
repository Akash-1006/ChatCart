import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { Server } from 'socket.io';
import authRoutes from './routes/auth.routes';
import flowRoutes from './routes/flow.routes';
import subscriberRoutes from './routes/subscriber.routes';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: '*' },
});

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/flows', flowRoutes);
app.use('/api/subscribers', subscriberRoutes);
import simulatorRoutes from './routes/simulator.routes';
app.use('/api/simulator', simulatorRoutes);

app.get('/', (req, res) => {
  res.send('ChatCart API is running');
});

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  socket.on('disconnect', () => console.log('Client disconnected'));
});

const PORT = process.env.PORT || 4000;
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
