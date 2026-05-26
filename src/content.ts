/**
 * Edit this file with your personal information.
 * Everything on the site is driven from here.
 */

export const profile = {
  name: 'Bhargavee Chavarkar',
  title: 'AI Engineer · MS Candidate at Carnegie Mellon University',
  tagline:
    'I build scalable AI systems — from high-performance inference pipelines and multi-agent orchestration to privacy-preserving machine learning.',
  location: 'Pittsburgh, PA',
  email: 'bhargaveekc@gmail.com',
  resumeUrl: '/resume.pdf',
  avatarUrl: '',
}

export const socialLinks = [
  { label: 'GitHub', url: 'https://github.com/bhargavee13678', icon: 'github' },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/bhargaveekalpak/',
    icon: 'linkedin',
  },
  { label: 'Email', url: 'mailto:bhargaveekc@gmail.com', icon: 'email' },
]

export const about = {
  heading: 'About Me',
  paragraphs: [
    'I am a Master of Science candidate in Artificial Intelligence Engineering at Carnegie Mellon University (GPA 3.5/4), graduating May 2026 and available from June 2026. I hold a Bachelor of Engineering in Computer Science from Mumbai University (GPA 9.17/10).',
    'My work spans AI research, backend engineering, and MLOps — from reducing inference latency by 62% at Analytics for Everyone to improving downstream signal accuracy by 57% at The Clearing Corporation of India. I am passionate about building reliable, scalable systems at the intersection of AI and production engineering.',
  ],
  highlights: [
    { label: 'Education', value: 'MS AI Engineering, CMU' },
    { label: 'Available', value: 'June 2026' },
    { label: 'Published', value: 'Elsevier — Federated Learning' },
  ],
}

export const skills = {
  heading: 'Skills',
  categories: [
    {
      name: 'Programming Languages',
      items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C', 'C++', 'Kotlin', 'R'],
    },
    {
      name: 'Infrastructure & CI/CD',
      items: ['Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'GCP', 'AWS (EC2 & S3)', 'Groovy'],
    },
    {
      name: 'Backend & Data',
      items: ['Node.js', 'SQL', 'PostgreSQL', 'MongoDB', 'Airflow'],
    },
    {
      name: 'AI Ecosystem',
      items: [
        'PyTorch',
        'LLMs',
        'RAG',
        'MLOps',
        'Milvus',
        'Differential Privacy',
        'Predictive Analytics',
      ],
    },
  ],
}

export const experience = {
  heading: 'Experience',
  items: [
    {
      role: 'Teaching Assistant — Data Structures & OOP',
      company: 'Carnegie Mellon University (ACE)',
      period: 'Nov 2025 — Dec 2025',
      description:
        'Instructed and mentored students in core computer science fundamentals, algorithm optimization, and object-oriented programming. Completed NVIDIA Deep Learning Institute workshops on GPU-accelerated data science and mentored 100+ peers through RAPIDS and CuPy workflows.',
    },
    {
      role: 'AI Intern',
      company: 'Analytics for Everyone (A4E)',
      period: 'May 2025 — Aug 2025',
      description:
        'Developed high-performance backend services optimizing inference pipelines for large models. Designed multi-step data processing architectures, reducing latency by 62%, and built scalable ingestion frameworks with algorithmic chunking to improve context accuracy.',
    },
    {
      role: 'AI Research Intern',
      company: 'The Clearing Corporation of India',
      period: 'May 2023 — Dec 2023',
      description:
        'Deployed predictive models into financial monitoring systems, improving downstream signal accuracy by 57%. Engineered a recursive Python multi-agent orchestration system for long-horizon tasks and built automated ETL pipelines for large-scale stock datasets.',
    },
  ],
}

export const projects = {
  heading: 'Projects',
  items: [
    {
      title: 'Multi-Agent Orchestration Framework (CrewAI)',
      description:
        'Architected a multi-agent system with LLM-powered agents for parallel near-miss event analysis — one agent extracting trajectory data from 360° video while another cross-referenced OpenStreetMap via API to identify infrastructure risks.',
      tags: ['CrewAI', 'LLMs', 'Python', 'OpenStreetMap'],
      liveUrl: '',
      repoUrl: '',
    },
    {
      title: 'Federated-Transfer Learning for Kidney Stone Detection',
      description:
        'Published in Elsevier. Orchestrated privacy-preserving federated learning across distributed nodes processing 12,000+ medical images, using Kubernetes and Airflow to automate training pipelines with 97% accuracy.',
      tags: ['Federated Learning', 'Kubernetes', 'Airflow', 'PyTorch'],
      liveUrl: '',
      repoUrl: '',
    },
    {
      title: 'Neural Bot Dynamics',
      description:
        'Engineered a differentiable robot simulation engine using Mamba (SSM) for linear-time inference. Containerized with Docker for reproducible deployments and automated testing via Jenkins before RL policy evaluations.',
      tags: ['Mamba', 'Docker', 'Jenkins', 'RL'],
      liveUrl: '',
      repoUrl: '',
    },
    {
      title: 'Ethereum Smart Contract Security Analysis',
      description:
        'Deciphered Smart Contract ABIs to map high-level function calls to bytecode, enabling programmatic execution of contract functions. Validated error-handling for high-latency node interactions with 100% reliability.',
      tags: ['Ethereum', 'Smart Contracts', 'Python', 'Security'],
      liveUrl: '',
      repoUrl: '',
    },
  ],
}

export const contact = {
  heading: 'Get In Touch',
  message:
    'I am available for full-time opportunities starting June 2026. Reach me at bhargaveekc@gmail.com or 412-286-5704.',
  ctaLabel: 'Send an email',
}

export const siteMeta = {
  title: 'Bhargavee Chavarkar — AI Engineer Portfolio',
  description:
    'Portfolio of Bhargavee Chavarkar — MS AI Engineering candidate at CMU, AI researcher, and backend engineer specializing in scalable ML systems.',
}
