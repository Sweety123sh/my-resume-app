// App.jsx - The main component that brings everything together

import './App.css'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

// Import skill icons
import {
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaDocker,
  FaAws,
  FaReact,
  FaNodeJs,
  FaGitAlt,
} from 'react-icons/fa'
import {
  SiJavascript,
  SiTypescript,
  SiAngular,
  SiSpringboot,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiJenkins,
  SiRabbitmq,
  SiKubernetes,
  SiApachekafka,
} from 'react-icons/si'

function App() {

  const personalInfo = {
    name: "Sweety Kumari Chaudhary",
    title: "Senior Software Engineer",
    tagline: "A Full Stack Developer with 7 years of experience, specializing in building scalable backend systems and intuitive user interfaces. Based in Bangalore, passionate about solving complex problems through elegant code.",
    email: "15sweety1996@gmail.com",
    phone: "+91 8210296408",
    location: "Bangalore, India"
  }

  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/Sweety123sh', icon: <FaGithub /> },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/sweety-kumari-chaudhary-5b3596149/', icon: <FaLinkedin /> },
  ]

  const skills = [
    // === FRONTEND ===
    {
      name: 'React',
      category: 'frontend',
      icon: <FaReact />,
      description: 'Built multiple single-page applications with React, implementing complex state management, custom hooks, and optimized rendering for high-performance user interfaces.'
    },
    {
      name: 'JavaScript',
      category: 'frontend',
      icon: <SiJavascript />,
      description: 'Proficient in ES6+ features, async programming, DOM manipulation, and modern JavaScript patterns. Developed interactive web applications and seamless API integrations.'
    },
    {
      name: 'TypeScript',
      category: 'frontend',
      icon: <SiTypescript />,
      description: 'Implemented type-safe applications with TypeScript, improving code quality and developer experience across large-scale enterprise projects.'
    },
    {
      name: 'Angular',
      category: 'frontend',
      icon: <SiAngular />,
      description: 'Built dynamic single-page applications using Angular framework with TypeScript, RxJS, and component-based architecture. Implemented routing, state management, and form handling.'
    },
    {
      name: 'HTML5',
      category: 'frontend',
      icon: <FaHtml5 />,
      description: 'Strong foundation in semantic HTML5, accessibility best practices, and modern web standards. Created well-structured, SEO-friendly markup for responsive web applications.'
    },
    {
      name: 'CSS3',
      category: 'frontend',
      icon: <FaCss3Alt />,
      description: 'Expert in CSS3 including Flexbox, Grid, animations, and responsive design. Built pixel-perfect UIs with modern styling techniques and cross-browser compatibility.'
    },

    // === BACKEND ===
    {
      name: 'Java',
      category: 'backend',
      icon: <FaJava />,
      description: 'Primary programming language with 7+ years of experience. Built enterprise-level applications, microservices, and distributed systems using Java 8+ features, multithreading, and design patterns.'
    },
    {
      name: 'Spring Boot',
      category: 'backend',
      icon: <SiSpringboot />,
      description: 'Extensive experience with Spring ecosystem including Spring Boot, Spring MVC, Spring Security, and Spring Data. Developed production-ready REST APIs and microservices architectures.'
    },
    {
      name: 'Node.js',
      category: 'backend',
      icon: <FaNodeJs />,
      description: 'Developed RESTful APIs and microservices using Node.js and Express. Experience with authentication, middleware, and seamless database integrations for scalable applications.'
    },
    {
      name: 'Microservices',
      category: 'backend',
      icon: <SiKubernetes />,
      description: 'Architected and developed microservices-based distributed systems with service discovery, API gateways, and fault tolerance. Implemented inter-service communication and data consistency patterns.'
    },

    // === DATABASES ===
    {
      name: 'MySQL',
      category: 'database',
      icon: <SiMysql />,
      description: 'Designed and optimized relational database schemas with complex queries, indexing strategies, and stored procedures. Managed data integrity and performance tuning for high-traffic applications.'
    },
    {
      name: 'PostgreSQL',
      category: 'database',
      icon: <SiPostgresql />,
      description: 'Implemented advanced PostgreSQL features including complex joins, CTEs, and JSON operations. Optimized query performance and managed database migrations for enterprise applications.'
    },
    {
      name: 'MongoDB',
      category: 'database',
      icon: <SiMongodb />,
      description: 'Designed and optimized NoSQL database schemas for flexible data models. Implemented aggregation pipelines, indexing strategies, and data replication for scalable applications.'
    },

    // === TOOLS & DEVOPS ===
    {
      name: 'Git',
      category: 'tools',
      icon: <FaGitAlt />,
      description: 'Expert in version control workflows, branching strategies, and collaborative development. Led code reviews, managed merge conflicts, and maintained clean git history across teams.'
    },
    {
      name: 'Docker',
      category: 'tools',
      icon: <FaDocker />,
      description: 'Containerized applications for consistent development and deployment environments. Created multi-stage builds, Docker Compose configurations, and optimized production images.'
    },
    {
      name: 'Kubernetes',
      category: 'tools',
      icon: <SiKubernetes />,
      description: 'Orchestrated containerized applications using Kubernetes and AWS EKS. Managed deployments, services, config maps, and auto-scaling for distributed microservices.'
    },
    {
      name: 'AWS',
      category: 'tools',
      icon: <FaAws />,
      description: 'Deployed and managed cloud infrastructure using AWS services including EKS, S3, EC2, Lambda, and RDS. Implemented CI/CD pipelines and infrastructure as code.'
    },
    {
      name: 'Jenkins',
      category: 'tools',
      icon: <SiJenkins />,
      description: 'Configured and maintained CI/CD pipelines using Jenkins for automated builds, testing, and deployments. Integrated with Git, Docker, and cloud platforms for seamless delivery.'
    },
    {
      name: 'RabbitMQ',
      category: 'tools',
      icon: <SiRabbitmq />,
      description: 'Implemented message queuing systems using RabbitMQ for asynchronous communication between microservices. Designed reliable event-driven architectures and pub/sub patterns.'
    },
    {
      name: 'Kafka',
      category: 'tools',
      icon: <SiApachekafka />,
      description: 'Built real-time data streaming pipelines using Apache Kafka for high-throughput event processing. Implemented producers, consumers, and topic partitioning for distributed systems.'
    },
  ]

  const experiences = [
    {
      role: "Senior Software Engineer",
      company: "Azuga Telematics",
      location: "Bangalore, India",
      duration: "July 2023 — Present",
      highlights: [
        "Working as a developer on a Fleet Management Product",
        "Day-to-day development of various APIs based on Java and Spring Boot",
        "Implementing new features from scratch and enhancing existing features",
        "Debugging, writing test cases, deploying and testing across various environments",
        "Designed and developed scalable backend services in Node.js, migrating legacy Java-based services to native Node.js while ensuring feature parity and performance consistency",
        "Built and maintained serverless architectures on AWS using Lambda, API Gateway, EventBridge, MSK (Kafka), DynamoDB, Aurora/MySQL, and Cognito with production-grade security",
        "Implemented complex MySQL/Aurora queries with advanced joins, window functions, pagination, filtering, and JSON aggregation for high-volume, data-heavy APIs",
        "Architected and optimized event-driven workflows using AWS EventBridge and Kafka, including DLQ handling, retry strategies, and batch processing for large-scale data updates (4k+ entities)",
        "Led development of domain-heavy systems (vehicle management, driver beacons, asset sensors, trip summaries) with historical tracking, metadata versioning, and backward compatibility"
      ],
      technologies: ["Java", "Spring Boot", "Node.js", "AWS Lambda", "Kafka", "MySQL", "DynamoDB", "EventBridge"]
    },
    {
      role: "Software Engineer 2",
      company: "Philips India Limited",
      location: "Bangalore, India",
      duration: "Aug 2022 — July 2023",
      highlights: [
        "Designed and developed multiple enterprise-level microservices for Inferencing of FHIR and DICOM data in healthcare",
        "Led code migration of Java-based project to Philips platform, ensuring compliance with Philips policies",
        "Implemented containerization using Docker and infrastructure as code with Terraform and Cloud Foundry",
        "Managed CI/CD pipeline integration, pull requests, code reviews, and unit testing"
      ],
      technologies: ["Java", "Spring Boot", "AWS", "Docker", "Terraform", "MySQL"]
    },
    {
      role: "Senior Engineer",
      company: "Brillio",
      location: "Bangalore, India",
      duration: "Aug 2021 — Aug 2022",
      highlights: [
        "Completed trainings on Java 8, Spring Boot, Microservices, and Angular",
        "Migrated telecommunication-based project from C to Java using Microservices and Spring Boot",
        "Implemented new features according to business requirements with comprehensive unit testing",
        "Created Architecture Design documentation for code migration purposes"
      ],
      technologies: ["Java 8", "Spring Boot", "Microservices", "Angular"]
    },
    {
      role: "Project Engineer",
      company: "Wipro Limited",
      location: "Bangalore, India",
      duration: "July 2019 — Aug 2021",
      highlights: [
        "Developed Windows Driver Application — a universal printer driver compatible with all HP office printers",
        "Implemented various printer features for device drivers, including debugging and unit testing",
        "Handled UI development and feature support for newly launched printer drivers",
        "Worked on V3 and V4 Printer Driver Architecture using COM API, C++/C, WPF, XAML, and C#"
      ],
      technologies: ["C++", "C", "C#", "WPF", "XAML", "COM API"]
    }
  ]

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with real-time inventory management, payment integration, and admin dashboard.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      github: "https://github.com/yourusername/ecommerce",
      live: "https://your-ecommerce-demo.com"
    },
    {
      title: "Task Management App",
      description: "A collaborative project management tool with drag-and-drop interface, real-time updates, and team analytics.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80",
      technologies: ["React", "TypeScript", "Firebase", "Tailwind"],
      github: "https://github.com/yourusername/taskapp",
      live: "https://your-task-app.com"
    },
    {
      title: "Analytics Dashboard",
      description: "Interactive data visualization dashboard with real-time metrics, custom reports, and export functionality.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      technologies: ["React", "D3.js", "Python", "PostgreSQL"],
      github: "https://github.com/yourusername/dashboard",
      live: null
    },
    {
      title: "AI Chat Application",
      description: "Real-time chat application with AI-powered responses, message encryption, and file sharing capabilities.",
      image: "https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=800&q=80",
      technologies: ["React", "Node.js", "Socket.io", "OpenAI"],
      github: "https://github.com/yourusername/aichat",
      live: "https://your-chat-app.com"
    }
  ]


  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <Hero
          name={personalInfo.name}
          title={personalInfo.title}
          tagline={personalInfo.tagline}
          socialLinks={socialLinks}
        />

        {/* Marquee - scrolling text like Olha's site */}
        <Marquee text="PASSIONATE DEVELOPER • BUILDING DIGITAL EXPERIENCES • SOLVING COMPLEX PROBLEMS • CRAFTING ELEGANT CODE" />

        <Skills skills={skills} />

        <Experience experiences={experiences} />

        <Projects projects={projects} />

        <Contact
          email={personalInfo.email}
          phone={personalInfo.phone}
          location={personalInfo.location}
          socialLinks={socialLinks}
        />
      </main>

      <Footer
        name={personalInfo.name}
        socialLinks={socialLinks}
      />
      </div>
  )
}

export default App
