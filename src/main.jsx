import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  BrainCircuit,
  Check,
  Handshake,
  MessageCircle,
  Mic2,
  Network,
  PhoneCall,
  Play,
  ScrollText,
  Sparkles
} from "lucide-react";
import "./styles.css";

const A = "/assets/";

const reviews = [
  { src: A + "review-marco-hanna.png", alt: "Marco Hanna review" },
  { src: A + "review-training-group.png", alt: "Real estate sales training review" },
  { src: A + "review-nithiyanantham.png", alt: "Nithiyanantham review" },
  { src: A + "review-client-photo.png", alt: "Client review with photo" },
  { src: A + "review-safak-khan.png", alt: "Safak Khan review" },
  { src: A + "review-ahmed-galal.png", alt: "Ahmed Galal review" },
  { src: A + "review-likaichao.png", alt: "Likaichao Diallo review" }
];

const deliverables = [
  ["8 Private Coaching Sessions", "Focused one-to-one work on your pipeline, conversations, and sales performance.", PhoneCall],
  ["12 Month Resource Access", "Long-term access to the core training and implementation resources.", ScrollText],
  ["Direct WhatsApp Support", "Private support when live deals, questions, and objections arise.", MessageCircle],
  ["Review of 10 Real Client Calls", "Detailed feedback on real conversations, not generic roleplay.", Mic2],
  ["Negotiation Frameworks", "Practical structures for moving uncertain clients toward a decision.", Handshake],
  ["Objection Handling Playbooks", "Clear responses for the objections Dubai agents hear most often.", BrainCircuit],
  ["AI Productivity Systems", "Use AI to improve preparation, follow-up, and daily execution.", Sparkles],
  ["Industry Connections", "Build access to a stronger professional network in the Dubai market.", Network],
  ["6 Months Resource Access", "Additional resource access aligned with the current mentorship package.", Check]
];

function scrollToApplication() {
  document.getElementById("application")?.scrollIntoView({ behavior: "smooth" });
}

function ReviewTrack({ reverse = false }) {
  const doubled = [...reviews, ...reviews];
  return (
    <div className="marquee-shell">
      <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
        {doubled.map((review, index) => (
          <article className="review-card" key={`${review.src}-${index}`}>
            <img src={review.src} alt={review.alt} loading="lazy" />
          </article>
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <main>
      <section className="hero section">
        <div className="container hero-inner">
          <div className="eyebrow">PRIVATE MENTORSHIP · DUBAI</div>
          <h1>
            The Missing Skill Behind Every <em>7-Figure Real Estate Agent</em> in Dubai
          </h1>
          <p className="hero-copy">
            A private mentorship for Dubai real estate agents who want to close more deals,
            improve every client conversation, and build a serious long-term career in this market.
          </p>

          <div className="vsl-label">WATCH THE VIDEO BEFORE APPLYING</div>
          <button className="vsl-card" aria-label="Play video">
            <img src={A + "olga-vsl.webp"} alt="Olga Sinenko video preview" />
            <span className="play-button"><Play size={38} fill="currentColor" /></span>
            <span className="vsl-meta">OLGA SINENKO</span>
            <span className="vsl-length">PRIVATE MENTORSHIP</span>
          </button>

          <button className="primary-button" onClick={scrollToApplication}>
            Apply Now <ArrowRight size={19} />
          </button>
          <p className="microcopy">Limited number of agents accepted.</p>
        </div>
      </section>

      <section id="application" className="section compact application-section">
        <div className="container narrow">
          <div className="eyebrow">APPLICATION</div>
          <h2>See If You Qualify</h2>
          <p className="section-copy">
            This is an application, not an instant purchase. Olga works with a limited number
            of agents at a time to protect the quality of coaching.
          </p>
          <div className="typeform-frame">
            <img src={A + "typeform-mockup.png"} alt="Application form preview" />
          </div>
        </div>
      </section>

      <section className="section compact results-section">
        <div className="container">
          <div className="eyebrow">CLIENT RESULTS</div>
          <h2>Real Agents. Real Results.</h2>
          <p className="section-copy">
            Real outcomes from agents who applied Olga's sales systems in the market.
          </p>

          <article className="featured-case">
            <img src={A + "case-study-ekaterina.png"} alt="Ekaterina case study" />
          </article>
        </div>

        <div className="reviews-wrap">
          <ReviewTrack />
          <ReviewTrack reverse />
        </div>
      </section>

      <section className="section compact program-section">
        <div className="container">
          <div className="eyebrow">WHAT YOU GET</div>
          <h2>Your 8-Week Transformation</h2>
          <p className="section-copy">
            Learn Neuro-Emotional Influence and apply it directly to real client conversations.
          </p>

          <div className="deliverables-grid">
            {deliverables.map(([title, text, Icon]) => (
              <article className="deliverable" key={title}>
                <div className="icon-wrap"><Icon size={21} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section compact final-cta">
        <div className="container narrow">
          <div className="eyebrow">APPLY</div>
          <h2>Ready To Become One Of Dubai's Top Agents?</h2>
          <p className="section-copy">
            Apply now. If there is a fit, Olga will invite you to a private application call.
          </p>
          <button className="primary-button" onClick={scrollToApplication}>
            Apply For Coaching <ArrowRight size={19} />
          </button>
          <p className="microcopy">Limited number of agents accepted.</p>
        </div>
      </section>

      <footer>
        <div className="container footer-inner">
          <p>
            Results vary based on experience, effort, consistency, market conditions, and individual
            implementation. No earnings or income claims are guaranteed. This mentorship is intended
            for educational purposes only.
          </p>
          <p>© Olga Sinenko</p>
        </div>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
