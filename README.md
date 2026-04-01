# Outil I — Score de landing page

## Nom public
**"Ta landing page fait-elle vraiment son travail ?"**
Slug suggéré : `/outils/score-landing-page`

## Résumé
Grille d'auto-évaluation en 10 critères clés d'une landing page performante. Génère un score de 0 à 100 et une liste de quick wins priorisés par impact.

## Cible principale
Profil 1 — E-commerce en croissance
Profil 2 — Scale-up / PME B2B lead gen
Profil 4 — Marque DTC post-levée

## Douleur adressée
Les landing pages sont systématiquement le maillon faible des campagnes Ads — mais personne ne le mesure. Les agences gèrent les campagnes sans toucher aux pages. Les annonceurs ne savent pas par où commencer pour les améliorer.

## Accroche
> "Tes campagnes sont bien gérées. Mais ta landing page fait-elle son travail ?"

## Comment ça marche

### Format
Questionnaire en 10 questions fermées avec 3 réponses possibles : **Oui / Partiellement / Non**
Présentées en 3 blocs, avec une barre de progression.

---

**Bloc 1 — Message & clarté (4 questions)** — Impact fort sur conversion

| # | Question | Pourquoi ça compte |
|---|---|---|
| 1 | La headline répond-elle directement à l'intention de recherche de l'annonce ? | Message match = +30% de conversion en moyenne |
| 2 | La proposition de valeur est-elle visible sans scroller (above the fold) ? | 80% des visiteurs ne scrollent pas |
| 3 | Le CTA principal est-il unique et explicite (une seule action demandée) ? | Trop d'options = paralysie du choix |
| 4 | Le message de la page est-il cohérent avec le texte de l'annonce qui a amené le clic ? | Rupture de message = taux de rebond +40% |

**Bloc 2 — Confiance & preuve sociale (3 questions)** — Impact moyen sur conversion

| # | Question | Pourquoi ça compte |
|---|---|---|
| 5 | Y a-t-il des avis clients ou témoignages visibles sur la page ? | La preuve sociale augmente la conversion de 15 à 25% |
| 6 | Y a-t-il des éléments de réassurance (garantie, délais, certifications, paiement sécurisé) ? | Réduit l'anxiété d'achat |
| 7 | La page évite-t-elle les menus de navigation du site principal ? | Les menus créent des sorties non désirées |

**Bloc 3 — Technique & mobile (3 questions)** — Impact fort sur taux de rebond

| # | Question | Pourquoi ça compte |
|---|---|---|
| 8 | Le temps de chargement est-il inférieur à 3 secondes sur mobile ? | +1s de chargement = -7% de conversions |
| 9 | Le formulaire ou bouton d'achat est-il visible sans scroll sur mobile ? | 60%+ du trafic Ads est mobile |
| 10 | La page a-t-elle un seul objectif de conversion (pas de double CTA) ? | La clarté de l'objectif réduit la friction |

---

### Scoring
- **Oui** = 10 pts
- **Partiellement** = 5 pts
- **Non** = 0 pt
- Score total : 0 à 100

### Niveaux de résultat
| Score | Niveau | Message |
|---|---|---|
| 0–40 | 🔴 Critique | "Ta page perd probablement la majorité de tes visiteurs Ads" |
| 41–60 | 🟠 À améliorer | "Des gains importants sont accessibles rapidement" |
| 61–80 | 🟡 Solide | "Ta page est correcte, quelques optimisations pour aller plus loin" |
| 81–100 | 🟢 Excellente | "Ta page est bien optimisée — focus sur les campagnes maintenant" |

### Prioritisation des quick wins
Les critères sont pondérés par impact estimé sur la conversion :
- **Impact fort** (Bloc 1 : Q1, Q4 + Bloc 3 : Q8, Q9) → apparaissent en premier dans les recommandations
- **Impact moyen** (Bloc 2) → apparaissent en deuxième
- **Impact modéré** (Bloc 1 : Q2, Q3 + Bloc 3 : Q10) → apparaissent en dernier

Outputs recommandations : les 3 critères échoués avec le plus fort impact, avec une explication de 2 lignes chacun.

### Outputs
- Score global (grand format, couleur selon niveau)
- Niveau avec message contextuel
- Liste des 3 quick wins prioritaires avec explication et impact estimé
- Récapitulatif de tous les critères (✅ / ⚠️ / ❌)
- CTA

## UX & Copywriting

### Headline
> "Tes annonces sont cliquées. Mais ta page convainc-elle ?"

### Sous-titre
> "10 questions. 2 minutes. Un score sur 100 — et les 3 points à corriger en priorité."

### Formulation des questions
Tutoiement direct, conversationnel. Exemples :
- "Est-ce que ta headline répond directement à ce que l'utilisateur venait de chercher ?" (pas "La headline répond-elle...")
- "Est-ce qu'on voit ta proposition de valeur sans avoir à scroller ?"
- "Est-ce qu'il y a UNE seule action demandée sur la page ?"

### Option "Je ne sais pas"
= 0 pts, mais déclenche :
1. Un tooltip explicatif de 2 lignes
2. Une micro-ressource : "Comment vérifier ça en 30 secondes"

### Aha moment
Le score + la phrase d'impact : "Avec ce score, tu perds probablement X% de tes clics payants avant même qu'ils aient lu ta page." (X basé sur des données CRO connues : score < 40 → estimé ~60% de perte).

### Progression visuelle
Barre de progression en haut. Score partiel visible à chaque réponse (pas seulement à la fin).

### Règles UX
- Une question à la fois sur mobile
- Sur desktop : toutes visibles, réponses cliquables (pas de radio buttons natifs)
- Résultats inline, pas de redirection
- CTA texte : "Tu veux qu'on audite ta page en détail ? C'est offert."

## Edge cases
- Toutes les réponses = "Oui" → score 100, message "Ta page est excellente. Prochaine étape : optimiser tes campagnes."
- Toutes les réponses = "Non" → score 0, message d'urgence renforcé, CTA proéminent
- L'utilisateur ne sait pas répondre → ajouter une option "Je ne sais pas" = 0 pt avec tooltip explicatif

## Angle différenciant
Donne un langage commun entre le marketing et la direction pour parler de la performance des pages — sans jargon CRO. Actionnable immédiatement.

## Stack technique
- Vite + React
- CSS pur (pas de Tailwind — suivre la charte graphique Lutie)
- Calcul en temps réel via useState / useEffect
- Pas de backend, pas de routing (single component app)

## Design & UI
Respecter la charte graphique Lutie (`CHARTE_GRAPHIQUE_LUTIE.md`) :
- Barre de progression : couleur `#fcb800`
- Score affiché en grand (48px+) avec couleur selon niveau
- Quick wins : cards avec icône ❌ rouge et explication
- Résultats cohérents : icône ✅ et fond `#fff8e5`
- Questionnaire step-by-step sur mobile pour meilleure UX

## CTA
Texte : "Tu veux qu'on audite ta page en détail ?"
Destination : page de prise de contact / calendly Lutie

## Statut
- [ ] Maquette
- [ ] Développement
- [ ] Mise en ligne
