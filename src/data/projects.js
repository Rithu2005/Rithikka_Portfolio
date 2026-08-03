export const filters = ['All', 'Backend', 'Cloud', 'Data', 'IoT']

export const projects = [
  {
    id: 'eventflow',
    name: 'EventFlow',
    category: 'Backend',
    tag: 'Backend / Microservices',
    description:
      'A microservices-based event management platform built with Spring Boot and Kafka, handling event creation, ticketing, and user authentication as independently deployable services.',
    problem:
      'Monolithic event platforms struggle to scale individual workflows — ticket sales, authentication, and event updates — independently under load.',
    tech: ['Java', 'Spring Boot', 'Spring Cloud', 'Kafka', 'Eureka', 'API Gateway', 'JWT', 'MySQL'],
    features: [
      'Service discovery with Eureka',
      'Centralized routing through an API Gateway',
      'JWT-based authentication across services',
      'Event and ticket management as separate services',
      'Asynchronous communication via Kafka',
    ],
    architecture: ['Client', 'API Gateway', 'Auth Service', 'Event Service', 'Ticket Service', 'Kafka', 'Database'],
    github: 'https://github.com/Rithu2005/Event_Flow_microservices-', // No matching public repo found on github.com/Rithu2005 — add the real URL here once available
    image: '/images/projects/eventflow.svg',
    demo: null,
  },
  {
    id: 'syncspace-ai',
    name: 'SyncSpace AI',
    category: 'Backend',
    tag: 'Backend / Real-Time Systems',
    description:
      'A real-time collaborative workspace enabling synchronized communication between users through WebSockets and Redis-backed messaging.',
    problem:
      'Collaborative tools need instant, consistent updates across clients — polling-based approaches introduce lag and unnecessary server load.',
    tech: ['Spring Boot', 'WebSockets', 'STOMP', 'Redis', 'MySQL', 'React'],
    features: [
      'Real-time messaging over WebSockets with STOMP',
      'Redis for fast pub/sub and session state',
      'REST APIs for workspace and user management',
      'Synchronized state across connected clients',
    ],
    architecture: ['Client', 'WebSocket Gateway', 'STOMP Broker', 'Redis', 'Spring Boot Services', 'MySQL'],
    github: 'https://github.com/Rithu2005/SYNC_AI.git', // No matching public repo found on github.com/Rithu2005 — add the real URL here once available
    image: '/images/projects/syncspace-ai.svg',
    demo: null,
  },
  {
    id: 'pulsestream',
    name: 'PulseStream',
    category: 'Data',
    tag: 'Data Engineering',
    description:
      'A real-time data intelligence platform that ingests streaming transaction data through Kafka and flags anomalies before they reach storage.',
    problem:
      'Batch-only pipelines detect anomalies too late — transaction systems need streaming ingestion to catch irregular patterns close to real time.',
    tech: ['Python', 'Kafka', 'PostgreSQL', 'Docker'],
    features: [
      'Simulated transaction data generation',
      'Kafka producer and consumer pipeline',
      'Streaming anomaly detection logic',
      'Persistence layer in PostgreSQL',
      'Fully containerized with Docker',
    ],
    architecture: ['Data Generator', 'Kafka Producer', 'Kafka Topic', 'Consumer / Processor', 'PostgreSQL'],
    github: 'https://github.com/Rithu2005/PulseStream.git', // No matching public repo found on github.com/Rithu2005 — add the real URL here once available
    image: '/images/projects/pulsestream.svg',
    demo: null,
  },
  {
    id: 'foodrescue',
    name: 'FoodRescue',
    category: 'Data',
    tag: 'Data Analytics / Data Engineering',
    description:
      'A food waste and demand intelligence platform that analyzes waste patterns, demand behavior, and potential revenue loss to surface actionable business insights.',
    problem:
      'Food businesses often lack visibility into where waste and lost revenue actually occur across their demand cycle.',
    tech: ['Python', 'Pandas', 'NumPy', 'SQL', 'PostgreSQL', 'Power BI', 'AWS S3'],
    features: [
      'Data cleaning and preprocessing pipeline',
      'Exploratory data analysis and statistical testing',
      'SQL-based analysis on structured datasets',
      'Power BI dashboards for business insights',
      'Cloud storage of raw and processed data on S3',
    ],
    architecture: ['Raw Data (S3)', 'Cleaning / EDA (Pandas)', 'PostgreSQL', 'SQL Analysis', 'Power BI Dashboard'],
    github: 'https://github.com/Rithu2005/FoodRescue.git', // No matching public repo found on github.com/Rithu2005 — add the real URL here once available
    image: '/images/projects/foodrescue.svg',
    demo: null,
  },
  {
    id: 'autoheal-cloud',
    name: 'AutoHeal Cloud',
    category: 'Cloud',
    tag: 'Cloud / DevOps',
    description:
      'A cloud infrastructure automation project that provisions and manages AWS resources using Infrastructure as Code, packaged into containerized, orchestrated services.',
    problem:
      'Manually provisioning cloud infrastructure is slow and error-prone; teams need reproducible, version-controlled infrastructure.',
    tech: ['AWS', 'Terraform', 'Docker', 'Kubernetes'],
    features: [
      'Infrastructure as Code with Terraform',
      'Reproducible AWS resource provisioning',
      'Containerized services with Docker',
      'Orchestration with Kubernetes',
    ],
    architecture: ['Terraform Modules', 'AWS Resources', 'Docker Images', 'Kubernetes Cluster'],
    github: 'https://github.com/Rithu2005/Auto_cloud_heal.git', // No matching public repo found on github.com/Rithu2005 — add the real URL here once available
    image: '/images/projects/autoheal-cloud.svg',
    demo: null,
  },
  {
    id: 'vitalsense-ai',
    name: 'VitalSense AI',
    category: 'IoT',
    tag: 'IoT / Cloud / Software Engineering',
    description:
      'An IoT-based health monitoring system that uses ESP32 sensors to capture physiological signals and a Spring Boot backend to process and store them in the cloud.',
    problem:
      'Continuous health monitoring needs low-power edge sensing paired with reliable backend processing and storage.',
    tech: ['ESP32', 'ECG', 'PPG', 'Temperature Sensor', 'Accelerometer', 'MQTT', 'TinyML', 'Spring Boot', 'PostgreSQL', 'AWS'],
    features: [
      'Sensor data capture on ESP32 (ECG, PPG, temperature, accelerometer)',
      'MQTT-based communication from device to backend',
      'On-device inference with TinyML',
      'Spring Boot API for ingestion and processing',
      'Cloud-hosted storage and backend on AWS',
    ],
    architecture: ['ESP32 Sensors', 'MQTT Broker', 'Spring Boot API', 'PostgreSQL', 'AWS'],
    github: 'https://github.com/Rithu2005/VitalSense-AI.git', // No matching public repo found on github.com/Rithu2005 — add the real URL here once available
    image: '/images/projects/vitalsense-ai.svg',
    demo: null,
  },
]
