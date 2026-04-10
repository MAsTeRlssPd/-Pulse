# 🌿 SevaPulse (greentag)

> **Empowering Communities through AI-Driven Civic Engagement.**

SevaPulse is a cutting-edge civic platform designed to bridge the gap between citizens and municipal authorities in India. By leveraging AI, geospatial analytics, and real-time legal intelligence, SevaPulse automates issue reporting, classification, and escalation, ensuring that civic problems are resolved efficiently and transparently.

![SevaPulse Banner](https://img.shields.io/badge/Status-Active-emerald?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Stack-FastAPI%20%7C%20Next.js%20%7C%20PostgreSQL-blue?style=for-the-badge)

---

## ✨ Key Features

- 🎯 **AI Complaint Classification**: Automated sorting of civic issues using advanced NLP.
- 📍 **Geospatial Clustering**: Intelligent grouping of complaints to identify systemic infrastructure failures (DBSCAN).
- ⚖️ **Legal RAG Engine**: Real-time legal advice for citizens and authorities via Retrieval-Augmented Generation.
- 📢 **Dynamic Escalation**: Automated voice (Twilio) and digital escalation for unresolved issues.
- 🕰️ **Simulation Clock**: Real-time simulation (1 min = 1 day) for tracking RTI filings and protests.
- 🌍 **Multi-language Support**: Seamless toggle between Hindi and English for wider accessibility.

---

## 🏗️ Project Structure

This is a monorepo consisting of:

```text
greentag/
├── backend/    # FastAPI + Python service
├── frontend/   # Next.js 14 + Tailwind CSS dashboard
└── docker/     # Containerization configurations
```

---

## 🚀 Getting Started

### Prerequisites

- [Docker](https://www.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)

### Execution

To launch the entire platform (Backend, Frontend, and PostgreSQL):

```bash
docker-compose up --build
```

The application will be available at:
- **Frontend**: `http://localhost:3000`
- **Backend API**: `http://localhost:8000`

---

## 🛡️ Security

We take security seriously. Please do not commit any sensitive environment variables. Configuration should be handled via environment variables that were provided during deployment.

---

## 🤝 Contributing

We welcome contributions! Please see our [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/MAsTeRlssPd">Sarthak Tomar</a>
</p>
