import { useState, useMemo, useEffect, useRef } from "react"
import Lottie from "lottie-react"
import "./index.css"
import "./App.css"

function LottieBtn({ href, label }) {
  const [animData, setAnimData] = useState(null)
  const lottieRef = useRef(null)

  useEffect(() => {
    fetch("/lottie-btn.json")
      .then((r) => r.json())
      .then(setAnimData)
      .catch(() => {})
  }, [])

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn--primary lottie-btn"
      onMouseEnter={() => lottieRef.current?.play()}
      onMouseLeave={() => lottieRef.current?.stop()}
    >
      {animData && (
        <Lottie
          lottieRef={lottieRef}
          animationData={animData}
          autoplay={false}
          loop={true}
          style={{ width: 24, height: 24 }}
        />
      )}
      {label}
    </a>
  )
}

const QUESTIONS = [
  {
    id: 1,
    bloc: "Message & Clarté",
    text: "Est-ce que ta headline répond directement à ce que l'utilisateur venait de chercher ?",
    explanation:
      "Message match = +30% de conversion en moyenne. Si ta headline ne répond pas à l'intention de l'annonce, tu perds le visiteur dès la première ligne.",
    priority: 1,
  },
  {
    id: 2,
    bloc: "Message & Clarté",
    text: "Est-ce qu'on voit ta proposition de valeur sans avoir à scroller ?",
    explanation:
      "80% des visiteurs ne scrollent pas. Ta proposition de valeur doit être visible immédiatement.",
    priority: 5,
  },
  {
    id: 3,
    bloc: "Message & Clarté",
    text: "Est-ce qu'il y a UNE seule action demandée sur la page ?",
    explanation: "Trop d'options crée la paralysie du choix. Un seul CTA = plus de clics.",
    priority: 6,
  },
  {
    id: 4,
    bloc: "Message & Clarté",
    text: "Le message de ta page est-il cohérent avec le texte de l'annonce qui a amené le clic ?",
    explanation:
      "Rupture de message = taux de rebond +40%. L'utilisateur doit retrouver ce que l'annonce lui a promis.",
    priority: 2,
  },
  {
    id: 5,
    bloc: "Confiance & preuve sociale",
    text: "Est-ce qu'il y a des avis clients ou témoignages visibles sur la page ?",
    explanation: "La preuve sociale augmente la conversion de 15 à 25%.",
    priority: 7,
  },
  {
    id: 6,
    bloc: "Confiance & preuve sociale",
    text: "Est-ce qu'il y a des éléments de réassurance (garantie, délais, certifications) ?",
    explanation: "Les éléments de réassurance réduisent l'anxiété d'achat.",
    priority: 8,
  },
  {
    id: 7,
    bloc: "Confiance & preuve sociale",
    text: "La page évite-t-elle les menus de navigation du site principal ?",
    explanation: "Les menus de navigation créent des sorties non désirées.",
    priority: 9,
  },
  {
    id: 8,
    bloc: "Technique & Mobile",
    text: "Ton site charge en moins de 3 secondes sur mobile ?",
    explanation:
      "+1s de chargement = -7% de conversions. La vitesse est un facteur de conversion direct.",
    priority: 3,
  },
  {
    id: 9,
    bloc: "Technique & Mobile",
    text: "Le bouton ou formulaire principal est-il visible sans scroll sur mobile ?",
    explanation: "60%+ du trafic Ads est mobile. Le CTA doit être visible immédiatement.",
    priority: 4,
  },
  {
    id: 10,
    bloc: "Technique & Mobile",
    text: "La page a-t-elle un seul objectif de conversion ?",
    explanation: "La clarté de l'objectif réduit la friction à la conversion.",
    priority: 10,
  },
]

const BLOCS = ["Message & Clarté", "Confiance & preuve sociale", "Technique & Mobile"]

const SCORE_LEVELS = [
  {
    min: 0,
    max: 40,
    emoji: "🔴",
    color: "#e74c3c",
    bgColor: "#fdf2f2",
    borderColor: "#f5c6c6",
    label: "Ta page perd probablement la majorité de tes visiteurs Ads",
  },
  {
    min: 41,
    max: 60,
    emoji: "🟠",
    color: "#e67e22",
    bgColor: "#fef6ee",
    borderColor: "#f9d5b0",
    label: "Des gains importants sont accessibles rapidement",
  },
  {
    min: 61,
    max: 80,
    emoji: "🟡",
    color: "#f39c12",
    bgColor: "#fefde6",
    borderColor: "#fceebb",
    label: "Ta page est correcte, quelques optimisations pour aller plus loin",
  },
  {
    min: 81,
    max: 100,
    emoji: "🟢",
    color: "#10b981",
    bgColor: "#f0fdf9",
    borderColor: "#a7f3d0",
    label: "Ta page est bien optimisée — focus sur les campagnes maintenant",
  },
]

function getLevel(score) {
  return SCORE_LEVELS.find((l) => score >= l.min && score <= l.max) || SCORE_LEVELS[0]
}

const OPTION_POINTS = { oui: 10, partiellement: 5, non: 0 }

export default function App() {
  const [answers, setAnswers] = useState({}) // { [id]: 'oui' | 'partiellement' | 'non' | null }

  const answeredCount = Object.keys(answers).filter((k) => answers[k] !== null && answers[k] !== undefined).length
  const totalQuestions = QUESTIONS.length
  const progressPct = (answeredCount / totalQuestions) * 100

  const score = useMemo(() => {
    return QUESTIONS.reduce((sum, q) => {
      const ans = answers[q.id]
      if (!ans) return sum
      return sum + (OPTION_POINTS[ans] ?? 0)
    }, 0)
  }, [answers])

  const allAnswered = answeredCount === totalQuestions

  const level = useMemo(() => (allAnswered ? getLevel(score) : null), [score, allAnswered])

  const quickWins = useMemo(() => {
    if (!allAnswered) return []
    // Questions with non-perfect answers, sorted by priority
    const failed = QUESTIONS.filter((q) => {
      const ans = answers[q.id]
      return ans === "non" || ans === "partiellement"
    }).sort((a, b) => a.priority - b.priority)
    return failed
  }, [answers, allAnswered])

  const setAnswer = (qId, value) => {
    setAnswers((prev) => ({ ...prev, [qId]: value }))
  }

  return (
    <div className="tool-wrapper">
      <div className="grain-overlay" />
      <div className="tool-container">

        {/* Header */}
        <header className="tool-header">
          <a href="https://lutie.webflow.io" target="_blank" rel="noopener noreferrer">
            <img
              src="https://cdn.prod.website-files.com/68b6be52d4cf251987cb0b82/68b7ba9e3b082f85f53e7e3e_lutie-logo.svg"
              alt="Lutie"
              height="32"
            />
          </a>
        </header>

        {/* Hero */}
        <div className="hero-section">
          <h1 className="hero-title">
            Tes annonces sont cliquées.{" "}
            <span className="highlight">Mais ta page convainc-elle ?</span>
          </h1>
          <p className="hero-subtitle">
            10 questions. 2 minutes. Un score sur 100 — et tous les points à corriger en priorité.
          </p>
        </div>

        {/* Progress bar */}
        <div className="progress-section">
          <div className="progress-header">
            <span className="progress-label">{answeredCount} / {totalQuestions} questions répondues</span>
            {allAnswered && <span className="progress-done">Terminé ✓</span>}
          </div>
          <div className="progress-bar-track">
            <div
              className="progress-bar-fill"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Questions */}
        <div className="questions-wrapper">
          {BLOCS.map((bloc) => {
            const blocQuestions = QUESTIONS.filter((q) => q.bloc === bloc)
            return (
              <div key={bloc} className="bloc-section">
                <div className="bloc-header">
                  <h3 className="bloc-title">{bloc}</h3>
                  <span className="bloc-count">
                    {blocQuestions.filter((q) => answers[q.id]).length}/{blocQuestions.length}
                  </span>
                </div>

                <div className="questions-list">
                  {blocQuestions.map((q) => {
                    const ans = answers[q.id]
                    return (
                      <div
                        key={q.id}
                        className={`question-card ${ans ? "question-card--answered" : ""}`}
                      >
                        <div className="question-number">Q{q.id}</div>
                        <div className="question-content">
                          <p className="question-text">{q.text}</p>
                          <div className="answer-options">
                            {["oui", "partiellement", "non"].map((opt) => (
                              <button
                                key={opt}
                                className={`answer-btn answer-btn--${opt} ${ans === opt ? "selected" : ""}`}
                                onClick={() => setAnswer(q.id, opt)}
                              >
                                {opt === "oui" && "✓ Oui"}
                                {opt === "partiellement" && "~ Partiellement"}
                                {opt === "non" && "✗ Non"}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Live partial score */}
        {answeredCount > 0 && !allAnswered && (
          <div className="partial-score-banner">
            <span className="partial-score-label">Score en cours</span>
            <span className="partial-score-value">{score} pts</span>
            <span className="partial-score-note">sur {answeredCount * 10} pts possibles jusqu'ici</span>
          </div>
        )}

        {/* Results — shown only when all answered */}
        {allAnswered && level && (
          <div className="results-section">
            <div className="divider" />

            {/* Score */}
            <div
              className="score-card"
              style={{
                background: level.bgColor,
                border: `2px solid ${level.borderColor}`,
              }}
            >
              <div className="score-emoji">{level.emoji}</div>
              <div className="score-display">
                <span className="score-number" style={{ color: level.color }}>{score}</span>
                <span className="score-max">/100</span>
              </div>
              <p className="score-label" style={{ color: level.color }}>{level.label}</p>
            </div>

            {/* Quick Wins */}
            {quickWins.length > 0 && (
              <div className="quickwins-section">
                <h3 className="quickwins-title">
                  {quickWins.length === 1
                    ? "1 point à corriger en priorité"
                    : `Les ${quickWins.length} points à corriger en priorité`}
                </h3>
                <div className="quickwins-list">
                  {quickWins.map((q, i) => {
                    const ans = answers[q.id]
                    return (
                      <div key={q.id} className="quickwin-card">
                        <div className="quickwin-rank">#{i + 1}</div>
                        <div className="quickwin-content">
                          <div className="quickwin-header">
                            <span className="quickwin-q">Q{q.id}</span>
                            <span
                              className={`quickwin-badge ${ans === "non" ? "badge--fail" : "badge--partial"}`}
                            >
                              {ans === "non" ? "Non" : "Partiellement"}
                            </span>
                          </div>
                          <p className="quickwin-question">{q.text}</p>
                          <p className="quickwin-explanation">{q.explanation}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {quickWins.length === 0 && (
              <div className="card card--highlight perfect-card">
                <p>🎉 Excellent ! Ta page répond à tous les critères. Concentre-toi maintenant sur l'optimisation de tes campagnes Ads.</p>
              </div>
            )}

            {/* CTA */}
            <div className="cta-section">
              <p className="cta-question">Tu veux qu'on audite ta page en détail ?</p>
              <LottieBtn
                href="https://lutie.webflow.io/contact"
                label="Demander un audit →"
              />
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="tool-footer">
          <a href="https://lutie.webflow.io" target="_blank" rel="noopener noreferrer">Lutie</a>
          {" "}— Agence Google Ads &amp; Meta Ads
        </footer>
      </div>
    </div>
  )
}
