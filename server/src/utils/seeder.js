import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import connectDB from '../config/db.js';
import User from '../models/User.js';
import Snippet from '../models/Snippet.js';
import Article from '../models/Article.js';
import Bookmark from '../models/Bookmark.js';
import Tool from '../models/Tool.js';
import Comment from '../models/Comment.js';

const seed = async () => {
  if (process.env.NODE_ENV === 'production') {
    console.error('❌ Seeder must NOT be run in production environments!');
    process.exit(1);
  }
  await connectDB();

  console.log('🗑️  Dropping existing data...');
  await Promise.all([
    User.deleteMany(),
    Snippet.deleteMany(),
    Article.deleteMany(),
    Bookmark.deleteMany(),
    Tool.deleteMany(),
    Comment.deleteMany(),
  ]);

  // ── Users ────────────────────────────────────────────────────────────────
  console.log('👤 Seeding users...');
  const hashedPassword = await bcrypt.hash('password123', 12);

  const users = await User.insertMany([
    {
      username: 'admin',
      email: 'admin@devvault.io',
      password: hashedPassword,
      role: 'admin',
      bio: 'DevVault platform administrator. Full-stack engineer passionate about developer tools.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
      socialLinks: {
        github: 'https://github.com/devvault',
        twitter: 'https://twitter.com/devvault',
        website: 'https://devvault.io',
      },
    },
    {
      username: 'alex_dev',
      email: 'alex@example.com',
      password: hashedPassword,
      role: 'user',
      bio: 'Frontend developer specializing in React and TypeScript. Coffee addict ☕',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
      socialLinks: {
        github: 'https://github.com/alex_dev',
        twitter: 'https://twitter.com/alex_dev',
        linkedin: 'https://linkedin.com/in/alex-dev',
      },
    },
    {
      username: 'sara_codes',
      email: 'sara@example.com',
      password: hashedPassword,
      role: 'user',
      bio: 'Backend wizard with Go and Node.js. Open-source contributor & technical writer.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sara',
      socialLinks: {
        github: 'https://github.com/sara_codes',
        website: 'https://saracodes.dev',
      },
    },
  ]);

  const [adminUser, alex, sara] = users;

  // ── Snippets ─────────────────────────────────────────────────────────────
  console.log('💾 Seeding snippets...');
  const snippets = await Snippet.insertMany([
    {
      title: 'Debounce Hook (React)',
      description: 'A reusable React hook that debounces any rapidly-changing value.',
      code: `import { useState, useEffect } from 'react';

export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}`,
      language: 'javascript',
      tags: ['react', 'hooks', 'performance', 'typescript'],
      author: alex._id,
      likes: [adminUser._id, sara._id],
      isPublic: true,
    },
    {
      title: 'Deep Clone Object (JavaScript)',
      description: 'Recursively deep-clones a JavaScript object without using JSON tricks.',
      code: `function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj.getTime());
  if (obj instanceof Array) return obj.map(item => deepClone(item));

  return Object.fromEntries(
    Object.entries(obj).map(([key, val]) => [key, deepClone(val)])
  );
}`,
      language: 'javascript',
      tags: ['javascript', 'utility', 'clone'],
      author: alex._id,
      likes: [sara._id],
      isPublic: true,
    },
    {
      title: 'Python Retry Decorator',
      description: 'Decorator that retries a function on exception with exponential backoff.',
      code: `import time
import functools

def retry(max_attempts=3, delay=1, backoff=2, exceptions=(Exception,)):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            attempts = 0
            current_delay = delay
            while attempts < max_attempts:
                try:
                    return func(*args, **kwargs)
                except exceptions as e:
                    attempts += 1
                    if attempts == max_attempts:
                        raise
                    time.sleep(current_delay)
                    current_delay *= backoff
        return wrapper
    return decorator

@retry(max_attempts=3, delay=0.5)
def fetch_data(url):
    # your network call here
    pass`,
      language: 'python',
      tags: ['python', 'decorator', 'error-handling', 'retry'],
      author: sara._id,
      likes: [adminUser._id, alex._id],
      isPublic: true,
    },
    {
      title: 'CSS Glassmorphism Card',
      description: 'A trendy glassmorphism-style card component using pure CSS.',
      code: `.glass-card {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 8px 32px rgba(31, 38, 135, 0.2);
  color: #fff;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.glass-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 48px rgba(31, 38, 135, 0.3);
}`,
      language: 'css',
      tags: ['css', 'glassmorphism', 'design', 'ui'],
      author: alex._id,
      likes: [sara._id, adminUser._id],
      isPublic: true,
    },
    {
      title: 'Express JWT Middleware',
      description: 'Minimal Express middleware to protect routes with JWT.',
      code: `import jwt from 'jsonwebtoken';

export const protect = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const token = auth.split(' ')[1];
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};`,
      language: 'javascript',
      tags: ['nodejs', 'express', 'jwt', 'auth', 'middleware'],
      author: sara._id,
      likes: [alex._id],
      isPublic: true,
    },
    {
      title: 'SQL Pagination Query',
      description: 'Efficient keyset (cursor-based) pagination for large SQL tables.',
      code: `-- Keyset pagination - much faster than OFFSET for large datasets
SELECT id, title, created_at
FROM posts
WHERE created_at < :last_seen_created_at
   OR (created_at = :last_seen_created_at AND id < :last_seen_id)
ORDER BY created_at DESC, id DESC
LIMIT :page_size;

-- Index to support this query
CREATE INDEX idx_posts_pagination ON posts (created_at DESC, id DESC);`,
      language: 'sql',
      tags: ['sql', 'pagination', 'performance', 'database'],
      author: adminUser._id,
      likes: [alex._id, sara._id],
      isPublic: true,
    },
    {
      title: 'Mongoose Aggregation Pipeline',
      description: 'Example pipeline that groups posts by author and counts total likes.',
      code: `const result = await Post.aggregate([
  { $match: { isPublic: true } },
  {
    $group: {
      _id: '$author',
      totalPosts: { $sum: 1 },
      totalLikes: { $sum: { $size: '$likes' } },
    },
  },
  {
    $lookup: {
      from: 'users',
      localField: '_id',
      foreignField: '_id',
      as: 'author',
    },
  },
  { $unwind: '$author' },
  { $sort: { totalLikes: -1 } },
  { $limit: 10 },
]);`,
      language: 'javascript',
      tags: ['mongodb', 'mongoose', 'aggregation', 'nodejs'],
      author: sara._id,
      likes: [adminUser._id],
      isPublic: true,
    },
    {
      title: 'Bash Script: Git Branch Cleanup',
      description: 'Safely delete all local branches that have already been merged into main.',
      code: `#!/usr/bin/env bash
set -euo pipefail

TARGET="${1:-main}"

echo "Pruning remote tracking branches..."
git fetch --prune

echo "Deleting merged local branches (excluding $TARGET)..."
git branch --merged "$TARGET" \
  | grep -vE "^\\*|^\\s*$TARGET$" \
  | xargs -r git branch -d

echo "Done! Remaining branches:"
git branch`,
      language: 'bash',
      tags: ['bash', 'git', 'devops', 'automation'],
      author: adminUser._id,
      likes: [alex._id, sara._id],
      isPublic: true,
    },
    {
      title: 'TypeScript Generic Fetch Wrapper',
      description: 'A typed fetch utility that throws on non-OK responses and parses JSON.',
      code: `async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: response.statusText }));
    throw new Error(error.message ?? 'Request failed');
  }

  return response.json() as Promise<T>;
}

// Usage
const user = await apiFetch<{ id: string; name: string }>('/api/users/1');`,
      language: 'typescript',
      tags: ['typescript', 'fetch', 'api', 'generics'],
      author: alex._id,
      likes: [sara._id, adminUser._id],
      isPublic: true,
    },
    {
      title: 'Docker Compose: Node + Mongo Dev Stack',
      description: 'A ready-to-use docker-compose.yml for a Node.js + MongoDB development environment.',
      code: `version: '3.9'

services:
  api:
    build: .
    ports:
      - '5000:5000'
    environment:
      - NODE_ENV=development
      - MONGO_URI=mongodb://mongo:27017/devvault
    volumes:
      - .:/app
      - /app/node_modules
    depends_on:
      - mongo
    command: npm run dev

  mongo:
    image: mongo:7
    ports:
      - '27017:27017'
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:`,
      language: 'yaml',
      tags: ['docker', 'mongodb', 'nodejs', 'devops'],
      author: adminUser._id,
      likes: [alex._id, sara._id],
      isPublic: true,
    },
  ]);

  // ── Articles ─────────────────────────────────────────────────────────────
  console.log('📝 Seeding articles...');
  const articles = await Article.insertMany([
    {
      title: 'Getting Started with React Server Components',
      content: `React Server Components (RSC) represent a paradigm shift in how we think about rendering in React applications. Unlike traditional client components, RSCs run exclusively on the server, meaning they have zero impact on your JavaScript bundle size.

## What Are Server Components?

Server Components allow you to render components on the server without shipping their code to the client. This means you can safely use Node.js APIs, access databases directly, and keep sensitive data like API keys away from the client.

\`\`\`jsx
// This component runs only on the server
async function UserProfile({ userId }) {
  const user = await db.user.findUnique({ where: { id: userId } });
  return <div>{user.name}</div>;
}
\`\`\`

## Key Benefits

1. **Zero bundle impact** – Server Component code is never sent to the browser
2. **Direct backend access** – Query your database or read the filesystem without an API layer
3. **Improved performance** – Faster initial page loads with streaming HTML

## When to Use Client Components

Use the \`"use client"\` directive when you need:
- Event listeners (onClick, onChange)
- Browser APIs (localStorage, navigator)
- React hooks (useState, useEffect)

## Conclusion

React Server Components are production-ready in Next.js 13+ with the App Router. Start small, measure performance, and gradually migrate data-fetching components to the server.`,
      category: 'Tutorial',
      tags: ['react', 'nextjs', 'server-components', 'performance'],
      author: alex._id,
      coverImage: 'https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=1200',
      likes: [sara._id, adminUser._id],
    },
    {
      title: 'Building a Resilient REST API with Node.js and MongoDB',
      content: `A production-grade API needs more than just working endpoints — it needs error handling, validation, rate limiting, and observability baked in from day one.

## Project Structure

Organise your Node.js project by feature or by type. For most small-to-medium projects, a type-based structure works well:

\`\`\`
src/
├── controllers/
├── models/
├── routes/
├── middleware/
└── utils/
\`\`\`

## Error Handling

Use a centralised error handler as Express middleware. Create a custom \`ApiError\` class to carry HTTP status codes:

\`\`\`js
class ApiError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}
\`\`\`

## Validation

Never trust user input. Use \`express-validator\` to validate request bodies declaratively before they reach your controller.

## Rate Limiting

Use \`express-rate-limit\` to protect your API against brute-force and DoS attacks:

\`\`\`js
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use('/api', limiter);
\`\`\`

## Observability

Use \`morgan\` in development for request logging. In production, ship structured JSON logs to a log aggregation service like Datadog or Grafana Loki.

Building a resilient API is an iterative process — start with these foundations and evolve based on your observability data.`,
      category: 'Guide',
      tags: ['nodejs', 'express', 'mongodb', 'api', 'backend'],
      author: sara._id,
      coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200',
      likes: [alex._id, adminUser._id],
    },
    {
      title: 'Why TypeScript Is No Longer Optional for Serious Projects',
      content: `Five years ago, TypeScript was a nice-to-have. Today, it is a necessity for any project with more than one contributor or a lifespan beyond three months.

## The Maintenance Problem

JavaScript's dynamic typing is fantastic for rapid prototyping but becomes a liability at scale. Without types, every function call is a leap of faith. With TypeScript, your editor knows the shape of every object, every return value, every parameter.

## The Refactoring Superpower

The single biggest productivity win from TypeScript is fearless refactoring. Rename a field, change a function signature — TypeScript surfaces every call site that needs updating before you even run the code.

## Common Objections

**"It slows down development"** – Type errors you catch at compile time save hours of debugging at runtime.

**"We write tests instead"** – Tests and types complement each other; they guard different failure modes.

**"The configuration is complex"** – Start with \`"strict": false\` and tighten gradually. Even loose TypeScript is better than none.

## Getting Started

\`\`\`bash
npm install -D typescript @types/node
npx tsc --init
\`\`\`

TypeScript's return on investment compounds over time. Every hour you spend adding types today saves multiple hours of debugging and onboarding in the future.`,
      category: 'Opinion',
      tags: ['typescript', 'javascript', 'best-practices'],
      author: alex._id,
      coverImage: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=1200',
      likes: [sara._id],
    },
    {
      title: 'Docker in 2024: Multi-Stage Builds and Distroless Images',
      content: `Container images have a dirty secret: most are far larger than they need to be. A bloated image means slower CI pipelines, higher registry costs, and a larger attack surface. Multi-stage builds and distroless base images solve all three problems.

## Multi-Stage Builds

A multi-stage Dockerfile uses multiple \`FROM\` statements. Only the final stage ends up in your image:

\`\`\`dockerfile
# Stage 1: build
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: run
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
EXPOSE 5000
CMD ["node", "dist/server.js"]
\`\`\`

## Distroless Images

Google's distroless images contain only your application and its runtime dependencies — no shell, no package manager, no extra tools. This dramatically reduces the attack surface.

\`\`\`dockerfile
FROM gcr.io/distroless/nodejs20-debian12
COPY --from=builder /app/dist /app/dist
CMD ["/app/dist/server.js"]
\`\`\`

## Results

Switching a typical Node.js app from \`node:20\` to a multi-stage distroless build reduces image size from ~1.1 GB to under 150 MB.`,
      category: 'Tutorial',
      tags: ['docker', 'devops', 'containers', 'performance'],
      author: adminUser._id,
      coverImage: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?w=1200',
      likes: [alex._id, sara._id],
    },
    {
      title: 'MongoDB Atlas Vector Search: Building an AI-Powered App',
      content: `MongoDB Atlas Vector Search lets you perform semantic search directly in your MongoDB cluster — no separate vector database required. Combined with an embedding model, you can build recommendation engines, semantic search bars, and RAG pipelines without leaving the Mongo ecosystem.

## How It Works

Vector search stores high-dimensional embeddings alongside your documents and uses approximate nearest-neighbour (ANN) algorithms to find semantically similar documents.

## Step 1: Generate Embeddings

Use OpenAI's embedding API or a local model like \`nomic-embed-text\`:

\`\`\`js
const { data } = await openai.embeddings.create({
  model: 'text-embedding-3-small',
  input: document.content,
});
const embedding = data[0].embedding; // 1536-dimensional array
\`\`\`

## Step 2: Store with Embedding

\`\`\`js
await collection.insertOne({ ...document, embedding });
\`\`\`

## Step 3: Create the Vector Index

In Atlas UI or via the API, create a vector search index on the \`embedding\` field.

## Step 4: Query

\`\`\`js
const results = await collection.aggregate([
  {
    $vectorSearch: {
      index: 'vector_index',
      path: 'embedding',
      queryVector: queryEmbedding,
      numCandidates: 100,
      limit: 10,
    },
  },
]).toArray();
\`\`\`

Atlas Vector Search is a compelling choice for teams already on MongoDB who want semantic capabilities without operational overhead.`,
      category: 'Tutorial',
      tags: ['mongodb', 'ai', 'vector-search', 'embeddings'],
      author: sara._id,
      coverImage: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1200',
      likes: [adminUser._id, alex._id],
    },
  ]);

  // ── Bookmarks ────────────────────────────────────────────────────────────
  console.log('🔖 Seeding bookmarks...');
  await Bookmark.insertMany([
    {
      title: 'MDN Web Docs',
      url: 'https://developer.mozilla.org',
      description: 'The go-to reference for HTML, CSS, and JavaScript APIs.',
      category: 'Documentation',
      tags: ['html', 'css', 'javascript', 'web'],
      user: alex._id,
      favicon: 'https://developer.mozilla.org/favicon-48x48.cbbd161b.png',
    },
    {
      title: 'React Documentation',
      url: 'https://react.dev',
      description: 'Official React docs with interactive examples and deep-dives.',
      category: 'Documentation',
      tags: ['react', 'javascript', 'frontend'],
      user: alex._id,
      favicon: 'https://react.dev/favicon.ico',
    },
    {
      title: 'Roadmap.sh',
      url: 'https://roadmap.sh',
      description: 'Community-driven roadmaps for learning web development and DevOps.',
      category: 'Tutorial',
      tags: ['learning', 'career', 'roadmap'],
      user: sara._id,
      favicon: 'https://roadmap.sh/favicon.png',
    },
    {
      title: 'The Pragmatic Engineer Newsletter',
      url: 'https://newsletter.pragmaticengineer.com',
      description: 'In-depth engineering articles from a senior engineering perspective.',
      category: 'Blog',
      tags: ['engineering', 'career', 'newsletter'],
      user: adminUser._id,
      favicon: 'https://pragmaticengineer.com/favicon.ico',
    },
    {
      title: 'Fireship YouTube Channel',
      url: 'https://www.youtube.com/c/Fireship',
      description: 'Fast-paced, high-quality videos on modern web development topics.',
      category: 'Video',
      tags: ['video', 'web-dev', 'learning'],
      user: alex._id,
      favicon: 'https://www.youtube.com/favicon.ico',
    },
    {
      title: 'MongoDB University',
      url: 'https://learn.mongodb.com',
      description: 'Free courses on MongoDB fundamentals, aggregation, and performance.',
      category: 'Course',
      tags: ['mongodb', 'database', 'learning'],
      user: sara._id,
      favicon: 'https://learn.mongodb.com/favicon.ico',
    },
    {
      title: 'Excalidraw',
      url: 'https://excalidraw.com',
      description: 'Collaborative virtual whiteboard for sketching diagrams and system designs.',
      category: 'Tool',
      tags: ['design', 'diagramming', 'collaboration'],
      user: adminUser._id,
      favicon: 'https://excalidraw.com/favicon.ico',
    },
    {
      title: 'Docker Documentation',
      url: 'https://docs.docker.com',
      description: 'Official Docker docs covering CLI, Compose, and Swarm.',
      category: 'Documentation',
      tags: ['docker', 'containers', 'devops'],
      user: sara._id,
      favicon: 'https://docs.docker.com/favicons/docs@2x.ico',
    },
  ]);

  // ── Tools ────────────────────────────────────────────────────────────────
  console.log('🛠️  Seeding tools...');
  const tools = await Tool.insertMany([
    {
      name: 'Visual Studio Code',
      description:
        'The most popular free code editor. Packed with extensions for every language and framework, with built-in Git integration and a powerful debugger.',
      url: 'https://code.visualstudio.com',
      category: 'IDE',
      logo: 'https://code.visualstudio.com/assets/images/code-stable.png',
      pricing: 'Free',
      tags: ['editor', 'ide', 'microsoft', 'extensions'],
      submittedBy: adminUser._id,
      upvotes: [alex._id, sara._id],
      featured: true,
    },
    {
      name: 'GitHub Actions',
      description:
        'CI/CD platform integrated directly into GitHub. Automate build, test, and deploy workflows with thousands of pre-built actions from the marketplace.',
      url: 'https://github.com/features/actions',
      category: 'CI/CD',
      logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
      pricing: 'Freemium',
      tags: ['cicd', 'automation', 'github', 'devops'],
      submittedBy: adminUser._id,
      upvotes: [alex._id, sara._id],
      featured: true,
    },
    {
      name: 'Datadog',
      description:
        'Cloud-scale monitoring and analytics platform. Unify metrics, logs, and traces for full observability of your infrastructure and applications.',
      url: 'https://www.datadoghq.com',
      category: 'Monitoring',
      logo: 'https://imgix.datadoghq.com/img/about/presskit/logo-v/dd_vertical_purple.png',
      pricing: 'Paid',
      tags: ['monitoring', 'observability', 'apm', 'logs'],
      submittedBy: sara._id,
      upvotes: [adminUser._id],
    },
    {
      name: 'Snyk',
      description:
        'Developer-first security platform that automatically finds and fixes vulnerabilities in your code, open-source dependencies, containers, and IaC.',
      url: 'https://snyk.io',
      category: 'Security',
      logo: 'https://snyk.io/wp-content/themes/snyk-main/dist/images/snyk-dog.svg',
      pricing: 'Freemium',
      tags: ['security', 'vulnerabilities', 'devops', 'sca'],
      submittedBy: adminUser._id,
      upvotes: [alex._id, sara._id],
      featured: true,
    },
    {
      name: 'PlanetScale',
      description:
        'Serverless MySQL platform built on Vitess. Branch your database schema like Git, deploy with zero downtime, and scale to millions of queries per second.',
      url: 'https://planetscale.com',
      category: 'Database',
      logo: 'https://planetscale.com/favicon.ico',
      pricing: 'Freemium',
      tags: ['mysql', 'database', 'serverless', 'scaling'],
      submittedBy: sara._id,
      upvotes: [adminUser._id, alex._id],
    },
    {
      name: 'Vercel',
      description:
        'The platform for frontend developers. Deploy Next.js, SvelteKit, Astro and more with zero configuration, global CDN, and automatic previews for every PR.',
      url: 'https://vercel.com',
      category: 'Cloud',
      logo: 'https://assets.vercel.com/image/upload/front/favicon/vercel/favicon.ico',
      pricing: 'Freemium',
      tags: ['deployment', 'nextjs', 'cdn', 'serverless'],
      submittedBy: alex._id,
      upvotes: [adminUser._id, sara._id],
      featured: true,
    },
    {
      name: 'Vitest',
      description:
        'A blazing-fast unit test framework powered by Vite. Compatible with the Jest API so migration is nearly effortless. First-class TypeScript and ESM support.',
      url: 'https://vitest.dev',
      category: 'Testing',
      logo: 'https://vitest.dev/logo.svg',
      pricing: 'Free',
      tags: ['testing', 'vite', 'javascript', 'typescript'],
      submittedBy: alex._id,
      upvotes: [sara._id, adminUser._id],
    },
    {
      name: 'Postman',
      description:
        'The industry-standard API platform for building, testing, and documenting APIs. Collaborate with your team via shared collections and environments.',
      url: 'https://www.postman.com',
      category: 'Testing',
      logo: 'https://www.postman.com/favicon-32x32.png',
      pricing: 'Freemium',
      tags: ['api', 'testing', 'rest', 'documentation'],
      submittedBy: sara._id,
      upvotes: [alex._id, adminUser._id],
    },
    {
      name: 'Railway',
      description:
        'Deploy anything — Node.js, Python, databases — in seconds with a delightful developer experience. Automatic deployments from GitHub, generous free tier.',
      url: 'https://railway.app',
      category: 'Cloud',
      logo: 'https://railway.app/favicon.ico',
      pricing: 'Freemium',
      tags: ['cloud', 'deployment', 'hosting', 'paas'],
      submittedBy: adminUser._id,
      upvotes: [alex._id, sara._id],
    },
    {
      name: 'k6',
      description:
        'Open-source load testing tool for engineering teams. Write tests in JavaScript, run them anywhere, and get actionable performance insights.',
      url: 'https://k6.io',
      category: 'Testing',
      logo: 'https://k6.io/favicon-32x32.png',
      pricing: 'Free',
      tags: ['load-testing', 'performance', 'javascript', 'open-source'],
      submittedBy: sara._id,
      upvotes: [adminUser._id],
    },
  ]);

  // ── Comments ─────────────────────────────────────────────────────────────
  console.log('💬 Seeding comments...');
  const comments = await Comment.insertMany([
    // Comments on snippets[0] (Debounce Hook)
    {
      content: 'This saved me so much time! I was re-implementing this in every project. Bookmarked.',
      author: sara._id,
      resourceType: 'snippet',
      resourceId: snippets[0]._id,
    },
    {
      content: 'Great hook! Worth adding a `leading` option so it also fires on the leading edge.',
      author: adminUser._id,
      resourceType: 'snippet',
      resourceId: snippets[0]._id,
    },
    // Comments on snippets[2] (Python Retry)
    {
      content: 'The exponential backoff is a nice touch. I usually add jitter to avoid thundering herd.',
      author: alex._id,
      resourceType: 'snippet',
      resourceId: snippets[2]._id,
    },
    {
      content: 'Python Tenacity library is also worth a look for more advanced retry strategies.',
      author: adminUser._id,
      resourceType: 'snippet',
      resourceId: snippets[2]._id,
    },
    // Comments on articles[0] (RSC)
    {
      content:
        'Excellent intro to RSC! The distinction between when to use server vs client components is something a lot of beginners miss.',
      author: sara._id,
      resourceType: 'article',
      resourceId: articles[0]._id,
    },
    {
      content: 'One nuance worth mentioning: Context only works in Client Components, not in the RSC tree.',
      author: adminUser._id,
      resourceType: 'article',
      resourceId: articles[0]._id,
    },
    // Comments on articles[2] (TypeScript opinion)
    {
      content:
        'Fully agree. TypeScript pays for itself the first time you refactor a shared interface and the compiler catches every consumer that needs updating.',
      author: sara._id,
      resourceType: 'article',
      resourceId: articles[2]._id,
    },
    {
      content: 'The "slows down development" objection is a myth. Autocomplete and inference speed you up.',
      author: adminUser._id,
      resourceType: 'article',
      resourceId: articles[2]._id,
    },
    // Comments on tools[0] (VS Code)
    {
      content: 'The Remote - SSH extension alone makes VS Code worth using. Edit files on a server like they are local.',
      author: sara._id,
      resourceType: 'tool',
      resourceId: tools[0]._id,
    },
    {
      content: 'Profiles feature is underrated — I have separate setups for frontend, backend, and writing.',
      author: alex._id,
      resourceType: 'tool',
      resourceId: tools[0]._id,
    },
    // Comments on tools[5] (Vercel)
    {
      content: 'Preview deployments for every PR are a game-changer for design reviews.',
      author: alex._id,
      resourceType: 'tool',
      resourceId: tools[5]._id,
    },
    // Comments on snippets[8] (TypeScript fetch)
    {
      content: 'I love this pattern! I extend it with a `token` option to auto-set the Authorization header.',
      author: sara._id,
      resourceType: 'snippet',
      resourceId: snippets[8]._id,
    },
    // Nested replies
  ]);

  // Add a couple of nested replies
  await Comment.insertMany([
    {
      content: 'Good point! Here is a version with leading/trailing options: [link to gist]',
      author: alex._id,
      resourceType: 'snippet',
      resourceId: snippets[0]._id,
      parentComment: comments[1]._id,
    },
    {
      content: 'Agreed on jitter — without it, all retrying clients hit the server at the same time after an outage.',
      author: sara._id,
      resourceType: 'snippet',
      resourceId: snippets[2]._id,
      parentComment: comments[2]._id,
    },
    {
      content: 'Great point about Context! Providers need to be extracted into a `"use client"` wrapper component.',
      author: alex._id,
      resourceType: 'article',
      resourceId: articles[0]._id,
      parentComment: comments[5]._id,
    },
  ]);

  console.log('\n✅ Seeding complete!');
  console.log('─────────────────────────────────────────');
  console.log(`  Users:     ${await User.countDocuments()}`);
  console.log(`  Snippets:  ${await Snippet.countDocuments()}`);
  console.log(`  Articles:  ${await Article.countDocuments()}`);
  console.log(`  Bookmarks: ${await Bookmark.countDocuments()}`);
  console.log(`  Tools:     ${await Tool.countDocuments()}`);
  console.log(`  Comments:  ${await Comment.countDocuments()}`);
  console.log('─────────────────────────────────────────');
  console.log('\n🔑 Login credentials (all passwords: password123)');
  console.log('  admin@devvault.io  (admin)');
  console.log('  alex@example.com   (user)');
  console.log('  sara@example.com   (user)');

  await mongoose.disconnect();
  process.exit(0);
};

seed().catch((err) => {
  console.error('Seeder failed:', err);
  process.exit(1);
});
