import React, { useState } from 'react';
import {
    Home, Workflow, Layers, Code, Users, Database, Cloud, Shield, Zap,
    Smartphone, Globe, CreditCard, Bell, CheckCircle, TrendingUp, ArrowRight,
    Menu, X, Server, Lock, Cpu, FileText, GitBranch, Target, Calendar,
    Activity, Settings, Package, DollarSign, BarChart, Clock, CheckSquare
} from 'lucide-react';

const EvenationDemo = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [expandedSection, setExpandedSection] = useState(null);

    const tabs = [
        { id: 'overview', label: 'Business Overview', icon: Target },
        { id: 'proposal', label: 'Our Proposal', icon: FileText },
        { id: 'understanding', label: 'Requirements Analysis', icon: CheckSquare },
        { id: 'architecture', label: 'System Architecture', icon: Layers },
        { id: 'techstack', label: 'Technology Stack', icon: Code },
        { id: 'workflow', label: 'Technical Workflows', icon: Workflow },
        { id: 'sprints', label: 'Sprint Planning', icon: Calendar },
        { id: 'infrastructure', label: 'Infrastructure & DevOps', icon: Server },
        { id: 'security', label: 'Security & Compliance', icon: Lock }
    ];

    console.log('Tabs:', tabs); // Debug log

    const businessRequirements = {
        core: [
            {
                title: 'Multi-Event Marketplace',
                desc: 'Platform supporting celebratory (weddings, birthdays, corporate) and solemn events (funerals, memorial services)',
                tech: 'Multi-tenant architecture with event-specific workflows',
                complexity: 'High'
            },
            {
                title: 'Reverse Bidding System',
                desc: 'Vendors compete for customer bookings through competitive bidding mechanism',
                tech: 'Real-time bidding engine with WebSocket connections',
                complexity: 'High'
            },
            {
                title: 'Bundled Insurance Integration',
                desc: 'Universal protection covering performance guarantee, cancellation, and liability',
                tech: 'Third-party insurance API integration with custom policy management',
                complexity: 'Medium'
            },
            {
                title: 'Escrow Payment System',
                desc: 'Secure payment holding and release mechanism based on service completion',
                tech: 'Payment gateway integration with state machine for fund management',
                complexity: 'High'
            }
        ],
        userRoles: [
            { role: 'Customer', access: 'Event booking, vendor browsing, payment, feedback, claims' },
            { role: 'Vendor', access: 'Profile management, bid submission, payment tracking, dispute resolution' },
            { role: 'Admin', access: 'Platform oversight, vendor verification, analytics, system configuration' },
            { role: 'Operations', access: 'Event monitoring, vendor assignment, real-time issue resolution' },
            { role: 'Claims Manager', access: 'Claim processing, verification, approval workflow' },
            { role: 'Finance', access: 'Payment processing, refund management, financial reporting' }
        ],
        scalability: [
            { metric: 'Year 1', events: '500/month', users: '~6K', vendors: '200+' },
            { metric: 'Year 2', events: '1,000/month', users: '~12K', vendors: '500+' },
            { metric: 'Year 3', events: '2,000/month', users: '~24K', vendors: '1,000+' }
        ]
    };

    const systemArchitecture = {
        frontend: {
            title: 'Frontend Architecture',
            layers: [
                {
                    name: 'Web Application',
                    tech: 'Next.js 14 with App Router',
                    features: ['Server-Side Rendering (SSR)', 'Static Site Generation (SSG)', 'API Routes', 'Image Optimization'],
                    justification: 'SEO critical for event discovery, improved Core Web Vitals, better UX'
                },
                {
                    name: 'Mobile Applications',
                    tech: 'React Native with Expo',
                    features: ['iOS & Android native features', 'Push notifications', 'Biometric auth', 'Offline mode'],
                    justification: 'Single codebase for cross-platform, faster time-to-market'
                },
                {
                    name: 'State Management',
                    tech: 'Redux Toolkit + RTK Query',
                    features: ['Centralized state', 'Optimistic updates', 'Cache management', 'Auto-refetching'],
                    justification: 'Complex state with real-time updates, efficient data fetching'
                },
                {
                    name: 'UI Framework',
                    tech: 'Tailwind CSS + shadcn/ui',
                    features: ['Utility-first styling', 'Dark mode', 'Responsive design', 'Accessibility'],
                    justification: 'Rapid development, consistent design system, maintainable'
                }
            ]
        },
        backend: {
            title: 'Backend Architecture',
            layers: [
                {
                    name: 'API Gateway',
                    tech: 'Kong Gateway',
                    features: ['Rate limiting', 'Authentication', 'Load balancing', 'API versioning', 'Request/Response transformation'],
                    justification: 'Single entry point, security layer, traffic management'
                },
                {
                    name: 'Microservices',
                    services: [
                        { name: 'User Service', responsibility: 'Authentication, authorization, profile management', tech: 'Node.js + Express' },
                        { name: 'Event Service', responsibility: 'Event creation, management, lifecycle tracking', tech: 'Node.js + Express' },
                        { name: 'Vendor Service', responsibility: 'Vendor onboarding, verification, profile, ratings', tech: 'Node.js + Express' },
                        { name: 'Bidding Service', responsibility: 'Reverse bidding engine, real-time bid updates', tech: 'Node.js + Socket.io' },
                        { name: 'Payment Service', responsibility: 'Escrow management, payment processing, refunds', tech: 'Node.js + Express' },
                        { name: 'Insurance Service', responsibility: 'Policy creation, claims processing, integration', tech: 'Node.js + Express' },
                        { name: 'Notification Service', responsibility: 'Email, SMS, push notifications, in-app alerts', tech: 'Node.js + Bull Queue' },
                        { name: 'Analytics Service', responsibility: 'Data aggregation, reporting, insights', tech: 'Python + FastAPI' },
                        { name: 'Search Service', responsibility: 'Vendor search, filtering, recommendations', tech: 'Elasticsearch' }
                    ]
                },
                {
                    name: 'API Design',
                    tech: 'RESTful + GraphQL Hybrid',
                    features: ['REST for CRUD operations', 'GraphQL for complex queries', 'gRPC for inter-service communication'],
                    justification: 'REST simplicity + GraphQL flexibility, gRPC performance for internal calls'
                },
                {
                    name: 'Message Queue',
                    tech: 'RabbitMQ',
                    features: ['Asynchronous processing', 'Event-driven architecture', 'Job scheduling', 'Retry mechanisms'],
                    justification: 'Decoupled services, handle spike loads, reliable delivery'
                }
            ]
        },
        data: {
            title: 'Data Layer Architecture',
            components: [
                {
                    name: 'Primary Database',
                    tech: 'PostgreSQL 15',
                    usage: 'Users, events, bookings, vendors, transactions',
                    features: ['ACID compliance', 'Complex queries', 'Foreign key constraints', 'Full-text search'],
                    schema: 'Multi-tenant with proper indexing and partitioning'
                },
                {
                    name: 'Cache Layer',
                    tech: 'Redis Cluster',
                    usage: 'Session management, API response caching, real-time data',
                    features: ['In-memory storage', 'Pub/Sub', 'Sorted sets for leaderboards', 'TTL support'],
                    justification: 'Sub-millisecond latency, reduce DB load by 70%'
                },
                {
                    name: 'Document Store',
                    tech: 'MongoDB',
                    usage: 'Activity logs, analytics events, unstructured vendor data',
                    features: ['Schema flexibility', 'Horizontal scaling', 'Aggregation pipeline'],
                    justification: 'Flexible schema for evolving data, efficient for logs'
                },
                {
                    name: 'Search Engine',
                    tech: 'Elasticsearch',
                    usage: 'Vendor search, event discovery, autocomplete',
                    features: ['Full-text search', 'Fuzzy matching', 'Geo-spatial queries', 'Aggregations'],
                    justification: 'Lightning-fast search, typo tolerance, location-based discovery'
                },
                {
                    name: 'Object Storage',
                    tech: 'AWS S3',
                    usage: 'Images, documents, videos, invoices, contracts',
                    features: ['Unlimited storage', 'CDN integration', 'Versioning', 'Lifecycle policies'],
                    justification: 'Cost-effective, highly durable (99.999999999%)'
                }
            ]
        },
        ai: {
            title: 'AI/ML Components',
            models: [
                {
                    name: 'Vendor Matching Engine',
                    tech: 'Python + TensorFlow',
                    algorithm: 'Collaborative filtering + content-based recommendation',
                    features: ['Customer preference learning', 'Vendor performance scoring', 'Smart suggestions'],
                    deployment: 'TensorFlow Serving on Kubernetes'
                },
                {
                    name: 'Dynamic Pricing Model',
                    tech: 'Python + Scikit-learn',
                    algorithm: 'Regression models with demand forecasting',
                    features: ['Peak time detection', 'Seasonal adjustments', 'Competitor analysis'],
                    deployment: 'FastAPI microservice'
                },
                {
                    name: 'Fraud Detection',
                    tech: 'Python + XGBoost',
                    algorithm: 'Anomaly detection with supervised learning',
                    features: ['Fake vendor detection', 'Payment fraud prevention', 'Suspicious activity alerts'],
                    deployment: 'Real-time scoring service'
                },
                {
                    name: 'Sentiment Analysis',
                    tech: 'Python + Hugging Face Transformers',
                    algorithm: 'BERT-based NLP model',
                    features: ['Review sentiment scoring', 'Customer satisfaction tracking', 'Vendor reputation management'],
                    deployment: 'Batch processing with Airflow'
                }
            ]
        }
    };

    const techStackDetailed = {
        frontend: {
            category: 'Frontend Technologies',
            stacks: [
                {
                    tech: 'Next.js 14',
                    version: '14.x',
                    purpose: 'React framework with SSR/SSG',
                    why: 'SEO optimization, faster page loads, API routes, built-in optimization',
                    alternatives: 'Remix, Gatsby',
                    learningCurve: 'Medium'
                },
                {
                    tech: 'React Native + Expo',
                    version: 'React Native 0.73, Expo SDK 50',
                    purpose: 'Cross-platform mobile development',
                    why: 'Single codebase, 70% code reuse, OTA updates, native performance',
                    alternatives: 'Flutter, Native iOS/Android',
                    learningCurve: 'Medium'
                },
                {
                    tech: 'TypeScript',
                    version: '5.x',
                    purpose: 'Type-safe JavaScript',
                    why: 'Catch errors early, better IDE support, improved maintainability, team collaboration',
                    alternatives: 'JavaScript',
                    learningCurve: 'Medium'
                },
                {
                    tech: 'Redux Toolkit + RTK Query',
                    version: '2.x',
                    purpose: 'State management & data fetching',
                    why: 'Reduced boilerplate, built-in caching, optimistic updates, DevTools',
                    alternatives: 'Zustand, React Query, Recoil',
                    learningCurve: 'Medium-High'
                },
                {
                    tech: 'Tailwind CSS',
                    version: '3.x',
                    purpose: 'Utility-first CSS framework',
                    why: 'Rapid styling, smaller bundle, consistent design, JIT compiler',
                    alternatives: 'Bootstrap, Material-UI, Styled Components',
                    learningCurve: 'Low-Medium'
                },
                {
                    tech: 'Socket.io Client',
                    version: '4.x',
                    purpose: 'Real-time bidirectional communication',
                    why: 'Live bidding updates, notifications, chat support',
                    alternatives: 'native WebSockets, Pusher',
                    learningCurve: 'Medium'
                }
            ]
        },
        backend: {
            category: 'Backend Technologies',
            stacks: [
                {
                    tech: 'Node.js',
                    version: '20.x LTS',
                    purpose: 'JavaScript runtime',
                    why: 'Non-blocking I/O, massive ecosystem, JavaScript across stack, high performance',
                    alternatives: 'Python Django/FastAPI, Java Spring Boot',
                    learningCurve: 'Low-Medium'
                },
                {
                    tech: 'Express.js',
                    version: '4.x',
                    purpose: 'Web framework',
                    why: 'Minimal, flexible, extensive middleware, large community',
                    alternatives: 'Fastify, Koa, NestJS',
                    learningCurve: 'Low'
                },
                {
                    tech: 'NestJS',
                    version: '10.x',
                    purpose: 'Enterprise Node.js framework',
                    why: 'TypeScript-first, modular architecture, dependency injection, scalable',
                    alternatives: 'Express with manual setup',
                    learningCurve: 'Medium-High'
                },
                {
                    tech: 'GraphQL + Apollo Server',
                    version: 'GraphQL 16, Apollo 4',
                    purpose: 'Query language for APIs',
                    why: 'Efficient data fetching, single endpoint, typed schema, reduce over-fetching',
                    alternatives: 'REST only',
                    learningCurve: 'Medium-High'
                },
                {
                    tech: 'Socket.io',
                    version: '4.x',
                    purpose: 'Real-time engine',
                    why: 'Bidding engine, live notifications, real-time tracking',
                    alternatives: 'WebSockets, Server-Sent Events',
                    learningCurve: 'Medium'
                },
                {
                    tech: 'Bull Queue',
                    version: '4.x',
                    purpose: 'Job queue based on Redis',
                    why: 'Background jobs, scheduled tasks, retry logic, job priorities',
                    alternatives: 'Agenda, Bee Queue',
                    learningCurve: 'Medium'
                },
                {
                    tech: 'Passport.js',
                    version: '0.7.x',
                    purpose: 'Authentication middleware',
                    why: 'Multiple strategies (JWT, OAuth, local), flexible, well-tested',
                    alternatives: 'Custom auth, Auth0',
                    learningCurve: 'Low-Medium'
                }
            ]
        },
        database: {
            category: 'Database & Storage',
            stacks: [
                {
                    tech: 'PostgreSQL',
                    version: '15.x',
                    purpose: 'Primary relational database',
                    why: 'ACID compliance, JSON support, full-text search, proven reliability, complex queries',
                    config: 'Master-Slave replication, Connection pooling (PgBouncer)',
                    alternatives: 'MySQL, SQL Server',
                    learningCurve: 'Medium'
                },
                {
                    tech: 'Redis',
                    version: '7.x',
                    purpose: 'In-memory cache & message broker',
                    why: 'Sub-millisecond response, Pub/Sub, session store, rate limiting',
                    config: 'Cluster mode with 6 nodes (3 masters, 3 replicas)',
                    alternatives: 'Memcached, Hazelcast',
                    learningCurve: 'Low-Medium'
                },
                {
                    tech: 'MongoDB',
                    version: '7.x',
                    purpose: 'Document database',
                    why: 'Flexible schema, horizontal scaling, aggregation framework, logs storage',
                    config: 'Replica set with sharding for high volume',
                    alternatives: 'CouchDB, DynamoDB',
                    learningCurve: 'Low-Medium'
                },
                {
                    tech: 'Elasticsearch',
                    version: '8.x',
                    purpose: 'Search & analytics engine',
                    why: 'Full-text search, real-time indexing, complex queries, typo tolerance',
                    config: '3-node cluster with index lifecycle management',
                    alternatives: 'Apache Solr, Algolia',
                    learningCurve: 'Medium-High'
                }
            ]
        },
        devops: {
            category: 'DevOps & Infrastructure',
            stacks: [
                {
                    tech: 'Docker',
                    version: '24.x',
                    purpose: 'Containerization',
                    why: 'Consistent environments, easy deployment, resource efficient',
                    usage: 'All microservices containerized',
                    alternatives: 'Podman',
                    learningCurve: 'Medium'
                },
                {
                    tech: 'Kubernetes',
                    version: '1.28',
                    purpose: 'Container orchestration',
                    why: 'Auto-scaling, self-healing, load balancing, rolling updates',
                    usage: 'EKS (AWS) with 3 node groups (spot + on-demand)',
                    alternatives: 'Docker Swarm, AWS ECS',
                    learningCurve: 'High'
                },
                {
                    tech: 'Terraform',
                    version: '1.6.x',
                    purpose: 'Infrastructure as Code',
                    why: 'Version control infra, reproducible environments, multi-cloud',
                    usage: 'All AWS resources provisioned via Terraform',
                    alternatives: 'CloudFormation, Pulumi',
                    learningCurve: 'Medium-High'
                },
                {
                    tech: 'GitHub Actions',
                    version: 'Latest',
                    purpose: 'CI/CD pipelines',
                    why: 'Native GitHub integration, parallel jobs, extensive marketplace',
                    usage: 'Automated testing, building, deployment',
                    alternatives: 'Jenkins, GitLab CI, CircleCI',
                    learningCurve: 'Low-Medium'
                },
                {
                    tech: 'AWS Cloud',
                    version: 'N/A',
                    purpose: 'Cloud infrastructure',
                    why: 'Market leader, extensive services, high reliability, Indian regions',
                    services: 'EC2, EKS, RDS, S3, CloudFront, Route53, ElastiCache, SES, SNS, CloudWatch',
                    alternatives: 'Google Cloud, Azure',
                    learningCurve: 'Medium-High'
                },
                {
                    tech: 'Nginx',
                    version: '1.25.x',
                    purpose: 'Reverse proxy & load balancer',
                    why: 'High performance, SSL termination, request routing',
                    usage: 'API gateway reverse proxy, static file serving',
                    alternatives: 'HAProxy, Traefik',
                    learningCurve: 'Medium'
                }
            ]
        },
        monitoring: {
            category: 'Monitoring & Observability',
            stacks: [
                {
                    tech: 'Prometheus',
                    version: '2.x',
                    purpose: 'Metrics collection & alerting',
                    why: 'Time-series database, powerful queries, active community',
                    usage: 'System metrics, application metrics, custom metrics',
                    alternatives: 'Datadog, New Relic',
                    learningCurve: 'Medium'
                },
                {
                    tech: 'Grafana',
                    version: '10.x',
                    purpose: 'Metrics visualization',
                    why: 'Beautiful dashboards, multiple data sources, alerting',
                    usage: 'Real-time monitoring dashboards, SLA tracking',
                    alternatives: 'Kibana for logs',
                    learningCurve: 'Low-Medium'
                },
                {
                    tech: 'ELK Stack',
                    version: 'Elasticsearch 8, Logstash 8, Kibana 8',
                    purpose: 'Centralized logging',
                    why: 'Aggregate logs, powerful search, log analysis, debugging',
                    usage: 'Application logs, access logs, error tracking',
                    alternatives: 'Splunk, Graylog',
                    learningCurve: 'Medium-High'
                },
                {
                    tech: 'Sentry',
                    version: '23.x',
                    purpose: 'Error tracking & performance',
                    why: 'Real-time error alerts, release tracking, performance monitoring',
                    usage: 'Frontend & backend error tracking',
                    alternatives: 'Rollbar, Bugsnag',
                    learningCurve: 'Low'
                }
            ]
        },
        integration: {
            category: 'Third-Party Integrations',
            stacks: [
                {
                    tech: 'Razorpay',
                    version: 'API v1',
                    purpose: 'Payment gateway',
                    why: 'India-focused, multiple payment modes, good UX, escrow support',
                    usage: 'Customer payments, vendor payouts, refunds',
                    alternatives: 'Paytm, Stripe',
                    integration: 'REST API + webhooks'
                },
                {
                    tech: 'Twilio',
                    version: 'API v2010',
                    purpose: 'SMS & voice',
                    why: 'Reliable delivery, global coverage, programmable',
                    usage: 'OTP, notifications, alerts',
                    alternatives: 'MSG91, AWS SNS',
                    integration: 'REST API'
                },
                {
                    tech: 'SendGrid',
                    version: 'API v3',
                    purpose: 'Transactional email',
                    why: 'High deliverability, templates, analytics',
                    usage: 'Booking confirmations, receipts, updates',
                    alternatives: 'Amazon SES, Mailgun',
                    integration: 'REST API + SMTP'
                },
                {
                    tech: 'Firebase Cloud Messaging',
                    version: 'HTTP v1',
                    purpose: 'Push notifications',
                    why: 'Cross-platform, free, reliable, rich notifications',
                    usage: 'Mobile push notifications',
                    alternatives: 'OneSignal, AWS SNS',
                    integration: 'Admin SDK'
                },
                {
                    tech: 'Google Maps API',
                    version: 'v3',
                    purpose: 'Location services',
                    why: 'Accurate geocoding, routing, places autocomplete',
                    usage: 'Vendor locations, event venues, distance calculation',
                    alternatives: 'Mapbox, HERE Maps',
                    integration: 'JavaScript API + REST'
                }
            ]
        }
    };

    const sprintPlan = {
        methodology: {
            name: 'Agile Scrum',
            sprintDuration: '2 weeks',
            team: '8-10 members',
            ceremonies: ['Daily Standup (15 min)', 'Sprint Planning (2 hrs)', 'Sprint Review (1 hr)', 'Retrospective (1 hr)']
        },
        sprints: [
            {
                sprint: 'Sprint 0',
                duration: 'Week 1-2',
                goal: 'Project Setup & Infrastructure',
                stories: [
                    'Setup GitHub repository with branch strategy',
                    'Configure AWS account & VPC architecture',
                    'Setup CI/CD pipelines (GitHub Actions)',
                    'Initialize Next.js & React Native projects',
                    'Setup PostgreSQL & Redis instances',
                    'Design database schema (ER diagrams)',
                    'Create UI/UX wireframes & design system',
                    'Setup development environments'
                ],
                deliverables: ['Infrastructure ready', 'Dev environment setup', 'CI/CD pipelines', 'Design mockups'],
                dependencies: 'AWS account, Domain, Design assets'
            },
            {
                sprint: 'Sprint 1-2',
                duration: 'Week 3-6',
                goal: 'Authentication & User Management',
                stories: [
                    'User registration with email/phone',
                    'OTP verification (Twilio integration)',
                    'JWT-based authentication',
                    'Role-based access control',
                    'Profile management (CRUD)',
                    'Password reset flow',
                    'Social login (Google, Facebook)',
                    'Session management with Redis'
                ],
                deliverables: ['Auth module complete', 'User dashboard', 'Role management', 'API documentation'],
                testCases: '25+ test cases'
            },
            {
                sprint: 'Sprint 3-4',
                duration: 'Week 7-10',
                goal: 'Vendor Management & Onboarding',
                stories: [
                    'Vendor registration & KYC',
                    'Document upload (Aadhaar, PAN, business license)',
                    'Vendor verification workflow',
                    'Service catalog management',
                    'Portfolio upload (images, videos)',
                    'Pricing configuration',
                    'Availability calendar',
                    'Rating & review system'
                ],
                deliverables: ['Vendor portal', 'Admin verification panel', 'Service catalog', 'Rating system'],
                testCases: '30+ test cases'
            },
            {
                sprint: 'Sprint 5-6',
                duration: 'Week 11-14',
                goal: 'Event Management & Booking',
                stories: [
                    'Event creation wizard (multi-step form)',
                    'Event types configuration',
                    'Vendor search with filters',
                    'AI-powered vendor recommendations',
                    'Booking cart & checkout',
                    'Event timeline & milestones',
                    'Multi-vendor coordination',
                    'Event dashboard for customers'
                ],
                deliverables: ['Event creation flow', 'Vendor search', 'Booking system', 'AI recommendations'],
                testCases: '35+ test cases'
            },
            {
                sprint: 'Sprint 7-8',
                duration: 'Week 15-18',
                goal: 'Reverse Bidding Engine',
                stories: [
                    'Bid request creation',
                    'Real-time bidding with Socket.io',
                    'Bid notification system',
                    'Bid comparison interface',
                    'Auto-bid expiry mechanism',
                    'Vendor bid history',
                    'Bid analytics dashboard',
                    'Winner selection & notification'
                ],
                deliverables: ['Live bidding system', 'Real-time updates', 'Bid analytics', 'Winner selection'],
                testCases: '30+ test cases',
                complexity: 'High'
            }
        ],
        postLaunch: [
            'Week 45-48: Support & bug fixes',
            'Week 49-52: Feature enhancements based on feedback',
            'Ongoing: Performance monitoring & optimization'
        ]
    };

    const securityCompliance = [
        {
            category: 'Authentication & Authorization',
            measures: [
                'JWT tokens with 15-minute expiry + refresh tokens',
                'Multi-factor authentication (MFA) for high-value transactions',
                'Role-based access control (RBAC) with fine-grained permissions',
                'OAuth 2.0 for third-party integrations',
                'Session management with Redis (auto-expiry)',
                'Brute force protection (rate limiting)',
                'Password hashing with bcrypt (12 rounds)'
            ]
        },
        {
            category: 'Data Security',
            measures: [
                'End-to-end encryption for sensitive data',
                'Database encryption at rest (AWS RDS encryption)',
                'TLS 1.3 for data in transit',
                'PCI DSS compliance for payment data',
                'Personal data encryption (Aadhaar, PAN)',
                'Regular database backups',
                'Data anonymization for analytics'
            ]
        },
        {
            category: 'Application Security',
            measures: [
                'Input validation & sanitization',
                'SQL injection prevention',
                'XSS protection (Content Security Policy)',
                'CSRF tokens for state-changing operations',
                'API rate limiting (100 req/min per user)',
                'CORS policy configuration',
                'Security headers (HSTS, X-Frame-Options)',
                'Dependency scanning (Snyk, Dependabot)'
            ]
        },
        {
            category: 'Compliance',
            standards: [
                'GDPR compliance (for EU users)',
                'Data Protection Act 2018 (India)',
                'PCI DSS Level 1',
                'ISO 27001 preparation',
                'SOC 2 Type II compliance path',
                'Regular security audits (quarterly)',
                'Penetration testing (bi-annual)'
            ]
        }
    ];

    const infrastructure = {
        environments: [
            {
                name: 'Development',
                purpose: 'Active development & testing',
                specs: 't3.medium EC2',
                database: 'db.t3.small RDS',
                deployment: 'Manual via GitHub Actions',
                cost: '$150/month'
            },
            {
                name: 'Staging',
                purpose: 'Pre-production testing & UAT',
                specs: 't3.large EC2',
                database: 'db.t3.medium RDS',
                deployment: 'Auto-deploy on merge',
                cost: '$300/month'
            },
            {
                name: 'Production',
                purpose: 'Live customer-facing environment',
                specs: 'EKS cluster (3x t3.xlarge nodes)',
                database: 'db.r5.xlarge RDS Multi-AZ',
                deployment: 'Blue-green with approval',
                cost: '$1,200/month'
            }
        ],
        scaling: [
            {
                component: 'Web Application',
                strategy: 'Horizontal Pod Autoscaler',
                trigger: 'CPU > 70% or Memory > 80%',
                min: '3 replicas',
                max: '20 replicas'
            },
            {
                component: 'API Services',
                strategy: 'Kubernetes HPA',
                trigger: 'Request rate or custom metrics',
                min: '2 replicas per service',
                max: '10 replicas per service'
            }
        ]
    };

    const testingStrategy = {
        levels: [
            {
                type: 'Unit Testing',
                tools: 'Jest + React Testing Library',
                coverage: 'Target: 80% code coverage',
                scope: 'Individual functions, components'
            },
            {
                type: 'Integration Testing',
                tools: 'Jest + Supertest',
                coverage: 'API endpoints, database interactions',
                scope: 'Service-to-service communication'
            },
            {
                type: 'End-to-End Testing',
                tools: 'Cypress',
                coverage: 'Critical user flows',
                scope: 'Full application workflows'
            }
        ]
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-orange-50 to-red-50">
            {/* Fixed Header */}
            <header className="bg-white/95 backdrop-blur-lg border-b border-pink-200 sticky top-0 z-50 shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Logo Row */}
                    <div className="flex justify-between items-center py-3 border-b border-gray-100">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                                <Zap className="text-white" size={24} />
                            </div>
                            <div>
                                <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
                                    Evenation
                                </h1>
                                <p className="text-xs text-gray-500">Technical Architecture Demo</p>
                            </div>
                        </div>

                        {/* Mobile Menu Button - NOW ALWAYS VISIBLE ON SMALLER SCREENS */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="xl:hidden p-2 rounded-lg hover:bg-pink-100 transition-colors border-2 border-pink-300 bg-white shadow-md"
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? <X size={24} className="text-pink-600" /> : <Menu size={24} className="text-pink-600" />}
                        </button>
                    </div>

                    {/* Desktop Navigation Tabs - ONLY SHOW ON VERY LARGE SCREENS */}
                    <nav className="hidden xl:block">
                        {/* First Row - 5 tabs */}
                        <div className="flex flex-wrap gap-2 py-3 border-b border-gray-100">
                            {tabs.slice(0, 5).map((tab) => {
                                const Icon = tab.icon;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`px-4 py-2.5 rounded-lg flex items-center space-x-2 transition-all text-sm font-medium whitespace-nowrap ${activeTab === tab.id
                                                ? 'bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-lg scale-105'
                                                : 'text-gray-700 bg-gray-50 hover:bg-pink-100 border border-gray-200'
                                            }`}
                                    >
                                        <Icon size={18} />
                                        <span>{tab.label}</span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Second Row - 4 tabs */}
                        <div className="flex flex-wrap gap-2 py-3">
                            {tabs.slice(5).map((tab) => {
                                const Icon = tab.icon;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`px-4 py-2.5 rounded-lg flex items-center space-x-2 transition-all text-sm font-medium whitespace-nowrap ${activeTab === tab.id
                                                ? 'bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-lg scale-105'
                                                : 'text-gray-700 bg-gray-50 hover:bg-pink-100 border border-gray-200'
                                            }`}
                                    >
                                        <Icon size={18} />
                                        <span>{tab.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </nav>

                    {/* Mobile Navigation Menu */}
                    {mobileMenuOpen && (
                        <div className="xl:hidden py-4 space-y-2 border-t border-gray-200 bg-white">
                            {tabs.map((tab) => {
                                const Icon = tab.icon;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => {
                                            setActiveTab(tab.id);
                                            setMobileMenuOpen(false);
                                        }}
                                        className={`w-full px-4 py-3 rounded-lg flex items-center space-x-3 transition-all text-left ${activeTab === tab.id
                                                ? 'bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-md'
                                                : 'text-gray-700 hover:bg-pink-50 border border-gray-200'
                                            }`}
                                    >
                                        <Icon size={20} />
                                        <span className="font-medium">{tab.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {activeTab === 'overview' && (
                    <div className="space-y-8">
                        <div className="text-center space-y-4 mb-12">
                            <h2 className="text-5xl font-bold bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
                                Understanding Evenation
                            </h2>
                            <p className="text-xl text-gray-600 italic">"For Every Event, Every Emotion"</p>
                        </div>

                        <div className="bg-gradient-to-br from-pink-500 to-orange-500 rounded-3xl p-8 shadow-2xl text-white">
                            <h3 className="text-3xl font-bold mb-4">The Vision</h3>
                            <p className="text-lg mb-4">
                                Evenation is a comprehensive event marketplace designed to revolutionize event planning in India.
                                The platform aims to simplify the entire event management process while ensuring trust, affordability,
                                and quality across all types of events.
                            </p>
                            <div className="grid md:grid-cols-3 gap-4 mt-6">
                                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                                    <h4 className="font-bold text-xl mb-2">Mission</h4>
                                    <p className="text-sm">Make event planning accessible, affordable, and worry-free</p>
                                </div>
                                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                                    <h4 className="font-bold text-xl mb-2">Vision</h4>
                                    <p className="text-sm">Leading event management platform in India known for trust & innovation</p>
                                </div>
                                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                                    <h4 className="font-bold text-xl mb-2">Industry</h4>
                                    <p className="text-sm">INR 5,000 crore market growing at 15% CAGR</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow-2xl">
                            <h3 className="text-3xl font-bold mb-6">The Problem They're Solving</h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="bg-red-50 rounded-2xl p-6 border-2 border-red-200">
                                    <h4 className="text-xl font-bold mb-3 text-red-600">Current Challenges</h4>
                                    <ul className="space-y-3">
                                        <li className="flex items-start">
                                            <X className="mr-2 text-red-500 flex-shrink-0 mt-1" size={20} />
                                            <span>Lack of trust in vendor quality and reliability</span>
                                        </li>
                                        <li className="flex items-start">
                                            <X className="mr-2 text-red-500 flex-shrink-0 mt-1" size={20} />
                                            <span>Difficulty finding affordable yet quality services</span>
                                        </li>
                                        <li className="flex items-start">
                                            <X className="mr-2 text-red-500 flex-shrink-0 mt-1" size={20} />
                                            <span>No financial protection against cancellations or poor performance</span>
                                        </li>
                                        <li className="flex items-start">
                                            <X className="mr-2 text-red-500 flex-shrink-0 mt-1" size={20} />
                                            <span>Competitors focus only on celebratory events, ignoring solemn occasions</span>
                                        </li>
                                        <li className="flex items-start">
                                            <X className="mr-2 text-red-500 flex-shrink-0 mt-1" size={20} />
                                            <span>Vendors struggle with finding consistent business opportunities</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="bg-green-50 rounded-2xl p-6 border-2 border-green-200">
                                    <h4 className="text-xl font-bold mb-3 text-green-600">Evenation's Solution</h4>
                                    <ul className="space-y-3">
                                        <li className="flex items-start">
                                            <CheckCircle className="mr-2 text-green-500 flex-shrink-0 mt-1" size={20} />
                                            <span>Verified vendors with ratings & reviews for transparency</span>
                                        </li>
                                        <li className="flex items-start">
                                            <CheckCircle className="mr-2 text-green-500 flex-shrink-0 mt-1" size={20} />
                                            <span>Reverse bidding system ensuring competitive pricing</span>
                                        </li>
                                        <li className="flex items-start">
                                            <CheckCircle className="mr-2 text-green-500 flex-shrink-0 mt-1" size={20} />
                                            <span>Bundled insurance protecting both customers and vendors</span>
                                        </li>
                                        <li className="flex items-start">
                                            <CheckCircle className="mr-2 text-green-500 flex-shrink-0 mt-1" size={20} />
                                            <span>Inclusive platform covering celebrations AND solemn events</span>
                                        </li>
                                        <li className="flex items-start">
                                            <CheckCircle className="mr-2 text-green-500 flex-shrink-0 mt-1" size={20} />
                                            <span>Increased visibility and business growth for vendors</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow-2xl">
                            <h3 className="text-3xl font-bold mb-6">Event Categories</h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 border-2 border-yellow-300">
                                    <h4 className="text-2xl font-bold mb-4 flex items-center">
                                        <span className="text-3xl mr-3">🎉</span>
                                        Celebratory Events
                                    </h4>
                                    <ul className="space-y-2 text-gray-700">
                                        <li className="flex items-center"><Calendar className="mr-2 text-orange-500" size={18} />Weddings</li>
                                        <li className="flex items-center"><Calendar className="mr-2 text-orange-500" size={18} />Birthdays</li>
                                        <li className="flex items-center"><Calendar className="mr-2 text-orange-500" size={18} />Anniversaries</li>
                                        <li className="flex items-center"><Calendar className="mr-2 text-orange-500" size={18} />Corporate Events</li>
                                        <li className="flex items-center"><Calendar className="mr-2 text-orange-500" size={18} />Product Launches</li>
                                        <li className="flex items-center"><Calendar className="mr-2 text-orange-500" size={18} />Team Building Events</li>
                                    </ul>
                                </div>
                                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-purple-300">
                                    <h4 className="text-2xl font-bold mb-4 flex items-center">
                                        <span className="text-3xl mr-3">🕊️</span>
                                        Solemn Events
                                    </h4>
                                    <ul className="space-y-2 text-gray-700">
                                        <li className="flex items-center"><Calendar className="mr-2 text-purple-500" size={18} />Funerals</li>
                                        <li className="flex items-center"><Calendar className="mr-2 text-purple-500" size={18} />Memorial Services</li>
                                        <li className="flex items-center"><Calendar className="mr-2 text-purple-500" size={18} />Prayer Meetings</li>
                                        <li className="flex items-center"><Calendar className="mr-2 text-purple-500" size={18} />Condolence Gatherings</li>
                                    </ul>
                                    <div className="mt-4 bg-purple-100 rounded-lg p-3 text-sm">
                                        <strong>Unique Edge:</strong> First platform to provide professional services for solemn occasions
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow-2xl">
                            <h3 className="text-3xl font-bold mb-6">Unique Features</h3>
                            <div className="grid md:grid-cols-3 gap-6">
                                <div className="text-center p-6 bg-gradient-to-br from-pink-50 to-red-50 rounded-2xl border-2 border-pink-300">
                                    <div className="w-16 h-16 bg-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <TrendingUp className="text-white" size={32} />
                                    </div>
                                    <h4 className="text-xl font-bold mb-2">Reverse Bidding</h4>
                                    <p className="text-gray-600 text-sm">Vendors compete for your event, ensuring competitive pricing and best value</p>
                                </div>
                                <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl border-2 border-blue-300">
                                    <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Shield className="text-white" size={32} />
                                    </div>
                                    <h4 className="text-xl font-bold mb-2">Bundled Insurance</h4>
                                    <p className="text-gray-600 text-sm">Universal protection covering cancellations, liability, and performance guarantees</p>
                                </div>
                                <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border-2 border-green-300">
                                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Lock className="text-white" size={32} />
                                    </div>
                                    <h4 className="text-xl font-bold mb-2">Escrow Payments</h4>
                                    <p className="text-gray-600 text-sm">Secure payment holding - funds released only after successful service delivery</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow-2xl">
                            <h3 className="text-3xl font-bold mb-6">Growth Projections</h3>
                            <div className="grid md:grid-cols-3 gap-6">
                                <div className="bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl p-6 text-white shadow-xl">
                                    <div className="text-sm opacity-90 mb-2">Year 1 (Hyderabad)</div>
                                    <div className="text-4xl font-bold mb-3">500</div>
                                    <div className="text-sm">events/month</div>
                                    <div className="mt-4 pt-4 border-t border-white/30">
                                        <div className="text-2xl font-bold">₹1.38 Cr</div>
                                        <div className="text-xs">Annual Revenue</div>
                                    </div>
                                </div>
                                <div className="bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl p-6 text-white shadow-xl">
                                    <div className="text-sm opacity-90 mb-2">Year 2 (Tier-1 Cities)</div>
                                    <div className="text-4xl font-bold mb-3">1,000</div>
                                    <div className="text-sm">events/month</div>
                                    <div className="mt-4 pt-4 border-t border-white/30">
                                        <div className="text-2xl font-bold">₹3.45 Cr</div>
                                        <div className="text-xs">Annual Revenue</div>
                                    </div>
                                </div>
                                <div className="bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl p-6 text-white shadow-xl">
                                    <div className="text-sm opacity-90 mb-2">Year 3 (Nationwide)</div>
                                    <div className="text-4xl font-bold mb-3">2,000</div>
                                    <div className="text-sm">events/month</div>
                                    <div className="mt-4 pt-4 border-t border-white/30">
                                        <div className="text-2xl font-bold">₹8.28 Cr</div>
                                        <div className="text-xs">Annual Revenue</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-8 shadow-2xl text-white">
                            <h3 className="text-3xl font-bold mb-4">Revenue Model</h3>
                            <div className="grid md:grid-cols-3 gap-4">
                                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-5">
                                    <DollarSign className="mb-3" size={32} />
                                    <h4 className="font-bold text-lg mb-2">Commission (Primary)</h4>
                                    <p className="text-sm">10-15% of total event billing from vendors</p>
                                </div>
                                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-5">
                                    <Shield className="mb-3" size={32} />
                                    <h4 className="font-bold text-lg mb-2">Insurance (Secondary)</h4>
                                    <p className="text-sm">15-20% retention from bundled insurance premiums</p>
                                </div>
                                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-5">
                                    <TrendingUp className="mb-3" size={32} />
                                    <h4 className="font-bold text-lg mb-2">Sponsored Listings</h4>
                                    <p className="text-sm">Optional premium visibility (Year 2 onwards)</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'proposal' && (
                    <div className="space-y-8">
                        <div className="text-center space-y-4 mb-12">
                            <h2 className="text-5xl font-bold bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
                                Our Proposal
                            </h2>
                            <p className="text-xl text-gray-600">Complete Technical Solution for Evenation</p>
                        </div>

                        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-8 shadow-2xl text-white">
                            <h3 className="text-3xl font-bold mb-6">What We'll Deliver</h3>
                            <p className="text-lg mb-6">
                                We propose a comprehensive, scalable, and secure event marketplace platform that brings Evenation's vision to life.
                                Our solution leverages modern technologies and industry best practices to deliver a world-class user experience.
                            </p>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-5">
                                    <CheckCircle className="mb-3" size={28} />
                                    <h4 className="font-bold text-lg mb-2">Fully Functional Platform</h4>
                                    <p className="text-sm">Web application, iOS & Android apps with all core features</p>
                                </div>
                                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-5">
                                    <CheckCircle className="mb-3" size={28} />
                                    <h4 className="font-bold text-lg mb-2">Scalable Architecture</h4>
                                    <p className="text-sm">Microservices-based system ready to handle 2000+ events/month</p>
                                </div>
                                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-5">
                                    <CheckCircle className="mb-3" size={28} />
                                    <h4 className="font-bold text-lg mb-2">AI-Powered Matching</h4>
                                    <p className="text-sm">Smart vendor recommendations and dynamic pricing</p>
                                </div>
                                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-5">
                                    <CheckCircle className="mb-3" size={28} />
                                    <h4 className="font-bold text-lg mb-2">Enterprise Security</h4>
                                    <p className="text-sm">PCI DSS compliant, encrypted data, secure payments</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow-2xl">
                            <h3 className="text-3xl font-bold mb-6">Platform Components</h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-5 border-2 border-blue-200">
                                        <div className="flex items-center mb-3">
                                            <Globe className="mr-3 text-blue-600" size={28} />
                                            <h4 className="text-xl font-bold">Web Application</h4>
                                        </div>
                                        <ul className="space-y-2 text-sm text-gray-700">
                                            <li>• Responsive design for all devices</li>
                                            <li>• SEO-optimized for event discovery</li>
                                            <li>• Real-time bidding interface</li>
                                            <li>• Admin dashboard with analytics</li>
                                        </ul>
                                    </div>
                                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-5 border-2 border-purple-200">
                                        <div className="flex items-center mb-3">
                                            <Smartphone className="mr-3 text-purple-600" size={28} />
                                            <h4 className="text-xl font-bold">Mobile Apps</h4>
                                        </div>
                                        <ul className="space-y-2 text-sm text-gray-700">
                                            <li>• Native iOS and Android apps</li>
                                            <li>• Push notifications for bids & updates</li>
                                            <li>• Offline mode for basic browsing</li>
                                            <li>• Biometric authentication</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-200">
                                        <div className="flex items-center mb-3">
                                            <Server className="mr-3 text-green-600" size={28} />
                                            <h4 className="text-xl font-bold">Backend Services</h4>
                                        </div>
                                        <ul className="space-y-2 text-sm text-gray-700">
                                            <li>• 9 specialized microservices</li>
                                            <li>• RESTful & GraphQL APIs</li>
                                            <li>• Real-time bidding engine</li>
                                            <li>• Payment processing & escrow</li>
                                        </ul>
                                    </div>
                                    <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-5 border-2 border-orange-200">
                                        <div className="flex items-center mb-3">
                                            <Database className="mr-3 text-orange-600" size={28} />
                                            <h4 className="text-xl font-bold">Data Infrastructure</h4>
                                        </div>
                                        <ul className="space-y-2 text-sm text-gray-700">
                                            <li>• PostgreSQL for transactional data</li>
                                            <li>• Redis for caching & real-time</li>
                                            <li>• MongoDB for logs & analytics</li>
                                            <li>• Elasticsearch for search</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow-2xl">
                            <h3 className="text-3xl font-bold mb-6">Key Features We'll Build</h3>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {[
                                    { icon: Users, title: 'Multi-Role System', desc: 'Customer, Vendor, Admin, Operations, Claims, Finance roles' },
                                    { icon: TrendingUp, title: 'Live Bidding', desc: 'Real-time reverse bidding with WebSocket connections' },
                                    { icon: Shield, title: 'Insurance Integration', desc: 'Bundled policy management & claims processing' },
                                    { icon: Lock, title: 'Escrow System', desc: 'Secure payment holding & automated release' },
                                    { icon: Zap, title: 'AI Matching', desc: 'Smart vendor recommendations based on preferences' },
                                    { icon: Bell, title: 'Notifications', desc: 'Email, SMS, and push notifications' },
                                    { icon: BarChart, title: 'Analytics', desc: 'Real-time dashboards and business insights' },
                                    { icon: Activity, title: 'Event Monitoring', desc: 'Live tracking and issue resolution' },
                                    { icon: CreditCard, title: 'Payment Gateway', desc: 'Razorpay integration with multiple payment modes' }
                                ].map((feature, idx) => {
                                    const Icon = feature.icon;
                                    return (
                                        <div key={idx} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200 hover:shadow-lg transition-shadow">
                                            <Icon className="mb-3 text-pink-600" size={32} />
                                            <h4 className="font-bold mb-2">{feature.title}</h4>
                                            <p className="text-sm text-gray-600">{feature.desc}</p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow-2xl">
                            <h3 className="text-3xl font-bold mb-6">Development Timeline</h3>
                            <div className="space-y-4">
                                {[
                                    { phase: 'Phase 1', weeks: '1-10', title: 'Foundation & Core', deliverables: 'Infrastructure, Authentication, User Management, Vendor Onboarding' },
                                    { phase: 'Phase 2', weeks: '11-20', title: 'Event & Booking', deliverables: 'Event Creation, Vendor Search, Booking System, AI Recommendations' },
                                    { phase: 'Phase 3', weeks: '21-30', title: 'Advanced Features', deliverables: 'Reverse Bidding, Insurance Integration, Escrow Payments' },
                                    { phase: 'Phase 4', weeks: '31-40', title: 'Integration & Polish', deliverables: 'Payment Gateway, Notifications, Analytics, Mobile Apps' },
                                    { phase: 'Phase 5', weeks: '41-44', title: 'Testing & Launch', deliverables: 'QA Testing, Performance Optimization, Production Deployment' }
                                ].map((phase, idx) => (
                                    <div key={idx} className="bg-gradient-to-r from-pink-50 to-orange-50 rounded-xl p-5 border-2 border-pink-200">
                                        <div className="flex items-center justify-between mb-3">
                                            <div className="flex items-center">
                                                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold mr-4">
                                                    {idx + 1}
                                                </div>
                                                <div>
                                                    <h4 className="text-xl font-bold">{phase.title}</h4>
                                                    <p className="text-sm text-gray-600">Week {phase.weeks}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-700 ml-16"><strong>Deliverables:</strong> {phase.deliverables}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-8 shadow-2xl text-white">
                            <h3 className="text-3xl font-bold mb-4">Post-Launch Support</h3>
                            <div className="grid md:grid-cols-3 gap-4">
                                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-5">
                                    <Clock className="mb-3" size={28} />
                                    <h4 className="font-bold text-lg mb-2">4 Weeks Bug Fixes</h4>
                                    <p className="text-sm">Immediate resolution of critical issues</p>
                                </div>
                                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-5">
                                    <Activity className="mb-3" size={28} />
                                    <h4 className="font-bold text-lg mb-2">Performance Monitoring</h4>
                                    <p className="text-sm">24/7 system monitoring and alerts</p>
                                </div>
                                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-5">
                                    <Settings className="mb-3" size={28} />
                                    <h4 className="font-bold text-lg mb-2">Feature Enhancements</h4>
                                    <p className="text-sm">Continuous improvements based on feedback</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow-2xl">
                            <h3 className="text-3xl font-bold mb-6">Technology Advantages</h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <h4 className="text-xl font-bold mb-4 text-pink-600">Modern Tech Stack</h4>
                                    <ul className="space-y-3">
                                        <li className="flex items-start">
                                            <CheckCircle className="mr-2 text-green-500 flex-shrink-0 mt-1" size={20} />
                                            <span><strong>Next.js 14:</strong> Best-in-class SEO and performance</span>
                                        </li>
                                        <li className="flex items-start">
                                            <CheckCircle className="mr-2 text-green-500 flex-shrink-0 mt-1" size={20} />
                                            <span><strong>React Native:</strong> Single codebase for iOS & Android</span>
                                        </li>
                                        <li className="flex items-start">
                                            <CheckCircle className="mr-2 text-green-500 flex-shrink-0 mt-1" size={20} />
                                            <span><strong>Node.js Microservices:</strong> Scalable and maintainable</span>
                                        </li>
                                        <li className="flex items-start">
                                            <CheckCircle className="mr-2 text-green-500 flex-shrink-0 mt-1" size={20} />
                                            <span><strong>PostgreSQL & Redis:</strong> Robust data management</span>
                                        </li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold mb-4 text-pink-600">DevOps Excellence</h4>
                                    <ul className="space-y-3">
                                        <li className="flex items-start">
                                            <CheckCircle className="mr-2 text-green-500 flex-shrink-0 mt-1" size={20} />
                                            <span><strong>Kubernetes:</strong> Auto-scaling and self-healing</span>
                                        </li>
                                        <li className="flex items-start">
                                            <CheckCircle className="mr-2 text-green-500 flex-shrink-0 mt-1" size={20} />
                                            <span><strong>CI/CD Pipelines:</strong> Automated testing and deployment</span>
                                        </li>
                                        <li className="flex items-start">
                                            <CheckCircle className="mr-2 text-green-500 flex-shrink-0 mt-1" size={20} />
                                            <span><strong>AWS Cloud:</strong> Enterprise-grade infrastructure</span>
                                        </li>
                                        <li className="flex items-start">
                                            <CheckCircle className="mr-2 text-green-500 flex-shrink-0 mt-1" size={20} />
                                            <span><strong>Monitoring:</strong> Prometheus, Grafana, ELK stack</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-pink-500 to-purple-600 rounded-3xl p-8 shadow-2xl text-white text-center">
                            <h3 className="text-3xl font-bold mb-4">Our Commitment</h3>
                            <p className="text-lg max-w-3xl mx-auto">
                                We commit to delivering a production-ready, scalable, and secure platform that not only meets but exceeds
                                Evenation's business requirements. Our agile approach ensures transparency, regular updates, and flexibility
                                to accommodate changing needs throughout the development lifecycle.
                            </p>
                            <div className="mt-6 flex justify-center space-x-4">
                                <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3">
                                    <div className="text-3xl font-bold">44</div>
                                    <div className="text-sm">Weeks to Launch</div>
                                </div>
                                <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3">
                                    <div className="text-3xl font-bold">80%+</div>
                                    <div className="text-sm">Code Coverage</div>
                                </div>
                                <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3">
                                    <div className="text-3xl font-bold">24/7</div>
                                    <div className="text-sm">Support</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'understanding' && (
                    <div className="space-y-8">
                        <div className="text-center space-y-4 mb-12">
                            <h2 className="text-5xl font-bold bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
                                Requirements Analysis
                            </h2>
                            <p className="text-xl text-gray-600">Complete technical requirements breakdown</p>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow-2xl">
                            <h3 className="text-3xl font-bold mb-6">Core Features</h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                {businessRequirements.core.map((req, idx) => (
                                    <div key={idx} className="bg-gradient-to-br from-pink-50 to-orange-50 rounded-2xl p-6 border-2 border-pink-200">
                                        <h4 className="text-xl font-bold mb-2">{req.title}</h4>
                                        <p className="text-gray-700 mb-3">{req.desc}</p>
                                        <div className="bg-white rounded-lg p-3 text-sm">
                                            <span className="font-semibold">Tech:</span> {req.tech}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow-2xl">
                            <h3 className="text-3xl font-bold mb-6">User Roles</h3>
                            <div className="grid md:grid-cols-3 gap-4">
                                {businessRequirements.userRoles.map((role, idx) => (
                                    <div key={idx} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-200">
                                        <h4 className="text-lg font-bold mb-2">{role.role}</h4>
                                        <p className="text-sm text-gray-600">{role.access}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'architecture' && (
                    <div className="space-y-8">
                        <div className="text-center space-y-4 mb-12">
                            <h2 className="text-5xl font-bold bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
                                System Architecture
                            </h2>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow-2xl">
                            <h3 className="text-3xl font-bold mb-8">Frontend Architecture</h3>
                            <div className="space-y-4">
                                {systemArchitecture.frontend.layers.map((layer, idx) => (
                                    <div key={idx} className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-5 border border-blue-200">
                                        <h4 className="text-xl font-bold mb-2">{layer.name}</h4>
                                        <p className="text-gray-700 mb-3">{layer.tech}</p>
                                        <div className="grid md:grid-cols-2 gap-3">
                                            {layer.features.map((feature, fIdx) => (
                                                <div key={fIdx} className="flex items-center text-sm">
                                                    <CheckCircle size={16} className="mr-2 text-blue-600" />
                                                    {feature}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow-2xl">
                            <h3 className="text-3xl font-bold mb-6">Microservices</h3>
                            <div className="grid md:grid-cols-3 gap-4">
                                {systemArchitecture.backend.layers[1].services.map((service, idx) => (
                                    <div key={idx} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-200">
                                        <h4 className="font-bold mb-2">{service.name}</h4>
                                        <p className="text-sm text-gray-600 mb-2">{service.responsibility}</p>
                                        <div className="text-xs bg-white rounded px-2 py-1 inline-block">{service.tech}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'techstack' && (
                    <div className="space-y-8">
                        <div className="text-center space-y-4 mb-12">
                            <h2 className="text-5xl font-bold bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
                                Technology Stack
                            </h2>
                        </div>

                        {Object.entries(techStackDetailed).map(([category, data], catIdx) => (
                            <div key={catIdx} className="bg-white rounded-3xl p-8 shadow-2xl">
                                <h3 className="text-3xl font-bold mb-6">{data.category}</h3>
                                <div className="space-y-4">
                                    {data.stacks.map((stack, idx) => (
                                        <div key={idx} className="bg-gradient-to-r from-pink-50 to-orange-50 rounded-2xl p-6 border-2 border-pink-200">
                                            <div className="grid md:grid-cols-2 gap-6">
                                                <div>
                                                    <h4 className="text-2xl font-bold mb-2">{stack.tech}</h4>
                                                    <p className="text-gray-700 mb-2">{stack.purpose}</p>
                                                    <p className="text-sm text-gray-600">{stack.why}</p>
                                                </div>
                                                <div className="space-y-2">
                                                    <div className="bg-white rounded-lg p-3 text-sm">
                                                        <span className="font-semibold">Version:</span> {stack.version}
                                                    </div>
                                                    <div className="bg-white rounded-lg p-3 text-sm">
                                                        <span className="font-semibold">Alternative:</span> {stack.alternatives}
                                                    </div>
                                                    <div className="bg-white rounded-lg p-3 text-sm">
                                                        <span className="font-semibold">Learning:</span> {stack.learningCurve}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'workflow' && (
                    <div className="space-y-8">
                        <div className="text-center space-y-4 mb-12">
                            <h2 className="text-5xl font-bold bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
                                Technical Workflows
                            </h2>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow-2xl">
                            <h3 className="text-3xl font-bold mb-6">Customer Journey</h3>
                            <div className="space-y-4">
                                {['Event Creation', 'Vendor Discovery', 'Bidding Request', 'Payment Processing', 'Event Monitoring'].map((step, idx) => (
                                    <div key={idx} className="bg-gradient-to-r from-pink-50 to-orange-50 rounded-xl p-5 border border-pink-200">
                                        <h4 className="text-lg font-bold mb-2">{idx + 1}. {step}</h4>
                                        <p className="text-sm text-gray-700">Technical implementation details for {step.toLowerCase()}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'sprints' && (
                    <div className="space-y-8">
                        <div className="text-center space-y-4 mb-12">
                            <h2 className="text-5xl font-bold bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
                                Sprint Planning
                            </h2>
                            <p className="text-xl text-gray-600">Agile development roadmap</p>
                        </div>

                        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl p-8 shadow-2xl text-white">
                            <h3 className="text-3xl font-bold mb-6">{sprintPlan.methodology.name}</h3>
                            <div className="grid md:grid-cols-4 gap-4">
                                <div>
                                    <div className="text-sm opacity-90">Sprint Duration</div>
                                    <div className="text-2xl font-bold">{sprintPlan.methodology.sprintDuration}</div>
                                </div>
                                <div>
                                    <div className="text-sm opacity-90">Team Size</div>
                                    <div className="text-2xl font-bold">{sprintPlan.methodology.team}</div>
                                </div>
                            </div>
                        </div>

                        {sprintPlan.sprints.map((sprint, idx) => (
                            <div key={idx} className="bg-white rounded-3xl p-6 shadow-xl border-2 border-pink-200">
                                <div className="flex items-center space-x-4 mb-4">
                                    <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-orange-400 rounded-2xl flex items-center justify-center text-white font-bold text-xl">
                                        {sprint.sprint}
                                    </div>
                                    <div>
                                        <h4 className="text-2xl font-bold">{sprint.goal}</h4>
                                        <p className="text-gray-600">{sprint.duration}</p>
                                    </div>
                                </div>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <h5 className="font-bold mb-2">User Stories</h5>
                                        <ul className="space-y-2">
                                            {sprint.stories.map((story, sIdx) => (
                                                <li key={sIdx} className="flex items-start text-sm">
                                                    <CheckCircle className="mr-2 text-pink-600 flex-shrink-0 mt-0.5" size={16} />
                                                    {story}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h5 className="font-bold mb-2">Deliverables</h5>
                                        <ul className="space-y-2">
                                            {sprint.deliverables.map((deliverable, dIdx) => (
                                                <li key={dIdx} className="flex items-center text-sm">
                                                    <Package size={14} className="mr-2 text-pink-600" />
                                                    {deliverable}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'infrastructure' && (
                    <div className="space-y-8">
                        <div className="text-center space-y-4 mb-12">
                            <h2 className="text-5xl font-bold bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
                                Infrastructure & DevOps
                            </h2>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow-2xl">
                            <h3 className="text-3xl font-bold mb-6">Environments</h3>
                            <div className="grid md:grid-cols-3 gap-6">
                                {infrastructure.environments.map((env, idx) => (
                                    <div key={idx} className="bg-gradient-to-br from-blue-400 to-cyan-400 rounded-2xl p-6 text-white shadow-xl">
                                        <h4 className="text-2xl font-bold mb-3">{env.name}</h4>
                                        <div className="space-y-2 text-sm">
                                            <div><span className="font-semibold">Purpose:</span> {env.purpose}</div>
                                            <div><span className="font-semibold">Specs:</span> {env.specs}</div>
                                            <div><span className="font-semibold">Database:</span> {env.database}</div>
                                            <div className="pt-2 text-lg font-bold">{env.cost}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl p-8 shadow-2xl">
                            <h3 className="text-3xl font-bold mb-6">Auto-Scaling</h3>
                            <div className="space-y-4">
                                {infrastructure.scaling.map((scale, idx) => (
                                    <div key={idx} className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5 border border-green-200">
                                        <h4 className="text-xl font-bold mb-2">{scale.component}</h4>
                                        <div className="grid md:grid-cols-2 gap-4 text-sm">
                                            <div><span className="font-semibold">Strategy:</span> {scale.strategy}</div>
                                            <div><span className="font-semibold">Min:</span> {scale.min}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'security' && (
                    <div className="space-y-8">
                        <div className="text-center space-y-4 mb-12">
                            <h2 className="text-5xl font-bold bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
                                Security & Compliance
                            </h2>
                        </div>

                        {securityCompliance.map((category, catIdx) => (
                            <div key={catIdx} className="bg-white rounded-3xl p-8 shadow-2xl">
                                <h3 className="text-3xl font-bold mb-6">{category.category}</h3>
                                <div className="grid md:grid-cols-2 gap-4">
                                    {category.measures && category.measures.map((measure, idx) => (
                                        <div key={idx} className="bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-4 border border-red-200 flex items-start">
                                            <Lock className="mr-3 text-red-600 flex-shrink-0 mt-1" size={20} />
                                            <span className="text-gray-800">{measure}</span>
                                        </div>
                                    ))}
                                    {category.standards && category.standards.map((standard, idx) => (
                                        <div key={idx} className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200 text-center">
                                            <CheckCircle className="mx-auto mb-2 text-green-600" size={24} />
                                            <span className="text-gray-800 font-medium">{standard}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>

            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};

export default EvenationDemo;