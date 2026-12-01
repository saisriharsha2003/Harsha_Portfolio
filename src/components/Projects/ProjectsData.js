
import empower_recruit from "../../images/empwer-recruit.png";
import foodbot from "../../images/whatsappbot.webp";
import virtual_assistant from "../../images/virtual_assistant.webp";
import notenexus from "../../images/note_nexus.jpg";
import smartbill from "../../images/smartbill.jpg";
import splitmate from "../../images/splitmate.png";

export const projects = [
  {
    id: 0,
    title: "TalenTrail",
    description:
      "TalenTrail is a full-stack recruitment and placement management platform designed to connect students, recruiters, and colleges through centralized hiring workflows. Built using the MERN stack and Flask, the platform integrates OpenAI APIs for intelligent resume parsing, job description analysis, and student-job compatibility scoring based on skills, experience, and job requirements. It features JWT-based authentication, role-specific dashboards, college-approved job postings, application tracking, and status notifications, providing a unified platform for managing campus recruitment activities.",
    image: empower_recruit,
    tags: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Python",
      "Flask",
      "OpenAI APIs",
      "REST APIs",
      "JWT",
    ],
    category: "web app",
    github: "https://github.com/saisriharsha2003/TalenTrail.git",
    webapp: "https://talentrail-jade.vercel.app/",
  },
  {
    id: 1,
    title: "SplitMate",
    description:
      "SplitMate is a full-stack financial management platform designed to simplify personal expense tracking, financial account management, and collaborative group expense sharing. Built using the MERN stack, the application supports equal, percentage, and custom expense splitting, debt calculations, settlements, account transfers, and transaction history. It incorporates integer-based monetary calculations to maintain precision during expense distribution and balance computation. MongoDB aggregation pipelines power financial dashboards, monthly spending analytics, and category-wise expense breakdowns. The application is containerized using Docker to maintain consistent development environments.",
    image: splitmate,
    tags: [
      "React.js",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Docker",
      "REST APIs",
      "JWT",
    ],
    category: "web app",
    github: "https://github.com/saisriharsha2003/SplitMate",
    webapp: "https://split-mate-swart.vercel.app/",
  },
  {
    id: 2,
    title: "NoteNexus",
    description:
      "NoteNexus is a full-stack collaborative note management platform that enables users to create, organize, and share notes with public and private visibility controls. Built using the MERN stack, the application implements JWT-based authentication, ownership-based editing controls, profile management, and password recovery. It integrates Redis Pub/Sub with MongoDB persistence to support real-time notifications, offline notification retrieval, and unread status tracking. Change-aware collaboration workflows track note modifications, maintain collaborator information, and deliver targeted notifications to relevant users. The application uses Docker for containerized development.",
    image: notenexus,
    tags: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "Redis Pub/Sub",
      "Docker",
      "REST APIs",
      "JWT",
    ],
    category: "web app",
    github: "https://github.com/saisriharsha2003/note-nexus",
    webapp: "https://note-nexus-beige.vercel.app/",
  },
  {
    id: 3,
    title: "SmartBill",
    description:
      "SmartBill is a full-stack Java web application developed to streamline electricity billing and consumer management operations. Built using Java, JSP, Servlets, JDBC, and MySQL, the application provides role-based functionalities for administrators and consumers. Administrators can generate electricity bills, manage consumer records, and resolve complaints, while consumers can manage meter-linked accounts, pay bills, access billing history, and track complaint status. The project utilizes Maven for build automation and Apache Tomcat as the application server. Developed during the TCS Initial Learning Program (ILP), the project demonstrates Java-based application development, relational database integration, business logic implementation, and collaborative software engineering.",
    image: smartbill,
    tags: [
      "Java",
      "JSP",
      "Servlets",
      "JDBC",
      "MySQL",
      "Maven",
      "Apache Tomcat",
      "HTML",
      "CSS",
      "Git",
    ],
    category: "java web app",
    github: "https://github.com/saisriharsha2003/SmartBillWeb_Maven",
  },
  {
    id: 4,
    title: "VoiceOps Assistant",
    description:
      "VoiceOps Assistant is a Python-based virtual assistant designed to automate everyday tasks through natural-language voice commands. The application integrates speech recognition, text-to-speech conversion, and intent classification to interpret user requests and execute corresponding operations. Its modular command-handling architecture supports automated web browsing, information retrieval, WhatsApp messaging, email operations, YouTube playback, file searching, language translation, screenshots, and system utilities. The project utilizes technologies such as Selenium, BeautifulSoup, and Google Text-to-Speech, demonstrating practical applications of Python automation, natural language processing, and third-party service integration.",
    image: virtual_assistant,
    tags: [
      "Python",
      "Natural Language Processing",
      "Speech Recognition",
      "Text-to-Speech",
      "Intent Classification",
      "Selenium",
      "BeautifulSoup",
      "Automation",
    ],
    category: "machine learning",
    github: "https://github.com/saisriharsha2003/VoiceOpsAssistant.git",
  },
  {
    id: 5,
    title: "FoodChat",
    description:
      "FoodChat is a Python-based WhatsApp automation bot designed to simplify food ordering through conversational interactions. The application integrates the Twilio API to handle incoming WhatsApp messages and automate responses based on user requests. MongoDB is used to manage application data and support conversation workflows, enabling users to browse food menus, inquire about pricing and availability, and place food orders directly through WhatsApp without requiring a separate application. The project demonstrates backend development, messaging automation, third-party API integration, and conversational application design.",
    image: foodbot,
    tags: [
      "Python",
      "Flask",
      "MongoDB",
      "Twilio API",
      "WhatsApp API",
    ],
    category: "chat bot",
    github: "https://github.com/saisriharsha2003/FoodChat.git",
  },
];
