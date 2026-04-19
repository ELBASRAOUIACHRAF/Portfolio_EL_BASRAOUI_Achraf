// src/data/projects.js

export const projects = [
  {
    id: 1,
    title: "Masked Face ID",
    description:
      "Système robuste d'identification de visages masqués combinant Deep Metric Learning et mécanismes d'attention spatiale pour extraire les traits discriminants des zones non masquées.",
    tech: ["PyTorch", "Deep Metric Learning", "Computer Vision", "Python", "OpenCV"],
    github: "https://github.com/ELBASRAOUIACHRAF/masked-face-id",
    demo: "",
    category: "AI/ML",
  },
  {
    id: 2,
    title: "Darija Summarization NLP",
    description:
      "Pipeline NLP dédié au dialecte marocain (Darija) pour la génération automatique de résumés concis. Fine-tuning de modèles Transformers avec prétraitement linguistique spécifique.",
    tech: ["Transformers", "HuggingFace", "NLP", "Python", "Pandas"],
    github: "https://github.com/ELBASRAOUIACHRAF/darija-summarization",
    demo: "",
    category: "AI/ML",
  },
  {
    id: 3,
    title: "Illegal Fishing Detection",
    description:
      "Détection de pêche illégale via flux AIS en temps réel avec ingénierie de 35 indicateurs croisés. Pipeline de détection d'anomalies par vote d'ensemble et visualisation interactive sur carte Folium.",
    tech: ["Python", "Isolation Forest", "LOF", "Folium", "Pandas", "IoT", "ML"],
    github: "https://github.com/ELBASRAOUIACHRAF/illegal-fishing-detection",
    demo: "",
    category: "Data Engineering",
  },
  {
    id: 4,
    title: "Big Data Lakehouse — Industrie 4.0",
    description:
      "Architecture Lakehouse complète pour l'Industrie 4.0. Pipeline ETL Big Data avec PySpark & Delta Lake pour l'ingestion ACID/Parquet de flux IoT. Restitution analytique via Spark SQL et Power BI.",
    tech: ["PySpark", "Delta Lake", "Hadoop", "Spark SQL", "Power BI", "Docker", "Parquet"],
    github: "https://github.com/ELBASRAOUIACHRAF/bigdata-lakehouse-industry40",
    demo: "",
    category: "Data Engineering",
  },
  {
    id: 5,
    title: "SalesIQ — Intelligence Commerciale",
    description:
      "Plateforme Full-Stack sécurisée (JWT) de gestion des ventes avec visualisation KPIs métier, modules ML (ARIMA, KNN) pour prévision des ventes et assistant IA intégré via LangChain.",
    tech: ["Spring Boot", "Angular", "PostgreSQL", "ARIMA", "KNN", "LangChain", "JWT"],
    github: "https://github.com/ELBASRAOUIACHRAF/salesiq-platform",
    demo: "https://salesiq-demo.vercel.app",
    category: "Full-Stack",
  },
  {
    id: 6,
    title: "OCP Gestion des Interventions",
    description:
      "Application web de gestion des interventions techniques pour le Groupe OCP. Stack React/Node.js/PostgreSQL avec chatbot intelligent FastAPI + LangChain + Gemini et tableaux de bord KPI en temps réel.",
    tech: ["React", "Node.js", "PostgreSQL", "FastAPI", "LangChain", "Gemini", "REST API"],
    github: "https://github.com/ELBASRAOUIACHRAF/ocp-interventions-manager",
    demo: "",
    category: "Full-Stack",
  },
];

export const categories = ["Tous", "Full-Stack", "Data Engineering", "AI/ML"];