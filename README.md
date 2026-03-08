# 🔐 DevVault

<div align="center">

```
██████╗ ███████╗██╗   ██╗██╗   ██╗ █████╗ ██╗   ██╗██╗  ████████╗
██╔══██╗██╔════╝██║   ██║██║   ██║██╔══██╗██║   ██║██║  ╚══██╔══╝
██║  ██║█████╗  ██║   ██║██║   ██║███████║██║   ██║██║     ██║   
██║  ██║██╔══╝  ╚██╗ ██╔╝╚██╗ ██╔╝██╔══██║██║   ██║██║     ██║   
██████╔╝███████╗ ╚████╔╝  ╚████╔╝ ██║  ██║╚██████╔╝███████╗██║   
╚═════╝ ╚══════╝  ╚═══╝    ╚═══╝  ╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝   
```

**Developer Knowledge & Collaboration Platform**

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.0-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com)
[![Express](https://img.shields.io/badge/Express-4.x-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](./LICENSE)

</div>

---

## 📸 Screenshots

> _Screenshots will be added after deployment. Run the app locally to see the full UI._

| Dark Theme | Light Theme |
|---|---|
| _(Homepage with animated hero)_ | _(Light mode toggle)_ |
| _(Snippet detail with syntax highlighting)_ | _(Article with markdown rendering)_ |

---

## 🚀 Features

### 🔐 Authentication
- JWT-based authentication (7-day expiry)
- User registration & login
- Profile management (avatar, bio, social links)
- Password change functionality
- Role-based access control (user / admin)

### 📝 Code Snippets
- Create, edit, delete code snippets
- Syntax highlighting for 20+ languages (One Dark theme)
- Copy-to-clipboard functionality
- Like/unlike system
- Public/private visibility toggle
- Filter by language, tags, and sort options
- Full-text search

### 📖 Articles / Blog
- Markdown editor and renderer
- Categories: Tutorial, Guide, Opinion, News, Review
- Estimated reading time
- Like/unlike system
- Cover image support
- Tag-based filtering

### 🔖 Bookmarks
- Save developer resources with URL, description, tags
- Category filtering (Documentation, Tool, Tutorial, Blog, Video, Course, Other)
- Auto favicon display via Google Favicon API

### 🛠️ Tools Directory
- Community-curated developer tools
- Upvote/downvote system
- Pricing tiers (Free, Freemium, Paid)
- Admin-featured tools
- Category and search filtering

### 💬 Comments
- Comment on snippets, articles, and tools
- Nested replies (1 level deep)
- Edit/delete own comments
- Relative timestamps ("2 hours ago")

### 📊 Dashboard
- Personal stats overview
- Total likes received across all content
- Recent activity feed
- Beautiful stat cards with gradients

### 🔍 Explore & Search
- Trending content across all modules
- Global debounced search (300ms)
- Grouped results by content type
- Tabbed explore interface

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| **Node.js 18+** | Runtime |
| **Express.js 4.x** | Web framework |
| **MongoDB 7.x** | Database |
| **Mongoose 8.x** | ODM |
| **JWT** | Authentication tokens |
| **bcryptjs** | Password hashing (12 rounds) |
| **express-validator** | Input validation |
| **express-rate-limit** | API rate limiting (100 req/15min) |
| **Morgan** | HTTP request logging |
| **CORS** | Cross-origin resource sharing |

### Frontend
| Technology | Purpose |
|---|---|
| **React 18** | UI framework |
| **Vite 5** | Build tool |
| **React Router v6** | Client-side routing |
| **Axios** | HTTP client |
| **React Icons** | Icon library |
| **React Toastify** | Toast notifications |
| **React Markdown** | Markdown rendering |
| **React Syntax Highlighter** | Code highlighting |
| **Framer Motion** | Animations |

### Design
- 100% hand-written CSS (no frameworks)
- CSS custom properties for theming
- Glassmorphism cards
- Dark/Light theme toggle
- Fully responsive (480px, 768px, 1024px, 1200px)
- Custom animations and transitions

---

## 📦 Getting Started

### Prerequisites
- Node.js 18 or higher
- MongoDB 6+ (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- npm 9+

### Installation

#### 1. Clone the repository
```bash
git clone https://github.com/Ayush-hedaoo25/DevVault.git
cd DevVault
```

#### 2. Set up the Backend
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

#### 3. Set up the Frontend
```bash
cd ../client
npm install
```

#### 4. Start the Development Servers

**Backend** (runs on port 5000):
```bash
cd server
npm run dev
```

**Frontend** (runs on port 5173):
```bash
cd client
npm run dev
```

#### 5. Seed the Database (Optional)
```bash
cd server
npm run seed
```
This creates:
- 3 users (1 admin, 2 regular users)
- 10 code snippets
- 5 articles
- 8 bookmarks
- 10 developer tools
- 15 comments

Then visit `http://localhost:5173` 🎉

---

## �� Environment Variables

Create `server/.env` based on `server/.env.example`:

```env
# Server
NODE_ENV=development
PORT=5000

# Database
MONGO_URI=mongodb://localhost:27017/devvault

# JWT
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
JWT_EXPIRE=7d

# Frontend URL (for CORS)
CLIENT_URL=http://localhost:5173
```

> ⚠️ **Never commit your `.env` file to version control!**

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication
All protected routes require the header:
```
Authorization: Bearer <token>
```

### Endpoints

#### Auth
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/auth/register` | Register new user | ❌ |
| POST | `/auth/login` | Login user | ❌ |
| GET | `/auth/me` | Get current user | ✅ |
| PUT | `/auth/update-profile` | Update profile | ✅ |
| PUT | `/auth/change-password` | Change password | ✅ |

#### Snippets
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/snippets` | List public snippets | ❌ |
| GET | `/snippets/:id` | Get snippet | ❌ |
| POST | `/snippets` | Create snippet | ✅ |
| PUT | `/snippets/:id` | Update snippet | ✅ (owner) |
| DELETE | `/snippets/:id` | Delete snippet | ✅ (owner) |
| PUT | `/snippets/:id/like` | Toggle like | ✅ |
| GET | `/snippets/user/me` | My snippets | ✅ |

#### Articles
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/articles` | List articles | ❌ |
| GET | `/articles/:id` | Get article | ❌ |
| POST | `/articles` | Create article | ✅ |
| PUT | `/articles/:id` | Update article | ✅ (owner) |
| DELETE | `/articles/:id` | Delete article | ✅ (owner) |
| PUT | `/articles/:id/like` | Toggle like | ✅ |
| GET | `/articles/user/me` | My articles | ✅ |

#### Bookmarks
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/bookmarks` | My bookmarks | ✅ |
| GET | `/bookmarks/:id` | Get bookmark | ✅ |
| POST | `/bookmarks` | Create bookmark | ✅ |
| PUT | `/bookmarks/:id` | Update bookmark | ✅ (owner) |
| DELETE | `/bookmarks/:id` | Delete bookmark | ✅ (owner) |

#### Tools
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/tools` | List tools | ❌ |
| GET | `/tools/:id` | Get tool | ❌ |
| POST | `/tools` | Submit tool | ✅ |
| PUT | `/tools/:id` | Update tool | ✅ (owner) |
| DELETE | `/tools/:id` | Delete tool | ✅ (owner) |
| PUT | `/tools/:id/vote` | Upvote/Downvote | ✅ |

#### Comments
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/comments/:resourceType/:resourceId` | Get comments | ❌ |
| POST | `/comments` | Create comment | ✅ |
| PUT | `/comments/:id` | Update comment | ✅ (owner) |
| DELETE | `/comments/:id` | Delete comment | ✅ (owner) |

#### Users
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/users/:id` | Public profile | ❌ |
| GET | `/users/:id/stats` | User stats | ❌ |

**Query Parameters** (for list endpoints):
- `page` — Page number (default: 1)
- `limit` — Items per page (default: 12)
- `search` — Full-text search
- `language` — Filter by language (snippets)
- `category` — Filter by category
- `tags` — Filter by tag
- `sort` — Sort field (`newest`, `oldest`, `mostLiked`)

---

## 📁 Project Structure

```
DevVault/
├── client/                     # React Frontend (Vite)
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── api/                # Axios instance
│   │   ├── components/         # Reusable UI components
│   │   │   ├── common/         # Button, Modal, Loader, SearchBar, ThemeToggle, Avatar
│   │   │   ├── layout/         # Navbar, Footer, Sidebar
│   │   │   ├── snippets/       # Snippet-specific components
│   │   │   ├── articles/       # Article-specific components
│   │   │   ├── bookmarks/      # Bookmark-specific components
│   │   │   ├── tools/          # Tool-specific components
│   │   │   ├── comments/       # Comment system components
│   │   │   └── dashboard/      # Dashboard widgets
│   │   ├── context/            # React Context providers
│   │   ├── hooks/              # Custom React hooks
│   │   ├── pages/              # Route-level page components
│   │   ├── styles/             # CSS stylesheets
│   │   └── utils/              # Helper functions
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/                     # Node.js Backend
│   ├── src/
│   │   ├── config/             # Database connection
│   │   ├── controllers/        # Route handlers & business logic
│   │   ├── middleware/         # Auth, error handling, validation
│   │   ├── models/             # Mongoose schemas
│   │   ├── routes/             # Express router definitions
│   │   └── utils/              # ApiError class & database seeder
│   ├── server.js               # Entry point
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🧪 DevOps Playground

This project is intentionally built **without** any DevOps infrastructure so you can add it yourself as part of your training. Here are ideas to experiment with:

### 🐳 Containerization
- **Dockerize** the app with multi-stage builds (separate dev/prod images)
- Create a `docker-compose.yml` to orchestrate MongoDB + backend + frontend
- Optimize Docker image sizes with `.dockerignore`
- Use Docker volumes for MongoDB persistence
- Implement health checks in Docker containers

### ⚙️ CI/CD Pipelines
- **GitHub Actions**: Build, test, lint, and deploy on every push
- **Jenkins**: Classic CI/CD pipeline with Jenkinsfile
- **GitLab CI**: `.gitlab-ci.yml` with stages (build, test, deploy)
- **Azure DevOps**: Pipelines with YAML or classic editor
- Implement branch protection rules with status checks
- Add automated semantic versioning and changelog generation

### ☁️ Cloud Deployment
- **AWS**: EC2 (manual), ECS (containers), EKS (Kubernetes), Lambda (serverless)
- **Azure**: App Service, AKS, Container Instances, Azure Functions
- **GCP**: Cloud Run, GKE, App Engine
- **Heroku / Render / Railway**: Quick PaaS deployments
- **Vercel / Netlify**: Frontend-only deployment
- Configure custom domains, SSL/TLS certificates

### 🏗️ Infrastructure as Code
- **Terraform**: Provision cloud resources (VPCs, EC2, RDS, etc.)
- **CloudFormation**: AWS-native IaC for the full stack
- **Bicep**: Azure-native IaC
- **Pulumi**: IaC using TypeScript
- Set up state backends (S3 + DynamoDB for Terraform)

### 🔒 Security Scanning
- **SAST**: SonarQube, Semgrep, ESLint security rules, Snyk Code
- **DAST**: OWASP ZAP, Burp Suite against a running instance
- **SCA**: Snyk, npm audit, OWASP Dependency-Check
- **Container Scanning**: Trivy, Grype, Docker Scout
- **Secret Scanning**: git-secrets, truffleHog, GitHub secret scanning
- **License Compliance**: FOSSA, WhiteSource

### 📊 Monitoring & Observability
- **Metrics**: Prometheus + Grafana dashboards
- **Logging**: ELK Stack (Elasticsearch, Logstash, Kibana) or Loki + Grafana
- **APM**: Datadog, New Relic, Dynatrace
- **Tracing**: Jaeger, Zipkin, OpenTelemetry
- **Uptime Monitoring**: UptimeRobot, Pingdom, StatusPage
- **Error Tracking**: Sentry, Rollbar

### 🔥 Load Testing
- **k6**: Modern JavaScript-based load testing
- **Artillery**: Lightweight load testing with YAML scenarios
- **JMeter**: Full-featured load testing suite
- **Locust**: Python-based distributed load testing
- Create realistic test scenarios using the seeded data

### 🖥️ Shell Scripting & Automation
- Automate backup of MongoDB data
- Write deployment scripts for each environment
- Create health check scripts with alerting
- Build a local development bootstrap script
- Automate SSL certificate renewal with Let's Encrypt

### 🎯 SRE Practices
- Define **SLIs** (Service Level Indicators): API response time, error rate, uptime
- Set **SLOs** (Service Level Objectives): 99.9% uptime, p99 < 500ms
- Calculate **Error Budgets** and build burn rate alerts
- Create **runbooks** for common incidents
- Implement **chaos engineering** experiments with Chaos Monkey
- Practice **incident response**: on-call rotations, post-mortems, blameless retrospectives
- Set up **canary deployments** and **blue-green deployments**

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add some amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

Please make sure to:
- Follow the existing code style
- Write meaningful commit messages
- Test your changes thoroughly

---

## 📄 License

This project is licensed under the **MIT License**.

```
MIT License

Copyright (c) 2024 DevVault

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

<div align="center">

Made with ❤️ for developers, by developers.

**⭐ Star this repo if you find it useful!**

</div>
