import express from 'express';
import cors from 'cors';
import { createServer as createViteServer } from 'vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cors());

  // MongoDB Connection
  const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/bizconnect';
  let isConnected = false;

  try {
    // We attempt connection but don't block the server if it fails
    // In this environment, we fallback to in-memory if MongoDB is unavailable
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 2000 });
    isConnected = true;
    console.log('Connected to MongoDB');
  } catch (err) {
    console.warn('MongoDB connection failed, using in-memory mock storage', err);
  }

  // --- DATABASE SCHEMAS & MODELS ---
  const opportunitySchema = new mongoose.Schema({
    title: { type: String, required: true },
    type: { type: String, required: true, enum: ['Job', 'Service', 'Funding', 'Collaboration'] },
    description: { type: String, required: true },
    budget: { type: String },
    requirements: [String],
    createdBy: { type: String, required: true },
    companyName: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
  });

  const applicationSchema = new mongoose.Schema({
    opportunityId: { type: mongoose.Schema.Types.ObjectId, ref: 'Opportunity', required: true },
    userId: { type: String, required: true },
    userName: { type: String, required: true },
    appliedAt: { type: Date, default: Date.now },
  });

  const Opportunity = mongoose.model('Opportunity', opportunitySchema);
  const Application = mongoose.model('Application', applicationSchema);

  // --- MOCK STORAGE FALLBACK ---
  let mockOpportunities: any[] = [
    {
      _id: '1',
      title: 'Frontend Developer Needed',
      type: 'Job',
      description: 'We are looking for a senior React developer to join our fintech startup. Experience with high-throughput dashboards required.',
      budget: '$5k - $8k / mo',
      requirements: ['React', 'TypeScript', 'Tailwind'],
      createdBy: 'user_1',
      companyName: 'FinTech Solutions',
      createdAt: new Date(Date.now() - 3600000 * 2), // 2 hours ago
    },
    {
      _id: '2',
      title: 'Series A Funding Round',
      type: 'Funding',
      description: 'AI-driven logistics startup seeking seed or series A investment. We have 40% MoM growth and strong enterprise traction.',
      budget: '$2.5M Target',
      requirements: ['Logistics', 'AI', 'SaaS'],
      createdBy: 'user_2',
      companyName: 'LogiSmart AI',
      createdAt: new Date(Date.now() - 3600000 * 5), // 5 hours ago
    },
    {
      _id: '3',
      title: 'UI/UX System Design for Fintech',
      type: 'Service',
      description: 'Looking for a specialized design agency to build a comprehensive design system for a multi-platform banking application.',
      budget: '$12k - $15k',
      requirements: ['Figma', 'Design Systems', 'Fintech'],
      createdBy: 'user_3',
      companyName: 'Nexus Finance',
      createdAt: new Date(Date.now() - 3600000 * 24), // 1 day ago
    },
    {
      _id: '4',
      title: 'Cross-Border Logistics Partnership',
      type: 'Collaboration',
      description: 'Warehouse provider in Southeast Asia seeking collaboration with European fulfillment centers to streamline global distribution.',
      budget: 'Equity/Revenue',
      requirements: ['Supply Chain', 'Logistics', 'Ecommerce'],
      createdBy: 'user_4',
      companyName: 'SwiftHub Logistics',
      createdAt: new Date(Date.now() - 3600000 * 48), // 2 days ago
    },
    {
      _id: '5',
      title: 'Fractional CTO for AI Startup',
      type: 'Job',
      description: 'Early stage AI startup requires a technical leader to oversee cloud architecture and ML pipeline deployment for 10-15 hours/week.',
      budget: '$150/hr',
      requirements: ['AWS', 'PyTorch', 'Architecture'],
      createdBy: 'user_5',
      companyName: 'Lumina Robotics',
      createdAt: new Date(Date.now() - 3600000 * 72), // 3 days ago
    },
    {
      _id: '6',
      title: 'Post-Seed Expansion Capital',
      type: 'Funding',
      description: 'Sustainable fashion marketplace looking for expansion capital to enter the Nordic markets. Strong ethical supply chain established.',
      budget: '$1.2M',
      requirements: ['Sustainable', 'B2C', 'Retail'],
      createdBy: 'user_6',
      companyName: 'EthicalThreads',
      createdAt: new Date(Date.now() - 3600000 * 96), // 4 days ago
    },
    {
      _id: '7',
      title: 'Cloud Security Compliance Audit',
      type: 'Service',
      description: 'We require a SOC2 compliance readiness audit and cloud infrastructure security review before our enterprise launch.',
      budget: '$8,000',
      requirements: ['Cybersecurity', 'Compliance', 'AWS'],
      createdBy: 'user_7',
      companyName: 'SafeData Corp',
      createdAt: new Date(Date.now() - 3600000 * 120), // 5 days ago
    }
  ];
  let mockApplications: any[] = [];

  // --- API ROUTES ---

  // GET all opportunities
  app.get('/api/opportunities', async (req, res) => {
    try {
      if (isConnected) {
        const opportunities = await Opportunity.find().sort({ createdAt: -1 });
        return res.json(opportunities);
      }
      return res.json(mockOpportunities.slice().reverse());
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch opportunities' });
    }
  });

  // GET single opportunity
  app.get('/api/opportunities/:id', async (req, res) => {
    try {
      const { id } = req.params;
      if (isConnected) {
        const opportunity = await Opportunity.findById(id);
        if (!opportunity) return res.status(404).json({ error: 'Not found' });
        return res.json(opportunity);
      }
      const opportunity = mockOpportunities.find(o => o._id === id);
      if (!opportunity) return res.status(404).json({ error: 'Not found' });
      return res.json(opportunity);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch opportunity' });
    }
  });

  // POST create opportunity
  app.post('/api/opportunities', async (req, res) => {
    try {
      const { title, type, description, budget, requirements, createdBy, companyName } = req.body;
      if (!title || !type || !description || !createdBy || !companyName) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      if (isConnected) {
        const newOp = new Opportunity({ title, type, description, budget, requirements, createdBy, companyName });
        await newOp.save();
        return res.status(201).json(newOp);
      }

      const newMockOp = {
        _id: Math.random().toString(36).substr(2, 9),
        title, type, description, budget, requirements, createdBy, companyName,
        createdAt: new Date()
      };
      mockOpportunities.push(newMockOp);
      return res.status(201).json(newMockOp);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create opportunity' });
    }
  });

  // POST apply to opportunity
  app.post('/api/opportunities/:id/apply', async (req, res) => {
    try {
      const { id } = req.params;
      const { userId, userName } = req.body;

      if (!userId || !userName) {
        return res.status(400).json({ error: 'Missing user info' });
      }

      if (isConnected) {
        const newApp = new Application({ opportunityId: id, userId, userName });
        await newApp.save();
        return res.status(201).json(newApp);
      }

      const newMockApp = {
        _id: Math.random().toString(36).substr(2, 9),
        opportunityId: id, userId, userName,
        appliedAt: new Date()
      };
      mockApplications.push(newMockApp);
      return res.status(201).json(newMockApp);
    } catch (error) {
      res.status(500).json({ error: 'Failed to apply' });
    }
  });

  // GET user applications
  app.get('/api/my-applications/:userId', async (req, res) => {
    try {
      const { userId } = req.params;
      if (isConnected) {
        const apps = await Application.find({ userId }).populate('opportunityId');
        return res.json(apps);
      }
      return res.json(mockApplications.filter(a => a.userId === userId));
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch applications' });
    }
  });

  // Serve Vite/Static
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  });
}

startServer();
