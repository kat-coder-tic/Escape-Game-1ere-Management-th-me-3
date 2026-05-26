# 🎯 Escape Game Management STMG — Thème 3

**"Les Choix Stratégiques de l'Entreprise"**  
Application web éducative pour élèves de Première STMG

---

## 📋 Table des matières

1. [Présentation](#présentation)
2. [Déploiement rapide](#déploiement-rapide)
3. [Structure des fichiers](#structure-des-fichiers)
4. [Guide pédagogique](#guide-pédagogique)
5. [Architecture du jeu](#architecture-du-jeu)
6. [Personnalisation](#personnalisation)
7. [Dépannage](#dépannage)

---

## Présentation

L'Escape Game Management est une application web monopage (SPA) sans dépendances backend, conçue pour réviser et approfondir le **Thème 3 du programme de Management STMG** en classe de Première.

### Objectifs pédagogiques

- Maîtriser les stratégies de domaine (spécialisation, diversification, différenciation, domination par les coûts)
- Comprendre les modalités de développement stratégique (croissance interne/externe, fusion, acquisition, alliance)
- Utiliser les outils d'analyse stratégique (SWOT, BCG, DAS)
- Distinguer les types d'innovation (rupture vs incrémentale)
- Analyser des cas réels d'entreprises françaises et internationales

### Durée

**2 heures** (minuterie intégrée avec alertes à 1h, 30 min et 10 min)

---

## Déploiement rapide

### Option 1 — En local (sans connexion internet requise*)

```
1. Télécharger les 5 fichiers dans un même dossier :
   - index.html
   - styles.css
   - app.js
   - data.js
   - README.md

2. Double-cliquer sur index.html
   → Le jeu s'ouvre directement dans le navigateur
```

> *Connexion internet requise uniquement pour le chargement des polices Google Fonts (Inter + Space Grotesk). En réseau déconnecté, le navigateur utilisera ses polices système — le jeu reste entièrement fonctionnel.

### Option 2 — Sur un serveur web (ENT, Moodle, serveur lycée)

```bash
# Copier les 4 fichiers dans le répertoire web
cp index.html styles.css app.js data.js /var/www/html/escape-stmg/

# Accès via navigateur :
http://[ip-du-serveur]/escape-stmg/
```

### Option 3 — Via GitHub Pages (gratuit)

```bash
git init
git add .
git commit -m "Escape Game STMG"
git push origin main
# Activer GitHub Pages dans Settings > Pages
```

### Navigateurs compatibles

| Navigateur | Version minimum | Statut |
|------------|----------------|--------|
| Chrome | 90+ | ✅ Recommandé |
| Firefox | 88+ | ✅ Testé |
| Safari | 14+ | ✅ Testé |
| Edge | 90+ | ✅ Testé |

---

## Structure des fichiers

```
escape-stmg/
├── index.html      — Structure HTML complète (écrans, modales, HUD)
├── styles.css      — Design responsive, thème "mission secrète"
├── app.js          — Logique de jeu (timer, scoring, missions, sauvegarde)
├── data.js         — Base de données pédagogique (questions, cas, glossaire)
└── README.md       — Ce fichier
```

### Rôle de chaque fichier

**`data.js`** — Contient toutes les données modifiables :
- 15 questions de quiz (10 tirées aléatoirement)
- 8 entreprises pour le drag & drop
- 12 éléments SWOT Tesla
- 5 scénarios de jeu de rôle
- 16 cartes de memory
- 2 cas de simulation
- Questions sur le cas LVMH/Tiffany
- 18 définitions du glossaire
- Messages motivationnels

**`app.js`** — Logique principale :
- Gestion du timer et de la pause
- Système de sauvegarde (localStorage, auto toutes les 30s)
- Moteur de scoring et badges
- Initialisation de chaque mini-jeu
- Exports de résultats

---

## Guide pédagogique

### Avant la séance

**Prérequis élèves :**
- Avoir étudié en cours les notions du Thème 3
- Connaître les stratégies de domaine et modalités de développement
- Avoir le cours disponible (le jeu n'est pas un cours de découverte)

**Matériel :**
- 1 ordinateur ou tablette par élève (ou binômes)
- Connexion internet pour les polices (optionnel)
- Durée : 1 séance de 2h ou 2 × 1h

### Pendant la séance

**Mode individuel :**
- Chaque élève entre son prénom et sa classe
- La progression est sauvegardée automatiquement
- En cas de déconnexion, reprendre avec "Charger la sauvegarde"

**Mode binôme :**
- 2 élèves partagent un poste
- Recommander la discussion avant chaque réponse
- Le glossaire peut être utilisé librement (sans malus)

**Rôle du professeur :**
- Circuler et observer les stratégies de résolution
- Intervenir sur les missions bloquantes
- Rappeler les notions mal comprises en fin de séance

### Après la séance

**Exploitation pédagogique :**
1. Export des résultats (bouton "Exporter mes résultats" sur l'écran final)
2. Identifier les notions les moins maîtrisées (erreurs récurrentes)
3. Organiser une correction collective sur les missions les plus échouées
4. Proposer aux élèves de rejouer à la maison pour améliorer leur score

**Grille d'évaluation formative :**

| Score | Interprétation | Action recommandée |
|-------|---------------|-------------------|
| ≥ 85% | Excellent | Approfondissement et cas complexes |
| 65–84% | Satisfaisant | Révision ciblée des notions manquantes |
| 45–64% | À consolider | Relecture du cours + rejeu |
| < 45% | Insuffisant | Séance de remédiation nécessaire |

---

## Architecture du jeu

### Niveau 1 — Stratégies de domaine (seuil : 75%)

| Mission | Type | Notions | Points max |
|---------|------|---------|-----------|
| 1.1 Quiz | 10 QCM | Spécialisation, diversification, SWOT, BCG, DAS, innovation | 1000 |
| 1.2 Drag & Drop | Association | 8 entreprises → leur stratégie | 600 |
| 1.3 Puzzle SWOT | Placement | Forces/Faiblesses/Opportunités/Menaces de Tesla | 600 |
| 1.4 Jeu de rôle | Décision | 5 scénarios d'entreprises réelles | 750 |

**Code secret Niveau 1 :** `STRAT2024`

### Niveau 2 — Modalités de développement (seuil : 80%)

| Mission | Type | Notions | Points max |
|---------|------|---------|-----------|
| 2.1 Timeline | Ordre chronologique | Étapes croissance interne vs externe | 480 |
| 2.2 Memory | Appariement | 8 paires concepts/définitions | 640 + bonus |
| 2.3 Simulation | Décision | Choix croissance selon critères | 400 |
| 2.4 Cas LVMH | Analyse | Acquisition Tiffany, synergies | 450 |

**Code secret Niveau 2 :** `FUSION42`

### Mission Finale — Mots Croisés (seuil : 70%)

- Grille 15×15 avec 15 mots issus du Thème 3 complet
- 5 indices disponibles (révèlent une lettre chacun)
- Bonus temps intégré au score final

**Code de validation :** `MANAGER`

### Système de scoring

```
Points de base :
  Quiz : 100 pts/bonne réponse
  Drag & Drop : 75 pts/association correcte
  SWOT : 50 pts/élément correct
  Scénarios : 150 pts/bon choix
  Timeline : 80 pts/étape en ordre
  Memory : 80 pts/paire + bonus (-10 pts/tentative)
  Simulation : 200 pts/bonne décision
  Cas d'entreprise : 150 pts/bonne réponse

Bonus :
  Temps restant : 10 pts/minute restante

Malus :
  -50 pts par indice utilisé
```

### Badges

| Badge | Condition |
|-------|-----------|
| 📝 Quiz Master | Mission 1.1 ≥ 80% |
| 🎯 Stratégiste | Niveau 1 complété |
| 🔍 Sherlock | SWOT 100% correct |
| 👔 VP Stratégie | Jeu de rôle 5/5 |
| ⚡ Speed Runner | Terminer en < 1h30 |
| 🧠 Sans Filet | 0 indice utilisé |
| 🃏 Mémoire d'Éléphant | Memory en ≤ 16 tentatives |
| 🏆 Champion | Score ≥ 3000 pts |

---

## Personnalisation

### Modifier les questions du quiz (data.js)

```javascript
// Dans GAME_DATA.quiz_niveau1, ajouter un objet :
{
  id: "q16",
  question: "Votre question ici ?",
  options: ["Option A", "Option B", "Option C", "Option D"],
  correct: 0,  // index 0-3 de la bonne réponse
  explication: "Explication pédagogique de la bonne réponse."
}
```

### Modifier le timer

```javascript
// Dans app.js, ligne ~40 :
timeLeft: 7200,  // 7200 = 2h, 3600 = 1h, 5400 = 1h30
```

### Modifier les seuils de réussite

```javascript
// Dans app.js, fonction checkLevel1Completion() :
if (pct >= 75)   // Changer 75 en 50, 60, 80...

// Dans app.js, fonction checkLevel2Completion() :
if (pct >= 80)   // Changer 80 selon vos besoins
```

### Modifier les codes secrets

```javascript
// Dans data.js :
codes_secrets: {
  niveau1: "STRAT2024",   // Votre code
  niveau2: "FUSION42",    // Votre code
  final: "MANAGER"        // Votre code
}
```

### Ajouter une entreprise au Drag & Drop

```javascript
// Dans GAME_DATA.drag_drop_entreprises :
{
  id: "e9",
  entreprise: "Nom de l'entreprise",
  logo: "🔴",          // Emoji
  strategie: "Nom de la stratégie existante",
  indice: "Description courte"
}
```

### Personnaliser le SWOT

Changer l'entreprise du puzzle SWOT en modifiant `GAME_DATA.swot_elements` :
- `entreprise` : nom de l'entreprise
- `contexte` : description contextuelle
- `elements` : tableau des 12 éléments SWOT

---

## Dépannage

### Le jeu ne démarre pas

1. Vérifier que les 4 fichiers sont dans le **même dossier**
2. Ouvrir la **console du navigateur** (F12 > Console) et lire les erreurs
3. S'assurer que le navigateur autorise JavaScript (certains réseaux lycée bloquent JS)
4. Essayer un autre navigateur

### La sauvegarde ne fonctionne pas

- Le localStorage doit être activé (non disponible en mode navigation privée)
- Vérifier que le navigateur n'est pas configuré pour effacer les données à la fermeture
- En salle informatique : la sauvegarde peut être perdue entre les sessions si les profils sont réinitialisés

### Les sons ne fonctionnent pas

- Normal sur certains navigateurs qui bloquent l'audio avant interaction
- Les sons sont activés dès la première interaction avec le jeu
- Bouton 🔇 dans le HUD pour désactiver définitivement

### Le Drag & Drop ne fonctionne pas sur tablette

Sur tactile, utiliser le système **cliquer-puis-cliquer** :
1. Cliquer sur une entreprise pour la sélectionner (elle se surligne)
2. Cliquer sur la zone de destination

### Affichage incorrect sur petit écran

L'application est optimisée pour les écrans ≥ 768px (tablettes et ordinateurs). Sur smartphone, certains éléments peuvent être compressés. Pour une utilisation en classe, préférer les ordinateurs de bureau.

---

## Alignement programme officiel

**Thème 3 — Les choix stratégiques de l'entreprise**

| Notion officielle | Mission couverte |
|-------------------|-----------------|
| Les stratégies de domaine | 1.1, 1.2, 1.4 |
| La domination par les coûts | 1.1, 1.2 |
| La différenciation | 1.1, 1.2 |
| La spécialisation/diversification | 1.1, 1.2, 1.4 |
| L'intégration verticale/horizontale | 1.1, 1.3 |
| La matrice SWOT | 1.1, 1.3 |
| La matrice BCG | 1.1, Glossaire |
| Les DAS | 1.1, Glossaire |
| La croissance interne | 2.1, 2.3 |
| La croissance externe | 2.1, 2.3, 2.4 |
| Fusion et acquisition | 2.2, 2.4 |
| Alliance et partenariat | 2.2 |
| L'innovation de rupture/incrémentale | 1.1, Glossaire |
| Le business model | Glossaire |

---

## Informations techniques

- **Aucune dépendance backend** — fonctionne en pur HTML/CSS/JS
- **Aucune donnée transmise** — tout est local (localStorage)
- **RGPD** — aucune collecte de données personnelles, aucune connexion serveur
- **Taille totale** — environ 120 Ko (hors polices Google Fonts)
- **Chargement** — < 1 seconde en local

---

*Application développée pour la pédagogie STMG — Libre d'utilisation et de modification pour usage éducatif.*
