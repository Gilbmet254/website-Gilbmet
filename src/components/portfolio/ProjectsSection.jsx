import React, { useState } from 'react';
import SectionLabel from './SectionLabel';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

const projects = [
  {
    title: 'Cloud Task Orchestrator',
    description: 'A distributed task management system with real-time collaboration, built for high-performance teams managing complex workflows at scale.',
    architecture: ['UI', 'API', 'Queue', 'Workers', 'DB'],
    language: 'TypeScript',
    tags: ['Full-Stack', 'Real-Time', 'Distributed'],
    github: 'https://github.com/gilbmetadungo',
    live: null,
    problem: 'Traditional task management tools fail at scale. When teams exceed 50+ concurrent users with complex dependency chains, most systems buckle under the coordination overhead.',
    solution: 'Built a distributed task orchestration platform using event-driven architecture. The system decomposes complex workflows into atomic units processed by worker pools, with WebSocket-powered real-time UI updates.',
    features: [
      'Event-driven architecture with message queues',
      'Real-time collaboration with conflict resolution',
      'Horizontal scaling with worker pool management',
      'Visual workflow builder with dependency graphs',
      'Automated retry logic with exponential backoff',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
  },
  {
    title: 'Neural Code Reviewer',
    description: 'An AI-powered code review assistant that analyzes pull requests, identifies patterns, and suggests improvements based on team coding standards.',
    architecture: ['GitHub', 'Webhook', 'AI Engine', 'API'],
    language: 'Python',
    tags: ['AI/ML', 'DevTools', 'Automation'],
    github: 'https://github.com/gilbmetadungo',
    live: null,
    problem: 'Code review bottlenecks slow down development velocity. Manual reviews are inconsistent and miss patterns that automated analysis could catch instantly.',
    solution: 'Developed an intelligent code review bot that integrates with GitHub workflows. It uses pattern matching and ML models to provide consistent, thorough, and instant feedback on pull requests.',
    features: [
      'GitHub webhook integration for automatic PR analysis',
      'Pattern detection across multiple programming languages',
      'Custom rule engine for team-specific coding standards',
      'Historical analysis to identify recurring issues',
      'Dashboard for code quality metrics over time',
    ],
    stack: ['Python', 'FastAPI', 'TensorFlow', 'PostgreSQL', 'Docker', 'GitHub API'],
  },
  {
    title: 'Realtime Analytics Dashboard',
    description: 'A high-performance analytics platform processing millions of events per minute with sub-second query response times and interactive visualizations.',
    architecture: ['Ingestion', 'Stream', 'OLAP', 'Dashboard'],
    language: 'Go',
    tags: ['Data Engineering', 'Performance', 'Visualization'],
    github: 'https://github.com/gilbmetadungo',
    live: null,
    problem: 'Existing analytics solutions introduce unacceptable latency when dealing with high-volume event streams, making real-time decision-making impossible.',
    solution: 'Engineered a streaming analytics pipeline with Go for the ingestion layer, achieving sub-second query latency on datasets exceeding 100M records through columnar storage and pre-aggregation strategies.',
    features: [
      'High-throughput event ingestion (1M+ events/min)',
      'Sub-second analytical queries on massive datasets',
      'Real-time dashboard with WebSocket updates',
      'Custom visualization library for complex data',
      'Automated anomaly detection and alerting',
    ],
    stack: ['Go', 'ClickHouse', 'Kafka', 'React', 'D3.js', 'Docker'],
  },
  {
    title: 'DevOps Pipeline Builder',
    description: 'A visual CI/CD pipeline builder that generates production-ready deployment configurations from drag-and-drop workflow definitions.',
    architecture: ['Editor', 'Compiler', 'Runner', 'Registry'],
    language: 'TypeScript',
    tags: ['DevOps', 'Automation', 'Infrastructure'],
    github: 'https://github.com/gilbmetadungo',
    live: null,
    problem: 'Writing CI/CD pipelines is repetitive, error-prone, and requires deep knowledge of vendor-specific syntax. Teams waste days configuring what should take minutes.',
    solution: 'Created a visual pipeline builder that abstracts CI/CD complexity into a drag-and-drop interface, generating optimized YAML configurations for multiple platforms from a single unified definition.',
    features: [
      'Visual drag-and-drop pipeline editor',
      'Multi-platform output (GitHub Actions, GitLab CI, Jenkins)',
      'Template library with community contributions',
      'Dry-run simulation before deployment',
      'Cost estimation for cloud resource usage',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Docker', 'Kubernetes'],
  },
  {
    title: 'Secure Auth Gateway',
    description: 'A zero-trust authentication gateway supporting OAuth 2.0, SAML, and passwordless authentication with built-in rate limiting and threat detection.',
    architecture: ['Client', 'Gateway', 'Auth Engine', 'Vault'],
    language: 'Go',
    tags: ['Security', 'Infrastructure', 'API'],
    github: 'https://github.com/gilbmetadungo',
    live: null,
    problem: 'Authentication is often bolted on as an afterthought, creating security vulnerabilities. Most teams lack the expertise to implement comprehensive auth correctly.',
    solution: 'Built a standalone authentication gateway that sits in front of any API, providing enterprise-grade security with minimal integration effort. Zero-trust architecture with comprehensive audit logging.',
    features: [
      'Multi-protocol support (OAuth 2.0, SAML, OIDC)',
      'Passwordless authentication flows',
      'Intelligent rate limiting and DDoS protection',
      'Real-time threat detection and blocking',
      'Complete audit trail with compliance reporting',
    ],
    stack: ['Go', 'Redis', 'PostgreSQL', 'gRPC', 'Docker', 'HashiCorp Vault'],
  },
  {
    title: 'Open Source Contribution Tracker',
    description: 'A platform that aggregates, visualizes, and gamifies open-source contributions across multiple repositories and organizations.',
    architecture: ['Scraper', 'API', 'Processor', 'Frontend'],
    language: 'JavaScript',
    tags: ['Open Source', 'Full-Stack', 'Social'],
    github: 'https://github.com/gilbmetadungo',
    live: null,
    problem: 'Open source contributors struggle to track and showcase their impact across fragmented platforms. Organizations cannot easily identify and reward top contributors.',
    solution: 'Developed a contribution tracking platform that aggregates data from GitHub, GitLab, and other platforms, providing unified dashboards, achievement badges, and impact metrics for developers and organizations.',
    features: [
      'Multi-platform contribution aggregation',
      'Achievement system with milestone badges',
      'Contribution impact scoring algorithm',
      'Organization leaderboards and analytics',
      'Public profile pages for developer portfolios',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Redis', 'GitHub API'],
  },
];

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-32 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto">
      <SectionLabel index={3} label="REPOSITORY_MATRIX" />

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
        <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight">
          Featured
          <br />
          <span className="text-primary">projects</span>
        </h2>
        <a
          href="https://github.com/gilbmetadungo"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs tracking-widest text-muted-foreground hover:text-primary transition-colors"
        >
          VIEW ALL ON GITHUB →
        </a>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
        {projects.map((project, i) => (
          <div key={project.title} className="bg-background">
            <ProjectCard
              project={project}
              index={i}
              onSelect={setSelectedProject}
            />
          </div>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}