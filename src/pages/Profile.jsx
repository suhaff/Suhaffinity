import { useParams } from "react-router-dom";
import { useEffect } from "react";

/* IMPORT IMAGES (VITE-SAFE) */
import numaanImg from "../assets/team/numaan.jpg";
import ibtismImg from "../assets/team/ibtismsuhaff.jpg";

/* ===============================
   TEAM DATA
   =============================== */
const members = {
  numaan: {
    name: "Numaan Suhaff",
    role: "Founder & CEO",
    image: numaanImg,
    intro:
      "Computer Science student and software engineer focused on scalable systems, AI-powered applications, and long-term architectures. I created this company with people with the same passion for building to build software that lasts.",
    about: [
      "Suhaffinity was founded through long nights, collaboration, and a shared belief that software should be built to last. I started this company with the intention of creating systems that scale not just technically, but philosophically — systems that can grow, adapt, and remain meaningful over time.",
      "My work emphasizes clean architecture, thoughtful abstractions, and intelligent systems that balance research with real-world usability."
    ],
    experience:
      "My experience spans AI research, full-stack development, distributed systems, and experimental software. I have built continual learning anomaly detection systems using Vision Transformers, real-time sentiment analysis APIs, collaborative platforms, and interactive narrative-driven applications.",
    passion:
      "I am deeply passionate about long-term thinking in software — designing systems that age gracefully, remain maintainable, and respect both users and engineers. I enjoy exploring the intersection between artificial intelligence, system design, and human-centered technology. I love to build and create things that push the boundaries of what's possible. If I were Icarus's engineer, I would have built him wings that could adjust to the altitude automatically.",
    links: {
      website: "https://numaansuhaff.xyz",
      linkedin: "https://www.linkedin.com/in/numaansuhaff",
      github: "https://github.com/suhaff",
      email: "mailto:numaansuhaff@suhaffinity.com"
    }
  },

  ibtism: {
    name: "Ibtism Gul",
    role: "Co-founder & CFO",
    image: ibtismImg,
    intro:
      "AI Engineer and Universiti Malaya graduate with a background in Artificial Intelligence and Machine Learning. I bring technical depth, industry experience, and a data-driven perspective to Suhaffinity's growth and financial strategy.",
    about: [
      "Ibtism Gul is an AI Engineer and a graduate of Universiti Malaya, where she completed her Bachelor's in Artificial Intelligence and Machine Learning. She combines engineering expertise with a structured, analytical approach to business and growth.",
      "At Suhaffinity, Ibtism contributes to both strategic leadership and financial direction, helping the company make sustainable decisions while keeping technology and long-term growth at the center."
    ],
    experience:
      "Her professional experience includes working with TELUS International, alongside her academic and technical background in artificial intelligence and machine learning. She brings experience from the AI engineering space and a strong understanding of data-driven problem solving.",
    passion:
      "I am passionate about using technology and disciplined decision-making to build companies that can grow sustainably. I believe strong financial strategy should work hand in hand with technical innovation, allowing ambitious ideas to become practical, scalable products.",
    links: {
      website: "https://ibtismsuhaff.xyz",
      linkedin: "https://www.linkedin.com/in/ibtismgul",
      github: "https://github.com/ibtismgul1"
    }
  }
};

/* ===============================
   PROFILE PAGE
   =============================== */
export default function Profile() {
  const { slug } = useParams();
  const member = members[slug];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!member) {
    return (
      <section className="member-page">
        <div className="member-container">
          <h1>Profile coming soon</h1>
        </div>
      </section>
    );
  }

  return (
    <section className="member-page">
      <div className="member-container">

        {/* HERO */}
        <div className="member-hero">
          <div className="member-photo-wrap">
            <img
              src={member.image}
              alt={member.name}
              className="member-photo"
            />
          </div>

          <div className="member-intro">
            <h1>{member.name}</h1>
            <h2>{member.role} — Suhaffinity</h2>
            <p>{member.intro}</p>
          </div>
        </div>

        {/* CONTENT */}
        <div className="member-content">

          <section>
            <h3>About</h3>
            {member.about.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </section>

          <section>
            <h3>Experience & Work</h3>
            <p>{member.experience}</p>
          </section>

          <section>
            <h3>Passion & Vision</h3>
            <p>{member.passion}</p>
          </section>

          <section className="member-links-section">
            <h3>Contact & Links</h3>
            <div className="member-links">
              {member.links.website && (
                <a href={member.links.website} target="_blank" rel="noreferrer">
                  Website
                </a>
              )}
              {member.links.linkedin && (
                <a href={member.links.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              )}
              {member.links.github && (
                <a href={member.links.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              )}
              {member.links.email && (
                <a href={member.links.email}>Email</a>
              )}
            </div>
          </section>

        </div>
      </div>
    </section>
  );
}

