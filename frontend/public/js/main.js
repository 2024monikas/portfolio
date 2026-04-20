// ===== CONFIG =====
// Change this to your deployed backend URL when deploying to Vercel
const API_BASE = window.location.hostname === 'localhost'
  ? 'http://localhost:5000/api'
  : '/api';

// ===== NAV: Hamburger + Active link highlighting =====
const hamburger = document.querySelector('.nav-hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Highlight nav link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
});

// ===== PROJECTS: Fetch from API =====
let allProjects = [];

async function fetchProjects() {
  const grid = document.getElementById('projects-grid');
  grid.innerHTML = `<div class="projects-loading"><div class="spinner"></div>Loading projects...</div>`;

  try {
    const res = await fetch(`${API_BASE}/projects`);
    const json = await res.json();
    allProjects = json.data || [];
    renderProjects('All');
    buildFilterButtons();
  } catch (err) {
    // If API is down, show static fallback data
    allProjects = getFallbackProjects();
    renderProjects('All');
    buildFilterButtons();
  }
}

function getFallbackProjects() {
  return [
    {
      _id: '1', order: 1,
      title: 'FemTrack — AI Menstrual Health Platform',
      category: 'FemTech / AI',
      description: 'Full-stack FemTech application to track menstrual cycles, visualize hormone trends, and provide AI-powered wellness insights using OpenAI API and Google Maps for location-based doctor suggestions.',
      techStack: ['React', 'Node.js', 'Express.js', 'OpenAI API', 'Google Maps', 'Random Forest ML', 'Chart.js'],
      githubLink: 'https://github.com/2024monikas', liveLink: '', featured: true
    },
    {
      _id: '2', order: 2,
      title: 'OCR Text & Table Extractor',
      category: 'Computer Vision',
      description: 'Document scanning app using Tesseract.js to extract text and tables from images in real time. Integrated camera capture and Firebase for document storage and management.',
      techStack: ['JavaScript', 'Tesseract.js', 'Firebase', 'React', 'Camera API'],
      githubLink: 'https://github.com/2024monikas', liveLink: '', featured: true
    },
    {
      _id: '3', order: 3,
      title: 'Niraai — Drought Mitigation Chatbot',
      category: 'AgriTech / NLP',
      description: 'AI-powered chatbot providing early drought alerts, crop recommendations, and water management guidance for farmers using NLP conversational logic.',
      techStack: ['Python', 'NLP', 'Machine Learning', 'Flask', 'REST APIs'],
      githubLink: 'https://github.com/2024monikas', liveLink: '', featured: false
    },
    {
      _id: '4', order: 4,
      title: 'Anomaly Detection Web App',
      category: 'Machine Learning',
      description: 'ML-based web app to detect unusual patterns in datasets with real-time processing and interactive Chart.js visualizations for better monitoring and decision-making.',
      techStack: ['Python', 'Machine Learning', 'Flask', 'Chart.js', 'REST APIs'],
      githubLink: 'https://github.com/2024monikas', liveLink: '', featured: false
    }
  ];
}

function buildFilterButtons() {
  const categories = ['All', ...new Set(allProjects.map(p => p.category))];
  const container = document.getElementById('projects-filter');
  container.innerHTML = categories.map((cat, i) =>
    `<button class="filter-btn ${i === 0 ? 'active' : ''}" data-cat="${cat}">${cat}</button>`
  ).join('');

  container.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(btn.dataset.cat);
    });
  });
}

function renderProjects(filter) {
  const grid = document.getElementById('projects-grid');
  const filtered = filter === 'All' ? allProjects : allProjects.filter(p => p.category === filter);

  if (!filtered.length) {
    grid.innerHTML = `<p style="color:var(--muted);font-size:.9rem;">No projects found.</p>`;
    return;
  }

  grid.innerHTML = filtered.map((p, i) => `
    <div class="proj-card fade-up" style="animation-delay:${i * 0.08}s">
      <div class="proj-index">${String(i + 1).padStart(2, '0')} / ${p.category}</div>
      <div class="proj-name">${p.title}</div>
      <p class="proj-desc">${p.description}</p>
      <div class="proj-stack">
        ${p.techStack.map(t => `<span class="proj-tech">${t}</span>`).join('')}
      </div>
      <div class="proj-links">
        ${p.githubLink ? `<a href="${p.githubLink}" target="_blank" class="proj-link">↗ GitHub</a>` : ''}
        ${p.liveLink ? `<a href="${p.liveLink}" target="_blank" class="proj-link">↗ Live Demo</a>` : ''}
      </div>
    </div>
  `).join('');
}

// ===== CONTACT FORM: POST to API =====
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';
  formStatus.className = 'form-status';

  const body = {
    name: contactForm.name.value.trim(),
    email: contactForm.email.value.trim(),
    message: contactForm.message.value.trim()
  };

  try {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const json = await res.json();
    if (json.success) {
      formStatus.textContent = '✓ Message sent! I\'ll get back to you soon.';
      formStatus.className = 'form-status success';
      contactForm.reset();
    } else {
      throw new Error(json.message);
    }
  } catch (err) {
    formStatus.textContent = '✗ Something went wrong. Please email me directly.';
    formStatus.className = 'form-status error';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
  }
});

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  fetchProjects();
});
