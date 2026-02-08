import cors from 'cors';
import express from 'express';
import { nodeRoutes } from '@/features/nodes';

const app = express();

// NOTE: Cors is enabled for all domains for ease of use. In a production app it needs to be restricted.
app.use(cors());
app.use(express.static('public'));
app.use(express.json());

app.use('/api/nodes/', nodeRoutes);

app.use((req, res) => {
  res.redirect('/');
});

export default app;
