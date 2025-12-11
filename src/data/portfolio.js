import React from 'react';
import { FaPython, FaJava, FaHtml5, FaJs, FaDatabase, FaTerminal, FaDocker, FaGitAlt, FaLinkedin, FaGithub, FaDiscord, FaEnvelope, FaAws } from 'react-icons/fa';
import { SiFastapi, SiStreamlit, SiFlask, SiTensorflow, SiPytorch, SiPostgresql, SiMongodb, SiMysql, SiFirebase, SiJupyter, SiPostman, SiX, SiScikitlearn, SiKeras, SiOpencv, SiHuggingface, SiPandas, SiNumpy, SiPlotly, SiMlflow, SiGnubash, SiReact, SiTailwindcss } from 'react-icons/si';

export const portfolioData = {
  personalInfo: {
    name: "Prakriti",
    title: "AI & ML Intern | AI Enthusiast",
    email: "prakriti1178@gmail.com",
    location: "Delhi, India",
    social: [
      { name: "Email", icon: <FaEnvelope />, link: "mailto:prakriti1178@gmail.com" },
      { name: "GitHub", icon: <FaGithub />, link: "https://github.com/prakritea" },
      { name: "LinkedIn", icon: <FaLinkedin />, link: "https://www.linkedin.com/in/prakriti-81b6822b9/" },
      { name: "X", icon: <SiX />, link: "https://x.com/Prakriti_211" },
      { name: "Discord", icon: <FaDiscord />, link: "https://discord.com/users/751306489574195230" }
    ],
    about: [
      "AI & ML intern at Infosys and DRDO, with a strong focus on solving real-world problems using AI-powered solutions.",
      "I specialize in building AI systems for medical, legal, and smart transportation use cases, with hands-on experience in NLP, computer vision, and generative AI.",
      "Currently diving deep into LangChain, Retrieval-Augmented Generation (RAG), and the power of Large Language Models (LLMs)."
    ]
  },
  projects: [
    {
      name: "AI Legal Summarizer",
      timeline: "2025",
      description: "Developed an AI-powered web application that automates legal document analysis and summarization using modern LLMs and RAG.",
      github: "https://github.com/prakritea/AI--Legal-Summarizer-Assistant",
      tags: ["Python", "RAG", "LLM", "LangChain", "Typescript"]
    },
    {
      name: "AI-Medical-Imaging-Agent",
      timeline: "2025",
      description: "Built an AI-powered agent for medical imaging analysis that detects abnormalities and provides patient-friendly explanations.",
      github: "https://github.com/prakritea/AI-Medical-Imaging-Agent",
      tags: ["Python", "Streamlit", "Gemini 2.0", "Google AI Studio", "LLMs"]
    },
    {
      name: "AI-Agent Web Scraper",
      timeline: "2025",
      description: "Built an AI-powered agent for medical imaging analysis that detects abnormalities and provides patient-friendly explanations.",
      github: "https://github.com/prakritea/web_scraper-AI-Agent",
      tags: ["Python", "Streamlit", "Gemini 2.0", "Google AI Studio", "LLMs"]
    },
    {
      name: "Neural Style Transfer",
      timeline: "2025",
      description: "Built an AI-powered agent for medical imaging analysis that detects abnormalities and provides patient-friendly explanations.",
      github: "https://github.com/prakritea/Neural-Style-Transfer",
      tags: ["Python", "Streamlit", "Gemini 2.0", "Google AI Studio", "LLMs"]
    },
    {
      name: "Resume ATS Score Checker",
      timeline: "2025",
      description: "Built an AI-powered agent for medical imaging analysis that detects abnormalities and provides patient-friendly explanations.",
      github: "https://github.com/prakritea/Resume-ATS-Score-Checker",
      tags: ["Python", "Streamlit", "Gemini 2.0", "Google AI Studio", "LLMs"]
    },
    {
      name: "Malware Detection in PCs",
      timeline: "2025",
      description: "Built an AI-powered agent for medical imaging analysis that detects abnormalities and provides patient-friendly explanations.",
      github: "https://github.com/prakritea/Malware-Detection",
      tags: ["Python", "Streamlit", "Gemini 2.0", "Google AI Studio", "LLMs"]
    },
    {
      name: "Myers-Briggs Personality Type Identification",
      timeline: "2025",
      description: "Built an AI-powered agent for medical imaging analysis that detects abnormalities and provides patient-friendly explanations.",
      github: "https://github.com/prakritea/-Myers-Briggs-Personality-Type-Identification",
      tags: ["Python", "Streamlit", "Gemini 2.0", "Google AI Studio", "LLMs"]
    }
  ],
  skills: {
    "Languages": [
      { name: "Python", icon: <FaPython /> },
      { name: "Java", icon: <FaJava /> },
      { name: "C++", icon: null },
      { name: "SQL", icon: <FaDatabase /> }
    ],
    "AI & Machine Learning": [
      { name: "TensorFlow", icon: <SiTensorflow /> },
      { name: "Keras", icon: <SiKeras /> },
      { name: "OpenCV", icon: <SiOpencv /> },
      { name: "Scikit-learn", icon: <SiScikitlearn /> },
      { name: "Hugging Face", icon: <SiHuggingface /> },
      { name: "LangChain", icon: null }
    ],
    "Data Engineering": [
      { name: "Pandas", icon: <SiPandas /> },
      { name: "NumPy", icon: <SiNumpy /> },
      { name: "Plotly", icon: <SiPlotly /> }
    ],
    "Web & MLOps": [
      { name: "FastAPI", icon: <SiFastapi /> },
      { name: "Streamlit", icon: <SiStreamlit /> },
      { name: "React", icon: <SiReact /> },
      { name: "TailwindCSS", icon: <SiTailwindcss /> },
      { name: "Docker", icon: <FaDocker /> },
      { name: "Git", icon: <FaGitAlt /> },
      { name: "AWS", icon: <FaAws /> }
    ],
    "Tools": [
      { name: "VS Code", icon: null },
      { name: "Jupyter", icon: <SiJupyter /> },
      { name: "Postman", icon: <SiPostman /> }
    ]
  },
  experience: [
    {
      role: "Artificial Intelligence and Machine Learning Intern",
      company: "INFOSYS Springboard",
      timeline: "August 2025 – Present",
      location: "Remote, New Delhi",
      description: [
        "Collaborated with the Infosys team to scrape data of ANPR and ATCC systems and develop a solution for Smart Traffic Management.",
        "Gained hands-on experience in computer vision, data analysis, and intelligent transportation systems."
      ]
    },
    {
      role: "AI Intern",
      company: "DRDO, Ministry of Defence",
      timeline: "June 2025 – August 2025",
      location: "Vishwavidyalaya, New Delhi",
      description: [
        "Developed an AI-powered Legal Assistant that ingests court case PDFs, summarizes case content, and extracts key legal points using NLP + Retrieval-Augmented Generation (RAG) techniques.",
        "Built an end-to-end pipeline using LangChain, LLMs (FLAN-T5/GPT), and FAISS for vector search over legal document chunks."
      ]
    }
  ],
  education: [
    {
      degree: "Bachelor of Technology in Computer Science with Artificial Intelligence and Machine Learning (9.2 CGPA)",
      school: "Jagannath University",
      timeline: "2022 – 2026",
      location: "Delhi, India"
    }
  ],
  achievements: [
    "Best Open Source Award at Xccelerate Hackathon",
    "VibeHack 2025 Runner-Up",
    "Smart India Hackathon Round-1 Winner (2024, 2025)",
    "Ranked 5th in Coding Ninjas for DSA",
    "Contributor at GirlScript Summer",
    "Research Paper on Distance Calculations in Images (IEEE)",
    "7+ Pull Requests Merged"
  ],
  certifications: [
    "Machine Learning Specialization – DeepLearning.AI by Andrew Ng",
    "OCI 2024 Generative AI Certified Professional – Oracle"
  ]
};
