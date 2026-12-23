// Everything personal on the site lives here. Edit this file, not the pages.

export const site = {
  name: 'Krystian Rusin',
  handle: 'kr',
  host: 'rusin',
  role: 'Software Developer',
  location: 'Burlington, ON',
  description:
    'Software developer building backend and distributed systems. Notes on what I build and what broke along the way.',
  email: 'krystian.r@hotmail.com',
  github: 'https://github.com/KrystianRusin',
  // Leave empty to hide the link.
  linkedin: 'https://www.linkedin.com/in/krystian-rusin-83b5b4186/',
};

export type Project = {
  name: string;
  summary: string;
  stack: string[];
  status: 'active' | 'shipped' | 'wip';
  repo?: string;
  // Slug of a post in src/content/writing, if there's a write-up.
  writeup?: string;
  metric?: string;
};

export const projects: Project[] = [
  {
    name: 'sts2-rl',
    summary:
      'Distributed PPO training for Slay the Spire 2. Up to twenty Dockerized actors run headless games, a GPU inference server batches their decisions, and a Go gRPC coordinator groups rollouts into rounds and recovers from individual crashes. One transformer policy plays all five characters.',
    stack: ['Go', 'gRPC', 'Python', 'PyTorch', 'Docker', 'Prometheus', 'Grafana'],
    status: 'active',
    repo: 'https://github.com/KrystianRusin/Slay-The-Spire-RL',
    writeup: 'sts2-distributed-training',
    metric: 'first-boss win rate ~25% → ~74%',
  },
  {
    name: 'chip8-emu',
    summary:
      'A CHIP-8 emulator in Rust. The core library runs the fetch, decode and execute loop over the full instruction set, with 4 KB of RAM, 16 registers, a call stack and 60 Hz timers. A separate SDL2 front end draws the 64×32 screen and maps the keyboard.',
    stack: ['Rust', 'SDL2'],
    status: 'shipped',
    repo: 'https://github.com/KrystianRusin/chip8-emu',
    metric: 'plays Pong',
  },
];

export type Job = { when: string; title: string; org: string; detail: string };

export const experience: Job[] = [
  {
    when: '2025-06 → now',
    title: 'Software Developer',
    org: 'MAK Consulting Group',
    detail:
      'Features end to end for an MES platform used at 300+ factories in 60+ countries: C#/ASP.NET, SQL Server, Angular and OPC/PLC integrations. Cut pre-prod to prod configuration migrations from ~3 hours to ~5 minutes, and eliminated a SQL Server deadlock that interrupted a factory ~21 times a week.',
  },
  {
    when: '2023-11 → now',
    title: 'Software Developer',
    org: 'Independent, contract',
    detail:
      "An LLM coaching chatbot for Basadur Applied Creativity's platform of 150,000+ users, an AI slide-deck generator that builds a 20+ slide branded deck in ~2 minutes, and the Discord bot and backend for Healthy Gamer's 50,000+ member community.",
  },
  {
    when: '2018 → 2023',
    title: 'B.Eng., Software Engineering & Management',
    org: 'Ontario Tech University',
    detail: '',
  },
];
