import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import { createClient } from 'redis';
import configKeys from './config';
import Admin from './frameworks/database/mongodb/models/admin';
import Category from './frameworks/database/mongodb/models/category';
import Instructor from './frameworks/database/mongodb/models/instructor';
import Students from './frameworks/database/mongodb/models/student';
import Course from './frameworks/database/mongodb/models/course';
import Lessons from './frameworks/database/mongodb/models/lessons';
import Quiz from './frameworks/database/mongodb/models/quiz';
import Discussions from './frameworks/database/mongodb/models/discussions';
import Payment from './frameworks/database/mongodb/models/payment';
import Contact from './frameworks/database/mongodb/models/contact';
import RefreshToken from './frameworks/database/mongodb/models/token';

const SAMPLE_PDF_URL =
  'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';

const daysAgo = (days: number) => new Date(Date.now() - days * 24 * 60 * 60 * 1000);

async function seed() {
  const mongoUrl = configKeys.DB_CLUSTER_URL || configKeys.MONGO_DB_URL;
  if (!mongoUrl) {
    throw new Error('Missing DB_CLUSTER_URL or DATABASE in server/.env');
  }

  console.log(`Connecting to MongoDB (${configKeys.DB_NAME || 'TutorTrek'})...`);
  mongoose.set('strictQuery', true);
  await mongoose.connect(mongoUrl, { dbName: configKeys.DB_NAME || 'TutorTrek' });

  console.log('Clearing existing collections...');
  await Promise.all([
    Admin.deleteMany({}),
    Category.deleteMany({}),
    Instructor.deleteMany({}),
    Students.deleteMany({}),
    Course.deleteMany({}),
    Lessons.deleteMany({}),
    Quiz.deleteMany({}),
    Discussions.deleteMany({}),
    Payment.deleteMany({}),
    Contact.deleteMany({}),
    RefreshToken.deleteMany({}),
  ]);

  const studentPasswordHash = await bcrypt.hash('Password@123', 10);
  const instructorPasswordHash = await bcrypt.hash('Password@123', 10);
  const adminPasswordHash = await bcrypt.hash('Admin@123', 10);

  // 1. Admin
  await Admin.create({
    email: 'admin@tutortrek.com',
    password: adminPasswordHash,
  });

  // 2. Categories
  const categoryDocs = await Category.insertMany([
    {
      name: 'Web Development',
      description:
        'Master modern frontend, backend, and full-stack web engineering with TypeScript, React, and Node.js.',
      createdAt: daysAgo(120),
    },
    {
      name: 'Data Science & AI',
      description:
        'Build machine learning models, deep learning pipelines, and practical generative AI applications in Python.',
      createdAt: daysAgo(115),
    },
    {
      name: 'Mobile Development',
      description:
        'Design and ship cross-platform iOS and Android apps with React Native and Flutter.',
      createdAt: daysAgo(110),
    },
    {
      name: 'Cloud & DevOps',
      description:
        'Architect resilient cloud infrastructure with Docker, Kubernetes, CI/CD pipelines, and AWS.',
      createdAt: daysAgo(105),
    },
    {
      name: 'UI/UX Design',
      description:
        'Craft intuitive interfaces, design systems, and interactive prototypes using Figma.',
      createdAt: daysAgo(100),
    },
    {
      name: 'Cybersecurity',
      description:
        'Learn offensive security fundamentals, secure coding practices, and cloud threat defense.',
      createdAt: daysAgo(95),
    },
  ]);

  // 3. Instructors (4 verified, 1 pending verification for Admin Requests tab)
  const instructors = await Instructor.insertMany([
    {
      firstName: 'Elena',
      lastName: 'Rostova',
      email: 'elena.rostova@tutortrek.com',
      mobile: '9876543210',
      qualification: 'M.S. in Computer Science, Stanford University',
      subjects: ['Web Development', 'Cloud & DevOps'],
      experience: '10 years as Staff Software Engineer at Stripe & Vercel',
      skills: 'TypeScript, React, Node.js, Distributed Systems, PostgreSQL',
      about:
        'Passionate about teaching clean architecture and production-ready web engineering through hands-on projects.',
      password: instructorPasswordHash,
      isVerified: true,
      dateJoined: daysAgo(110),
      profilePic: {
        name: 'elena-rostova.jpg',
        key: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
        url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      },
      profileUrl:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      certificates: [
        {
          name: 'AWS Solutions Architect Professional',
          url: SAMPLE_PDF_URL,
          key: SAMPLE_PDF_URL,
        },
      ],
    },
    {
      firstName: 'Marcus',
      lastName: 'Vance',
      email: 'marcus.vance@tutortrek.com',
      mobile: '9876543211',
      qualification: 'Ph.D. in Machine Learning, Carnegie Mellon University',
      subjects: ['Data Science & AI'],
      experience: '8 years leading Applied ML teams in healthcare and fintech',
      skills: 'Python, PyTorch, Scikit-Learn, LLMs, MLOps',
      about:
        'I break down complex mathematical concepts into clear, visual intuitions and runnable Python notebooks.',
      password: instructorPasswordHash,
      isVerified: true,
      dateJoined: daysAgo(100),
      profilePic: {
        name: 'marcus-vance.jpg',
        key: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
        url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
      },
      profileUrl:
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
      certificates: [
        {
          name: 'Deep Learning Specialization Certificate',
          url: SAMPLE_PDF_URL,
          key: SAMPLE_PDF_URL,
        },
      ],
    },
    {
      firstName: 'Priya',
      lastName: 'Nair',
      email: 'priya.nair@tutortrek.com',
      mobile: '9876543212',
      qualification: 'B.Des in Interaction Design, NID',
      subjects: ['UI/UX Design', 'Mobile Development'],
      experience: '7 years as Principal Product Designer for SaaS and mobile apps',
      skills: 'Figma, Design Systems, User Research, Prototyping, Accessibility',
      about:
        'Helping developers and aspiring designers craft accessible, delightful user interfaces that scale.',
      password: instructorPasswordHash,
      isVerified: true,
      dateJoined: daysAgo(90),
      profilePic: {
        name: 'priya-nair.jpg',
        key: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
        url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
      },
      profileUrl:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
      certificates: [
        {
          name: 'Nielsen Norman Group UX Certification',
          url: SAMPLE_PDF_URL,
          key: SAMPLE_PDF_URL,
        },
      ],
    },
    {
      firstName: 'David',
      lastName: 'Kim',
      email: 'david.kim@tutortrek.com',
      mobile: '9876543213',
      qualification: 'B.S. in Electrical Engineering & CS, UC Berkeley',
      subjects: ['Cloud & DevOps', 'Cybersecurity'],
      experience: '9 years as Principal SRE and Cloud Security Architect',
      skills: 'Kubernetes, Docker, Terraform, AWS, Linux, Zero Trust Security',
      about:
        'Focused on practical infrastructure automation, observability, and securing modern cloud workloads.',
      password: instructorPasswordHash,
      isVerified: true,
      dateJoined: daysAgo(85),
      profilePic: {
        name: 'david-kim.jpg',
        key: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      },
      profileUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      certificates: [
        {
          name: 'Certified Kubernetes Administrator (CKA)',
          url: SAMPLE_PDF_URL,
          key: SAMPLE_PDF_URL,
        },
      ],
    },
    {
      firstName: 'Sofia',
      lastName: 'Alvarez',
      email: 'sofia.alvarez@tutortrek.com',
      mobile: '9876543214',
      qualification: 'M.S. in Information Security, Georgia Tech',
      subjects: ['Cybersecurity'],
      experience: '6 years as Lead Penetration Tester & Red Team Engineer',
      skills: 'OWASP Top 10, Burp Suite, Network Security, Threat Modeling',
      about:
        'Dedicated to training developers and security analysts to think like attackers and build resilient defenses.',
      password: instructorPasswordHash,
      isVerified: false, // Pending admin approval
      dateJoined: daysAgo(3),
      profilePic: {
        name: 'sofia-alvarez.jpg',
        key: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
        url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
      },
      profileUrl:
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
      certificates: [
        {
          name: 'Offensive Security Certified Professional (OSCP)',
          url: SAMPLE_PDF_URL,
          key: SAMPLE_PDF_URL,
        },
      ],
    },
  ]);

  const [elena, marcus, priya, david] = instructors;

  // 4. Students (including student@tutortrek.com as primary local test student)
  const students = await Students.insertMany([
    {
      firstName: 'Alex',
      lastName: 'Morgan',
      email: 'student@tutortrek.com',
      mobile: '1234567890',
      password: studentPasswordHash,
      interests: ['Web Development', 'Data Science & AI', 'Cloud & DevOps'],
      dateJoined: daysAgo(60),
      profilePic: {
        name: 'alex-morgan.jpg',
        key: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
        url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
      },
    },
    {
      firstName: 'Maya',
      lastName: 'Patel',
      email: 'maya.patel@tutortrek.com',
      mobile: '9123456780',
      password: studentPasswordHash,
      interests: ['UI/UX Design', 'Web Development'],
      dateJoined: daysAgo(52),
      profilePic: {
        name: 'maya-patel.jpg',
        key: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
        url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
      },
    },
    {
      firstName: 'Liam',
      lastName: 'Chen',
      email: 'liam.chen@tutortrek.com',
      mobile: '9123456781',
      password: studentPasswordHash,
      interests: ['Data Science & AI', 'Cybersecurity'],
      dateJoined: daysAgo(45),
      profilePic: {
        name: 'liam-chen.jpg',
        key: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
        url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      },
    },
    {
      firstName: 'Chloe',
      lastName: 'Bennett',
      email: 'chloe.bennett@tutortrek.com',
      mobile: '9123456782',
      password: studentPasswordHash,
      interests: ['Mobile Development', 'UI/UX Design'],
      dateJoined: daysAgo(34),
      profilePic: {
        name: 'chloe-bennett.jpg',
        key: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80',
        url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80',
      },
    },
    {
      firstName: 'Noah',
      lastName: 'Okafor',
      email: 'noah.okafor@tutortrek.com',
      mobile: '9123456783',
      password: studentPasswordHash,
      interests: ['Cloud & DevOps', 'Web Development'],
      dateJoined: daysAgo(21),
      profilePic: {
        name: 'noah-okafor.jpg',
        key: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
        url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
      },
    },
    {
      firstName: 'Hannah',
      lastName: 'Brooks',
      email: 'hannah.brooks@tutortrek.com',
      mobile: '9123456784',
      password: studentPasswordHash,
      interests: ['Cybersecurity', 'Cloud & DevOps'],
      dateJoined: daysAgo(12),
      profilePic: {
        name: 'hannah-brooks.jpg',
        key: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
        url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      },
    },
    {
      firstName: 'Omar',
      lastName: 'Farooq',
      email: 'omar.farooq@tutortrek.com',
      mobile: '9123456785',
      password: studentPasswordHash,
      interests: ['Web Development'],
      isBlocked: true,
      blockedReason: 'Spamming promotional links in course discussion threads.',
      dateJoined: daysAgo(40),
      profilePic: {
        name: 'omar-farooq.jpg',
        key: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
        url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
      },
    },
  ]);

  const [alex, maya, liam, chloe, noah, hannah] = students;

  // 5. Courses
  const courseSeedData = [
    {
      title: 'Full-Stack TypeScript with React, Node.js & Clean Architecture',
      instructorId: elena._id,
      duration: 28,
      category: 'Web Development',
      level: 'Intermediate',
      tags: ['TypeScript', 'React', 'Node.js', 'MongoDB', 'Clean Architecture'],
      price: 1499,
      isPaid: true,
      about:
        'Build scalable, testable production web apps from scratch using TypeScript across frontend and backend.',
      description:
        'Go beyond toy tutorials and architect a full-stack TypeScript platform with React, Redux Toolkit, Express, MongoDB, Redis caching, JWT authentication, and Docker deployment. Every module walks through real architectural tradeoffs.',
      syllabus: [
        'Clean Architecture & Project Scaffolding in TypeScript',
        'REST API Design, Validation & Error Handling',
        'Authentication with JWT Access & Refresh Tokens',
        'React State Management with Redux Toolkit & Axios Interceptors',
        'Redis Caching, Rate Limiting & Production Docker Builds',
      ],
      requirements: [
        'Basic JavaScript & HTML/CSS familiarity',
        'Node.js 18+ installed locally',
      ],
      thumbnail: {
        name: 'fullstack-ts.jpg',
        key: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
        url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
      },
      thumbnailUrl:
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
      guidelines: {
        name: 'course-guidelines.pdf',
        key: SAMPLE_PDF_URL,
        url: SAMPLE_PDF_URL,
      },
      guidelinesUrl: SAMPLE_PDF_URL,
      introduction: {
        name: 'intro.mp4',
        key: 'sample-video-1',
      },
      coursesEnrolled: [alex._id, maya._id, noah._id, chloe._id],
      rating: 4.9,
      isVerified: true,
      completionStatus: 100,
      createdAt: daysAgo(90),
    },
    {
      title: 'Practical Machine Learning & Generative AI with Python',
      instructorId: marcus._id,
      duration: 34,
      category: 'Data Science & AI',
      level: 'Intermediate',
      tags: ['Python', 'PyTorch', 'Machine Learning', 'LLMs', 'RAG'],
      price: 1999,
      isPaid: true,
      about:
        'Master supervised learning, neural networks, embeddings, and retrieval-augmented generation with real datasets.',
      description:
        'Learn how modern AI systems work under the hood and how to ship them reliably. You will train classical models with scikit-learn, build deep neural nets in PyTorch, and create a production RAG assistant.',
      syllabus: [
        'Data Exploration, Feature Engineering & Scikit-Learn Pipelines',
        'Gradient Boosting, Cross-Validation & Model Evaluation',
        'Deep Learning Fundamentals with PyTorch',
        'Transformers, Vector Databases & RAG Applications',
        'Deploying & Monitoring ML APIs',
      ],
      requirements: [
        'Comfort with Python fundamentals',
        'High-school algebra and basic probability',
      ],
      thumbnail: {
        name: 'ml-genai.jpg',
        key: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
        url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
      },
      thumbnailUrl:
        'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
      guidelines: {
        name: 'ml-syllabus.pdf',
        key: SAMPLE_PDF_URL,
        url: SAMPLE_PDF_URL,
      },
      guidelinesUrl: SAMPLE_PDF_URL,
      introduction: {
        name: 'intro.mp4',
        key: 'sample-video-2',
      },
      coursesEnrolled: [alex._id, liam._id, hannah._id],
      rating: 4.8,
      isVerified: true,
      completionStatus: 100,
      createdAt: daysAgo(78),
    },
    {
      title: 'UI/UX Design Systems & Interactive Prototyping in Figma',
      instructorId: priya._id,
      duration: 18,
      category: 'UI/UX Design',
      level: 'Beginner',
      tags: ['Figma', 'UI/UX', 'Design Systems', 'Prototyping', 'Accessibility'],
      price: 0,
      isPaid: false,
      about:
        'Design cohesive, accessible interfaces and reusable component libraries from wireframe to developer handoff.',
      description:
        'A hands-on design course covering visual hierarchy, typography, color tokens, responsive auto-layout, interactive prototyping, and usability testing—perfect for both aspiring designers and frontend engineers.',
      syllabus: [
        'User Research, Personas & Information Architecture',
        'Auto-Layout, Grids & Responsive Frames in Figma',
        'Design Tokens, Typography & Accessible Color Palettes',
        'Interactive Prototypes & Micro-Interactions',
        'Design-to-Engineering Handoff',
      ],
      requirements: ['Free Figma account (browser or desktop app)'],
      thumbnail: {
        name: 'figma-uiux.jpg',
        key: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80',
        url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80',
      },
      thumbnailUrl:
        'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80',
      guidelines: {
        name: 'figma-guide.pdf',
        key: SAMPLE_PDF_URL,
        url: SAMPLE_PDF_URL,
      },
      guidelinesUrl: SAMPLE_PDF_URL,
      introduction: {
        name: 'intro.mp4',
        key: 'sample-video-3',
      },
      coursesEnrolled: [maya._id, chloe._id, alex._id],
      rating: 4.9,
      isVerified: true,
      completionStatus: 100,
      createdAt: daysAgo(70),
    },
    {
      title: 'Docker, Kubernetes & CI/CD for Production Cloud Apps',
      instructorId: david._id,
      duration: 24,
      category: 'Cloud & DevOps',
      level: 'Advanced',
      tags: ['Docker', 'Kubernetes', 'GitHub Actions', 'AWS', 'DevOps'],
      price: 1799,
      isPaid: true,
      about:
        'Containerize microservices, orchestrate Kubernetes clusters, and automate zero-downtime deployments.',
      description:
        'Gain real-world DevOps fluency by building multi-stage Docker images, writing Helm charts, setting up GitHub Actions CI/CD, configuring ingress TLS, and instrumenting Prometheus & Grafana dashboards.',
      syllabus: [
        'Multi-Stage Dockerfiles, Networking & Compose',
        'Kubernetes Architecture: Pods, Deployments & Services',
        'Helm Charts, Secrets & Autoscaling (HPA)',
        'CI/CD Pipelines with GitHub Actions',
        'Observability with Prometheus, Grafana & Alerting',
      ],
      requirements: [
        'Familiarity with Linux command line',
        'Basic understanding of web servers and HTTP',
      ],
      thumbnail: {
        name: 'docker-k8s.jpg',
        key: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=900&q=80',
        url: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=900&q=80',
      },
      thumbnailUrl:
        'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=900&q=80',
      guidelines: {
        name: 'devops-handbook.pdf',
        key: SAMPLE_PDF_URL,
        url: SAMPLE_PDF_URL,
      },
      guidelinesUrl: SAMPLE_PDF_URL,
      introduction: {
        name: 'intro.mp4',
        key: 'sample-video-4',
      },
      coursesEnrolled: [noah._id, hannah._id, liam._id],
      rating: 4.7,
      isVerified: true,
      completionStatus: 100,
      createdAt: daysAgo(62),
    },
    {
      title: 'React Native Mobile Apps: From Prototype to App Store',
      instructorId: priya._id,
      duration: 22,
      category: 'Mobile Development',
      level: 'Intermediate',
      tags: ['React Native', 'Expo', 'iOS', 'Android', 'TypeScript'],
      price: 1299,
      isPaid: true,
      about:
        'Build silky-smooth native iOS and Android applications using React Native, Expo, and Reanimated.',
      description:
        'Create a complete mobile app featuring tab and stack navigation, offline storage, push notifications, smooth 60fps animations, and automated EAS builds ready for the App Store and Google Play.',
      syllabus: [
        'Expo & React Native Project Architecture',
        'Navigation Patterns & Deep Linking',
        'Offline-First Data & Secure Token Storage',
        'Gesture Handler & Reanimated Transitions',
        'Testing & Publishing with EAS Build',
      ],
      requirements: ['Solid understanding of React hooks and components'],
      thumbnail: {
        name: 'react-native.jpg',
        key: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
        url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
      },
      thumbnailUrl:
        'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
      guidelines: {
        name: 'rn-guide.pdf',
        key: SAMPLE_PDF_URL,
        url: SAMPLE_PDF_URL,
      },
      guidelinesUrl: SAMPLE_PDF_URL,
      introduction: {
        name: 'intro.mp4',
        key: 'sample-video-1',
      },
      coursesEnrolled: [chloe._id, maya._id],
      rating: 4.6,
      isVerified: true,
      completionStatus: 100,
      createdAt: daysAgo(50),
    },
    {
      title: 'Web Application Security & Ethical Hacking Fundamentals',
      instructorId: david._id,
      duration: 20,
      category: 'Cybersecurity',
      level: 'Beginner',
      tags: ['Security', 'OWASP', 'PenTesting', 'AppSec', 'Networking'],
      price: 1199,
      isPaid: true,
      about:
        'Identify, exploit in safe labs, and remediate the OWASP Top 10 vulnerabilities in modern web apps.',
      description:
        'Learn practical application security through guided labs covering SQL/NoSQL injection, XSS, CSRF, broken authentication, SSRF, and API security hardening.',
      syllabus: [
        'HTTP Internals, Proxies & Reconnaissance',
        'Injection Flaws: SQL, NoSQL & Command Injection',
        'Cross-Site Scripting (XSS) & Content Security Policy',
        'Authentication, Session Management & JWT Pitfalls',
        'Security Headers, Rate Limiting & Threat Modeling',
      ],
      requirements: ['Basic understanding of how websites and APIs work'],
      thumbnail: {
        name: 'cybersecurity.jpg',
        key: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80',
        url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80',
      },
      thumbnailUrl:
        'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80',
      guidelines: {
        name: 'appsec-lab-guide.pdf',
        key: SAMPLE_PDF_URL,
        url: SAMPLE_PDF_URL,
      },
      guidelinesUrl: SAMPLE_PDF_URL,
      introduction: {
        name: 'intro.mp4',
        key: 'sample-video-2',
      },
      coursesEnrolled: [hannah._id, liam._id],
      rating: 4.8,
      isVerified: true,
      completionStatus: 100,
      createdAt: daysAgo(38),
    },
    {
      title: 'Modern CSS, Tailwind & Responsive Web Layouts',
      instructorId: elena._id,
      duration: 12,
      category: 'Web Development',
      level: 'Beginner',
      tags: ['Tailwind CSS', 'CSS Grid', 'Flexbox', 'Responsive Design'],
      price: 0,
      isPaid: false,
      about:
        'Master CSS Grid, Flexbox, dark mode, and utility-first styling with Tailwind CSS to build crisp UIs fast.',
      description:
        'A completely free, project-driven workshop where you build a landing page, SaaS dashboard, and responsive blog while mastering modern CSS layout primitives and Tailwind best practices.',
      syllabus: [
        'Flexbox & CSS Grid Mental Models',
        'Tailwind Utility Workflow & Custom Themes',
        'Responsive Breakpoints & Fluid Typography',
        'Dark Mode & Micro-Animations',
      ],
      requirements: ['Basic HTML knowledge'],
      thumbnail: {
        name: 'tailwind-css.jpg',
        key: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?auto=format&fit=crop&w=900&q=80',
        url: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?auto=format&fit=crop&w=900&q=80',
      },
      thumbnailUrl:
        'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?auto=format&fit=crop&w=900&q=80',
      guidelines: {
        name: 'tailwind-cheatsheet.pdf',
        key: SAMPLE_PDF_URL,
        url: SAMPLE_PDF_URL,
      },
      guidelinesUrl: SAMPLE_PDF_URL,
      introduction: {
        name: 'intro.mp4',
        key: 'sample-video-3',
      },
      coursesEnrolled: [maya._id, noah._id],
      rating: 4.7,
      isVerified: true,
      completionStatus: 100,
      createdAt: daysAgo(25),
    },
    {
      title: 'Data Analytics & Visualization with Python, Pandas & SQL',
      instructorId: marcus._id,
      duration: 19,
      category: 'Data Science & AI',
      level: 'Beginner',
      tags: ['Python', 'Pandas', 'SQL', 'Data Visualization', 'Analytics'],
      price: 999,
      isPaid: true,
      about:
        'Turn raw business datasets into actionable insights and executive dashboards using SQL and Pandas.',
      description:
        'Work with real-world e-commerce, SaaS, and financial datasets to clean messy records, write analytical SQL window functions, and produce publication-quality charts.',
      syllabus: [
        'Analytical SQL: Joins, CTEs & Window Functions',
        'Data Wrangling & Cleaning with Pandas',
        'Exploratory Data Analysis & Storytelling',
        'Interactive Charts & Automated Reporting',
      ],
      requirements: ['No prior data science experience required'],
      thumbnail: {
        name: 'data-analytics.jpg',
        key: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
        url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
      },
      thumbnailUrl:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
      guidelines: {
        name: 'analytics-workbook.pdf',
        key: SAMPLE_PDF_URL,
        url: SAMPLE_PDF_URL,
      },
      guidelinesUrl: SAMPLE_PDF_URL,
      introduction: {
        name: 'intro.mp4',
        key: 'sample-video-4',
      },
      coursesEnrolled: [liam._id],
      rating: 4.5,
      isVerified: true,
      completionStatus: 100,
      createdAt: daysAgo(15),
    },
  ];

  const courses = await Course.insertMany(courseSeedData);

  // Sync instructor.coursesCreated and student.coursesEnrolled
  const instructorCourseMap = new Map<string, mongoose.Types.ObjectId[]>();
  const studentCourseMap = new Map<string, mongoose.Types.ObjectId[]>();

  for (const c of courses) {
    const instKey = c.instructorId.toString();
    instructorCourseMap.set(instKey, [...(instructorCourseMap.get(instKey) || []), c._id]);
    for (const sid of c.coursesEnrolled) {
      const sKey = sid.toString();
      studentCourseMap.set(sKey, [...(studentCourseMap.get(sKey) || []), c._id]);
    }
  }

  await Promise.all([
    ...Array.from(instructorCourseMap.entries()).map(([id, courseIds]) =>
      Instructor.findByIdAndUpdate(id, { coursesCreated: courseIds })
    ),
    ...Array.from(studentCourseMap.entries()).map(([id, courseIds]) =>
      Students.findByIdAndUpdate(id, { coursesEnrolled: courseIds })
    ),
  ]);

  // 6. Lessons (3 per course = 24 lessons)
  const videoKeys = ['sample-video-1', 'sample-video-2', 'sample-video-3', 'sample-video-4'];
  const lessonPayloads: any[] = [];

  courses.forEach((course, cIdx) => {
    const lessonTemplates = [
      {
        title: `1. Foundations & Environment Setup — ${course.category}`,
        description: `Set up your local workflow, review the architecture of ${course.title}, and run your first milestone.`,
        about: 'Overview of core concepts, tooling setup, and project roadmap.',
        contents: [
          'Course roadmap and project architecture',
          'Installing and configuring local tools',
          'Building and verifying the starter milestone',
        ],
        duration: 18,
      },
      {
        title: `2. Core Implementation & Best Practices`,
        description: `Deep dive into the central patterns and hands-on coding exercises for ${course.title}.`,
        about: 'Step-by-step walkthrough of real-world patterns and edge cases.',
        contents: [
          'Designing clean, modular components',
          'Handling errors, edge cases, and validation',
          'Performance and maintainability checklist',
        ],
        duration: 32,
      },
      {
        title: `3. Production Readiness, Testing & Deployment`,
        description: `Polish, test, and ship your capstone project with confidence.`,
        about: 'Automated verification, observability, and deployment workflow.',
        contents: [
          'Writing reliable tests for critical paths',
          'Environment configuration and security review',
          'Deploying and monitoring in production',
        ],
        duration: 26,
      },
    ];

    lessonTemplates.forEach((tpl, lIdx) => {
      lessonPayloads.push({
        ...tpl,
        instructorId: course.instructorId,
        courseId: course._id,
        media: [
          {
            name: 'lessonVideo',
            key: videoKeys[(cIdx + lIdx) % videoKeys.length],
          },
          {
            name: 'materialFile',
            key: SAMPLE_PDF_URL,
          },
        ],
        createdAt: daysAgo(60 - cIdx * 5 - lIdx),
      });
    });
  });

  const lessons = await Lessons.insertMany(lessonPayloads);

  // 7. Quizzes (1 quiz per course on its first lesson)
  const quizPayloads = courses.map((course, idx) => {
    const firstLesson = lessons[idx * 3];
    return {
      courseId: course._id,
      lessonId: firstLesson._id,
      questions: [
        {
          question: `What is the primary focus of "${course.title}"?`,
          options: [
            { option: course.about, isCorrect: true },
            { option: 'Legacy mainframe assembly programming', isCorrect: false },
            { option: 'Manual hardware circuit soldering', isCorrect: false },
            { option: 'Spreadsheet macro recording only', isCorrect: false },
          ],
        },
        {
          question: `Which skill level is "${course.title}" designed for?`,
          options: [
            { option: course.level, isCorrect: true },
            { option: 'PhD Research Only', isCorrect: false },
            { option: 'Unrelated Hobbyist', isCorrect: false },
            { option: 'None of the above', isCorrect: false },
          ],
        },
        {
          question: `Which of the following is covered in this course's syllabus?`,
          options: [
            { option: course.syllabus[0], isCorrect: true },
            { option: '19th Century Oil Painting Techniques', isCorrect: false },
            { option: 'Commercial Aviation Regulations', isCorrect: false },
            { option: 'Botanical Taxonomy', isCorrect: false },
          ],
        },
      ],
    };
  });

  await Quiz.insertMany(quizPayloads);

  // 8. Discussions (with replies)
  await Discussions.insertMany([
    {
      studentId: alex._id,
      lessonId: lessons[0]._id,
      message:
        'Really loving the Clean Architecture breakdown! Quick question: should DTO validation live in the controller or the use case layer?',
      replies: [
        {
          studentId: maya._id,
          message:
            'I usually validate request shape at the controller/middleware boundary and keep business rule invariants inside the use case.',
          createdAt: daysAgo(9),
        },
        {
          studentId: noah._id,
          message:
            'Agreed! Keeping Zod/Yup schema checks in middleware makes the use cases super clean and easy to unit test.',
          createdAt: daysAgo(8),
        },
      ],
      createdAt: daysAgo(10),
    },
    {
      studentId: maya._id,
      lessonId: lessons[1]._id,
      message:
        'Has anyone tried pairing Redis caching with invalidation on course updates? The latency drop was huge for me.',
      replies: [
        {
          studentId: alex._id,
          message:
            'Yes! Deleting the cache key inside the edit/create use case keeps reads fast and avoids stale course lists.',
          createdAt: daysAgo(5),
        },
      ],
      createdAt: daysAgo(6),
    },
    {
      studentId: liam._id,
      lessonId: lessons[3]._id,
      message:
        'For the RAG chunking exercise, what chunk overlap worked best for technical PDFs?',
      replies: [
        {
          studentId: alex._id,
          message:
            '500 tokens with a 75-token overlap gave noticeably better recall on code snippets for me.',
          createdAt: daysAgo(3),
        },
      ],
      createdAt: daysAgo(4),
    },
    {
      studentId: chloe._id,
      lessonId: lessons[6]._id,
      message:
        'The auto-layout variables tip in Lesson 1 saved me hours on my portfolio redesign!',
      replies: [],
      createdAt: daysAgo(2),
    },
  ]);

  // 9. Payments (spread across recent months so Admin analytics charts look great)
  const paymentSeeds = [
    { student: alex, course: courses[0], days: 85, method: 'card' },
    { student: maya, course: courses[0], days: 72, method: 'card' },
    { student: liam, course: courses[1], days: 64, method: 'card' },
    { student: alex, course: courses[1], days: 55, method: 'card' },
    { student: noah, course: courses[3], days: 48, method: 'card' },
    { student: chloe, course: courses[4], days: 41, method: 'card' },
    { student: hannah, course: courses[5], days: 33, method: 'card' },
    { student: noah, course: courses[0], days: 27, method: 'card' },
    { student: chloe, course: courses[0], days: 19, method: 'card' },
    { student: hannah, course: courses[3], days: 14, method: 'card' },
    { student: maya, course: courses[4], days: 9, method: 'card' },
    { student: liam, course: courses[7], days: 4, method: 'card' },
    { student: hannah, course: courses[1], days: 2, method: 'card' },
  ];

  await Payment.insertMany(
    paymentSeeds.map((p, i) => ({
      paymentId: `pi_seed_${100001 + i}`,
      studentId: p.student._id.toString(),
      courseId: p.course._id.toString(),
      amount: p.course.price,
      currency: 'inr',
      payment_method: p.method,
      status: 'succeeded',
      createdAt: daysAgo(p.days),
    }))
  );

  // 10. Contacts
  await Contact.insertMany([
    {
      name: 'Rohan Mehta',
      email: 'rohan.mehta@example.com',
      message:
        'Do you offer team licensing or bulk seats for our 20-person engineering team?',
      createdAt: daysAgo(7),
    },
    {
      name: 'Claire Dubois',
      email: 'claire.dubois@example.com',
      message:
        'I applied to become an instructor in Data Engineering—how long does verification usually take?',
      createdAt: daysAgo(4),
    },
    {
      name: 'Jordan Lee',
      email: 'jordan.lee@example.com',
      message:
        'Loved the free Tailwind CSS workshop! Are there plans for an advanced Next.js course?',
      createdAt: daysAgo(1),
    },
  ]);

  // Flush Redis cache so stale empty responses are cleared
  if (configKeys.REDIS_URL) {
    try {
      const redis = createClient({ url: configKeys.REDIS_URL });
      await redis.connect();
      await redis.flushDb();
      await redis.quit();
      console.log('Cleared Redis cache.');
    } catch (err) {
      console.warn('Could not clear Redis cache (non-fatal):', err);
    }
  }

  console.log('\nSeed completed successfully!');
  console.log(`- Categories:  ${categoryDocs.length}`);
  console.log(`- Instructors: ${instructors.length} (4 verified, 1 pending)`);
  console.log(`- Students:    ${students.length} (6 active, 1 blocked)`);
  console.log(`- Courses:     ${courses.length}`);
  console.log(`- Lessons:     ${lessons.length}`);
  console.log(`- Quizzes:     ${quizPayloads.length}`);
  console.log(`- Payments:    ${paymentSeeds.length}`);
  console.log('\nDemo Login Credentials:');
  console.log('  Student:    student@tutortrek.com       / Password@123');
  console.log('  Instructor: elena.rostova@tutortrek.com / Password@123');
  console.log('  Admin:      admin@tutortrek.com         / Admin@123');

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
