import type { Project } from "../types/portfolio";

export const dataProjects: Project[] = [
  {
    title: "Intelligent Document Summarization & QA System",
    description:
      "Developed an NLP pipeline using transformer models to generate summaries and answer context-aware queries from large documents.",
    tech: ["Python", "Transformers", "NLP"],
    github: "https://github.com/Manikanta-Bojja"
  },
  {
    title: "Metro Ridership Analysis & Visualization",
    description:
      "Performed end-to-end data analysis and built interactive dashboards to uncover peak usage patterns and congestion trends.",
    tech: ["Python", "Pandas", "Power BI"],
    github: "https://github.com/Manikanta-Bojja"
  },
  {
    title: "Real-Time Object Tracking System",
    description:
      "Implemented a computer vision pipeline using OpenCV and deep learning techniques to track objects in real-time video streams.",
    tech: ["Python", "OpenCV", "Deep Learning"],
    github: "https://github.com/Manikanta-Bojja"
  }
];

export const cyberProjects: Project[] = [
  {
    title: "ML-Based Network Intrusion Detection System",
    description:
      "Built an IDS using CICIDS2017 dataset (2.8M+ records), applying feature engineering and training ML models achieving 98%+ detection accuracy, with a Streamlit dashboard for real-time analysis.",
    tech: ["Python", "Scikit-learn", "XGBoost", "LSTM", "Streamlit"],
    github: "https://github.com/Manikanta-Bojja"
  },
  {
    title: "ReconX: Automated Reconnaissance Tool",
    description:
      "Developed a tool to automate reconnaissance by extracting subdomains, open ports, and service details for security assessment.",
    tech: ["Python", "Networking", "Cybersecurity"],
    github: "https://github.com/Manikanta-Bojja"
  }
];