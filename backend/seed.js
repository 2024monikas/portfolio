// Run: node seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');

const projects = [
  {
    title: 'FemTrack — AI Menstrual Health Platform',
    category: 'FemTech / AI',
    description: 'Full-stack FemTech application to track menstrual cycles, visualize hormone trends, and provide phase-based wellness insights. Integrated AI-powered chatbot and mood analysis using OpenAI API.',
    techStack: ['React', 'Node.js', 'Express.js', 'OpenAI API', 'Google Maps API', 'Random Forest ML', 'Chart.js', 'REST APIs'],
    githubLink: 'https://github.com/2024monikas',
    liveLink: '',
    featured: true,
    order: 1
  },
  {
    title: 'OCR Text and Table Extractor',
    category: 'Computer Vision',
    description: 'OCR-based document scanning application using Tesseract.js to extract text and tables from images in real time. Integrated camera capture and Firebase for document management.',
    techStack: ['JavaScript', 'Tesseract.js', 'Firebase', 'React', 'Camera API', 'JSON'],
    githubLink: 'https://github.com/2024monikas',
    liveLink: '',
    featured: true,
    order: 2
  },
  {
    title: 'Niraai — Drought Mitigation Chatbot',
    category: 'AgriTech / NLP',
    description: 'AI-powered chatbot providing early drought alerts, crop recommendations, and water management guidance for farmers using NLP-based conversational logic.',
    techStack: ['Python', 'NLP', 'Machine Learning', 'Flask', 'HTML', 'CSS', 'JavaScript', 'REST APIs'],
    githubLink: 'https://github.com/2024monikas',
    liveLink: '',
    featured: false,
    order: 3
  },
  {
    title: 'Anomaly Detection Web Application',
    category: 'Machine Learning',
    description: 'ML-based web application to detect unusual patterns and anomalies in datasets. Features real-time data processing, detection algorithms, and interactive Chart.js visualizations.',
    techStack: ['Python', 'Machine Learning', 'Flask', 'JavaScript', 'Chart.js', 'REST APIs'],
    githubLink: 'https://github.com/2024monikas',
    liveLink: '',
    featured: false,
    order: 4
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    await Project.deleteMany({});
    await Project.insertMany(projects);
    console.log('✅ Projects seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
