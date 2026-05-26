// ============================================================
// DATA.JS - Base de données complète du contenu pédagogique
// Escape Game Management STMG - Thème 3
// ============================================================

const GAME_DATA = {

  // ============================================================
  // GLOSSAIRE
  // ============================================================
  glossaire: [
    {
      id: "specialisation",
      terme: "Stratégie de spécialisation",
      categorie: "Stratégies de domaine",
      definition: "L'entreprise concentre ses ressources et compétences sur un seul domaine d'activité stratégique (DAS) pour y atteindre l'excellence et devenir leader.",
      exemple: "Michelin se spécialise dans les pneumatiques et ne fabrique que des pneus.",
      motsClés: ["DAS unique", "excellence", "concentration", "savoir-faire"]
    },
    {
      id: "diversification",
      terme: "Stratégie de diversification",
      categorie: "Stratégies de domaine",
      definition: "L'entreprise développe de nouveaux produits ou services dans de nouveaux marchés, différents de son activité principale.",
      exemple: "Virgin est présent dans la musique, les compagnies aériennes, les télécoms et les voyages spatiaux.",
      motsClés: ["nouveaux marchés", "nouveaux produits", "expansion", "risque partagé"]
    },
    {
      id: "domination_couts",
      terme: "Domination par les coûts",
      categorie: "Stratégies concurrentielles",
      definition: "Stratégie visant à produire à un coût inférieur à celui des concurrents pour proposer des prix plus bas ou dégager une marge plus élevée.",
      exemple: "Lidl et Aldi pratiquent une domination par les coûts dans la grande distribution.",
      motsClés: ["prix bas", "économies d'échelle", "productivité", "volume"]
    },
    {
      id: "differenciation",
      terme: "Stratégie de différenciation",
      categorie: "Stratégies concurrentielles",
      definition: "L'entreprise propose une offre perçue comme unique par les clients, justifiant un prix premium. Peut être vers le haut (luxe) ou vers le bas (épuration).",
      exemple: "Apple différencie ses produits par le design et l'écosystème. Primark par le bas prix extrême.",
      motsClés: ["valeur perçue", "unicité", "premium", "avantage concurrentiel"]
    },
    {
      id: "croissance_interne",
      terme: "Croissance interne (organique)",
      categorie: "Modalités de développement",
      definition: "L'entreprise se développe en utilisant ses propres ressources : recrutement, investissement en R&D, création de nouvelles capacités de production.",
      exemple: "Zara ouvre de nouveaux magasins chaque année avec ses propres fonds.",
      motsClés: ["autofinancement", "autonomie", "progressif", "maîtrise"]
    },
    {
      id: "croissance_externe",
      terme: "Croissance externe",
      categorie: "Modalités de développement",
      definition: "L'entreprise se développe en rachetant ou en s'associant avec d'autres entreprises pour acquérir rapidement des ressources, marchés ou compétences.",
      exemple: "LVMH rachète régulièrement des marques de luxe (Tiffany, Bulgari, Dior).",
      motsClés: ["acquisition", "fusion", "rapidité", "synergies"]
    },
    {
      id: "fusion",
      terme: "Fusion",
      categorie: "Modalités de développement",
      definition: "Deux entreprises se regroupent pour n'en former qu'une seule. Peut être une fusion-absorption (une absorbe l'autre) ou une fusion par création d'une nouvelle entité.",
      exemple: "PSA et FCA ont fusionné pour créer Stellantis en 2021.",
      motsClés: ["regroupement", "nouvelle entité", "synergies", "complémentarité"]
    },
    {
      id: "acquisition",
      terme: "Acquisition / Rachat",
      categorie: "Modalités de développement",
      definition: "Une entreprise prend le contrôle d'une autre en rachetant tout ou partie de son capital. L'entreprise rachetée peut conserver son identité.",
      exemple: "Google a racheté YouTube en 2006 pour 1,65 milliard de dollars.",
      motsClés: ["prise de contrôle", "capital", "OPA", "rachat"]
    },
    {
      id: "alliance",
      terme: "Alliance stratégique",
      categorie: "Modalités de développement",
      definition: "Accord de coopération entre des entreprises concurrentes ou complémentaires pour atteindre un objectif commun tout en restant indépendantes.",
      exemple: "Airbus est né d'une alliance entre Aérospatiale (France), DASA (Allemagne) et CASA (Espagne).",
      motsClés: ["coopération", "indépendance", "objectif commun", "complémentarité"]
    },
    {
      id: "partenariat",
      terme: "Partenariat / Accord de coopération",
      categorie: "Modalités de développement",
      definition: "Accord entre entreprises non concurrentes pour collaborer sur un projet spécifique (R&D, distribution, production) sans fusion ni prise de contrôle.",
      exemple: "Renault et Nissan forment un partenariat stratégique depuis 1999.",
      motsClés: ["collaboration", "accord", "non-concurrent", "projet commun"]
    },
    {
      id: "innovation_rupture",
      terme: "Innovation de rupture",
      categorie: "Innovation et stratégie",
      definition: "Innovation qui remet en cause profondément les pratiques existantes, crée de nouveaux marchés et peut éliminer des acteurs établis.",
      exemple: "Uber a provoqué une rupture dans le transport de personnes, Airbnb dans l'hôtellerie.",
      motsClés: ["disruption", "nouveau marché", "transformation", "technologie"]
    },
    {
      id: "innovation_incrementale",
      terme: "Innovation incrémentale",
      categorie: "Innovation et stratégie",
      definition: "Amélioration progressive d'un produit, service ou processus existant sans remettre en cause le modèle global.",
      exemple: "Apple améliore chaque année son iPhone avec de nouvelles fonctionnalités (meilleur appareil photo, nouvelle puce).",
      motsClés: ["amélioration", "progressif", "existant", "continu"]
    },
    {
      id: "business_model",
      terme: "Business Model (Modèle économique)",
      categorie: "Modèles et outils",
      definition: "Façon dont une entreprise crée, délivre et capture de la valeur. Décrit comment elle génère des revenus et satisfait ses clients.",
      exemple: "Le modèle freemium de Spotify : gratuit avec pub ou premium payant sans pub.",
      motsClés: ["création de valeur", "revenus", "proposition de valeur", "freemium"]
    },
    {
      id: "swot",
      terme: "Matrice SWOT",
      categorie: "Outils d'analyse",
      definition: "Outil d'analyse stratégique identifiant les Forces (Strengths), Faiblesses (Weaknesses) internes et les Opportunités (Opportunities), Menaces (Threats) externes.",
      exemple: "Tesla : Force = technologie batterie ; Faiblesse = capacité de production limitée ; Opportunité = marché VE en expansion ; Menace = concurrents chinois.",
      motsClés: ["diagnostic", "interne", "externe", "forces", "faiblesses", "opportunités", "menaces"]
    },
    {
      id: "bcg",
      terme: "Matrice BCG",
      categorie: "Outils d'analyse",
      definition: "Outil d'analyse du portefeuille d'activités d'une entreprise selon la part de marché relative et le taux de croissance du marché. 4 catégories : Vaches à lait, Vedettes, Dilemmes, Poids morts.",
      exemple: "Pour Danone : Evian = Vache à lait (fort PDM, marché stable) ; eaux aromatisées = Dilemme (faible PDM, marché croissant).",
      motsClés: ["portefeuille", "part de marché", "croissance", "vache à lait", "vedette"]
    },
    {
      id: "das",
      terme: "DAS - Domaine d'Activité Stratégique",
      categorie: "Modèles et outils",
      definition: "Sous-ensemble d'activités d'une entreprise ayant les mêmes facteurs clés de succès, les mêmes concurrents et pouvant faire l'objet d'une stratégie autonome.",
      exemple: "Bouygues a plusieurs DAS : télécoms (Bouygues Telecom), construction (Bouygues Construction), médias (TF1).",
      motsClés: ["segmentation", "activité", "concurrence", "autonomie stratégique"]
    },
    {
      id: "integration_verticale",
      terme: "Intégration verticale",
      categorie: "Stratégies de domaine",
      definition: "L'entreprise intègre des activités situées en amont (fournisseurs) ou en aval (distributeurs) de son activité principale dans sa chaîne de valeur.",
      exemple: "Zara contrôle toute sa chaîne : conception, fabrication (en partie), logistique, distribution dans ses propres magasins.",
      motsClés: ["amont", "aval", "chaîne de valeur", "contrôle", "indépendance"]
    },
    {
      id: "integration_horizontale",
      terme: "Intégration horizontale",
      categorie: "Stratégies de domaine",
      definition: "L'entreprise rachète ou s'associe avec des concurrents directs opérant au même niveau de la chaîne de valeur pour accroître sa part de marché.",
      exemple: "Carrefour a racheté Dia en Espagne pour augmenter sa part de marché dans la distribution.",
      motsClés: ["concurrents", "même niveau", "part de marché", "consolidation"]
    }
  ],

  // ============================================================
  // NIVEAU 1 - MISSION 1.1 : Quiz stratégies de domaine
  // ============================================================
  quiz_niveau1: [
    {
      id: "q1",
      question: "Michelin concentre toutes ses ressources sur la fabrication de pneumatiques depuis 130 ans. Quelle stratégie adopte-t-elle ?",
      options: ["Diversification liée", "Spécialisation", "Différenciation vers le haut", "Intégration horizontale"],
      correct: 1,
      explication: "Michelin adopte une stratégie de spécialisation : elle concentre l'ensemble de ses ressources et compétences sur un seul DAS (les pneumatiques) pour y devenir leader mondial."
    },
    {
      id: "q2",
      question: "LVMH possède des marques dans le luxe (Louis Vuitton), les cosmétiques (Parfums Christian Dior), les vins (Moët & Chandon) et la distribution (Sephora). C'est une stratégie de :",
      options: ["Spécialisation", "Domination par les coûts", "Diversification conglomérale", "Diversification liée"],
      correct: 3,
      explication: "Il s'agit d'une diversification liée car toutes les activités de LVMH partagent un savoir-faire commun autour du luxe et de l'excellence, même si elles sont dans des secteurs différents."
    },
    {
      id: "q3",
      question: "Lidl propose des prix très bas grâce à des gammes réduites, des marques propres et des magasins sans fioriture. Quelle est sa stratégie concurrentielle ?",
      options: ["Différenciation vers le haut", "Spécialisation", "Domination par les coûts", "Alliance stratégique"],
      correct: 2,
      explication: "Lidl pratique la domination par les coûts : en réduisant au maximum ses coûts (peu de références, peu de personnel, logistique efficace), il peut vendre moins cher que ses concurrents."
    },
    {
      id: "q4",
      question: "Apple vend ses iPhone à des prix élevés (>1000€) en misant sur le design, l'écosystème et l'image de marque. C'est :",
      options: ["Domination par les coûts", "Différenciation vers le haut", "Diversification conglomérale", "Spécialisation pure"],
      correct: 1,
      explication: "Apple pratique une différenciation vers le haut (ou 'premium') : ses produits sont perçus comme supérieurs et justifient un prix élevé. Les clients acceptent de payer plus pour la valeur perçue."
    },
    {
      id: "q5",
      question: "Une entreprise qui analyse ses Forces, Faiblesses, Opportunités et Menaces utilise :",
      options: ["La matrice BCG", "Le business model canvas", "La matrice SWOT", "L'analyse PESTEL"],
      correct: 2,
      explication: "La matrice SWOT (Strengths, Weaknesses, Opportunities, Threats) est l'outil de diagnostic stratégique qui analyse à la fois l'environnement interne (forces/faiblesses) et externe (opportunités/menaces)."
    },
    {
      id: "q6",
      question: "Dans la matrice BCG, une activité avec une forte part de marché relative dans un secteur en faible croissance est appelée :",
      options: ["Vedette (star)", "Dilemme (question mark)", "Poids mort (dog)", "Vache à lait (cash cow)"],
      correct: 3,
      explication: "La 'Vache à lait' est une activité mature (faible croissance) où l'entreprise est leader (forte PDM). Elle génère beaucoup de liquidités avec peu d'investissements nécessaires."
    },
    {
      id: "q7",
      question: "Bouygues est présent dans la téléphonie, la construction et les médias (TF1). Chacune de ces activités constitue :",
      options: ["Un business model", "Un DAS (Domaine d'Activité Stratégique)", "Une alliance stratégique", "Une fusion-acquisition"],
      correct: 1,
      explication: "Chaque activité distincte avec ses propres concurrents, clients et facteurs clés de succès constitue un DAS. Bouygues gère donc un portefeuille de plusieurs DAS."
    },
    {
      id: "q8",
      question: "Zara contrôle sa propre production, sa logistique et ses magasins. Cette maîtrise de l'ensemble de la chaîne de valeur s'appelle :",
      options: ["Diversification liée", "Alliance horizontale", "Intégration verticale", "Externalisation"],
      correct: 2,
      explication: "L'intégration verticale consiste à contrôler plusieurs étapes de la chaîne de valeur, en amont (production) et/ou en aval (distribution). Cela permet à Zara d'être très réactif (2 semaines du dessin au magasin)."
    },
    {
      id: "q9",
      question: "Une entreprise propose un service de base gratuit et des fonctionnalités premium payantes. Ce modèle économique s'appelle :",
      options: ["Abonnement", "Freemium", "Commission", "Franchise"],
      correct: 1,
      explication: "Le modèle freemium (free + premium) propose une version gratuite pour attirer les utilisateurs, puis les incite à passer à une version payante avec plus de fonctionnalités. Exemple : Spotify, LinkedIn."
    },
    {
      id: "q10",
      question: "Airbnb a transformé l'industrie hôtelière en permettant à des particuliers de louer leurs logements. C'est un exemple d'innovation :",
      options: ["Incrémentale", "De procédé", "De rupture (disruptive)", "Organisationnelle"],
      correct: 2,
      explication: "L'innovation de rupture (ou disruptive) remet en cause profondément un secteur existant en proposant une offre radicalement différente qui crée de nouveaux marchés. Airbnb a bouleversé l'hôtellerie traditionnelle."
    },
    {
      id: "q11",
      question: "Carrefour rachète une chaîne de supermarchés espagnole pour augmenter sa part de marché en Espagne. C'est une intégration :",
      options: ["Verticale amont", "Verticale aval", "Horizontale", "Diagonale"],
      correct: 2,
      explication: "L'intégration horizontale consiste à racheter un concurrent direct opérant au même niveau de la chaîne de valeur. Ici, deux distributeurs au même niveau = intégration horizontale."
    },
    {
      id: "q12",
      question: "iPhone 14 vs iPhone 15 : Apple améliore progressivement son smartphone avec une meilleure caméra et une puce plus rapide. C'est une innovation :",
      options: ["De rupture", "Incrémentale", "Radicale", "De business model"],
      correct: 1,
      explication: "L'innovation incrémentale consiste à améliorer progressivement un produit ou service existant sans révolution fondamentale. Les mises à jour annuelles de l'iPhone en sont l'exemple parfait."
    },
    {
      id: "q13",
      question: "Dans la matrice SWOT, la concurrence des marques chinoises comme BYD pour les constructeurs automobiles français représente :",
      options: ["Une force", "Une faiblesse", "Une opportunité", "Une menace"],
      correct: 3,
      explication: "Les éléments externes défavorables à l'entreprise constituent des MENACES dans la matrice SWOT. La concurrence de nouveaux acteurs puissants comme BYD est une menace pour Renault et Stellantis."
    },
    {
      id: "q14",
      question: "Une entreprise qui décide de se recentrer sur son cœur de métier et cède ses activités annexes adopte une stratégie de :",
      options: ["Diversification", "Spécialisation (recentrage)", "Intégration verticale", "Croissance externe"],
      correct: 1,
      explication: "Le recentrage sur le cœur de métier est une forme de stratégie de spécialisation. L'entreprise abandonne les activités qui ne correspondent pas à ses compétences distinctives pour se concentrer sur ce qu'elle fait le mieux."
    },
    {
      id: "q15",
      question: "Virgin Atlantic (aviation), Virgin Mobile (téléphonie) et Virgin Galactic (tourisme spatial) appartiennent à Virgin. Quelle stratégie ?",
      options: ["Spécialisation totale", "Intégration verticale", "Diversification conglomérale", "Alliance stratégique"],
      correct: 2,
      explication: "La diversification conglomérale (ou non liée) : les activités n'ont aucun lien entre elles (aviation, téléphonie, spatial). Virgin utilise uniquement sa marque forte comme lien entre ces activités très différentes."
    }
  ],

  // ============================================================
  // NIVEAU 1 - MISSION 1.2 : Associer entreprises / stratégies
  // ============================================================
  drag_drop_entreprises: [
    { id: "e1", entreprise: "Michelin", logo: "🔵", strategie: "Spécialisation", indice: "Leader mondial des pneumatiques depuis 1889" },
    { id: "e2", entreprise: "Lidl", logo: "🟡", strategie: "Domination par les coûts", indice: "Supermarchés discount allemands" },
    { id: "e3", entreprise: "Hermès", logo: "🟠", strategie: "Différenciation vers le haut", indice: "Sacs Kelly et Birkin, liste d'attente de plusieurs années" },
    { id: "e4", entreprise: "LVMH", logo: "🟣", strategie: "Diversification liée", indice: "80+ marques de luxe dans plusieurs secteurs" },
    { id: "e5", entreprise: "Zara (Inditex)", logo: "⚫", strategie: "Intégration verticale", indice: "Contrôle toute la chaîne : dessin → magasin en 2 semaines" },
    { id: "e6", entreprise: "Bouygues", logo: "🟢", strategie: "Diversification conglomérale", indice: "Télécoms + BTP + Médias = activités sans lien" },
    { id: "e7", entreprise: "Airbnb", logo: "🔴", strategie: "Innovation de rupture", indice: "A transformé l'industrie hôtelière en 10 ans" },
    { id: "e8", entreprise: "Carrefour", logo: "🔵", strategie: "Intégration horizontale", indice: "A racheté de nombreuses enseignes concurrentes" }
  ],

  // ============================================================
  // NIVEAU 1 - MISSION 1.3 : Éléments SWOT à placer
  // ============================================================
  swot_elements: {
    entreprise: "Tesla",
    contexte: "Tesla est un constructeur américain de véhicules électriques fondé par Elon Musk. Placez chaque élément dans la bonne case de la matrice SWOT.",
    elements: [
      { id: "s1", texte: "Technologie de batterie la plus avancée du marché", categorie: "Force", icone: "⚡" },
      { id: "s2", texte: "Marque forte et communauté de fans très engagée", categorie: "Force", icone: "⭐" },
      { id: "s3", texte: "Réseau de Superchargeurs mondial exclusif", categorie: "Force", icone: "🔌" },
      { id: "s4", texte: "Capacité de production encore limitée (vs Toyota/VW)", categorie: "Faiblesse", icone: "🏭" },
      { id: "s5", texte: "Dépendance à Elon Musk (risque réputationnel)", categorie: "Faiblesse", icone: "👤" },
      { id: "s6", texte: "Prix élevés limitant l'accès au grand public", categorie: "Faiblesse", icone: "💰" },
      { id: "s7", texte: "Marché des véhicules électriques en forte croissance mondiale", categorie: "Opportunité", icone: "📈" },
      { id: "s8", texte: "Réglementations favorables (bonus écologiques, ZFE)", categorie: "Opportunité", icone: "🏛️" },
      { id: "s9", texte: "Nouvelles technologies (voiture autonome, énergie solaire)", categorie: "Opportunité", icone: "🚀" },
      { id: "s10", texte: "Concurrence croissante des constructeurs chinois (BYD)", categorie: "Menace", icone: "🇨🇳" },
      { id: "s11", texte: "Volatilité des prix des matières premières (lithium, cobalt)", categorie: "Menace", icone: "⛏️" },
      { id: "s12", texte: "Incertitudes réglementaires dans différents pays", categorie: "Menace", icone: "⚖️" }
    ]
  },

  // ============================================================
  // NIVEAU 1 - MISSION 1.4 : Jeu de rôle - scénarios stratégiques
  // ============================================================
  scenarios: [
    {
      id: "sc1",
      titre: "La Fromagerie Légende",
      contexte: "Vous dirigez 'Fromagerie Légende', PME spécialisée dans les fromages artisanaux AOC depuis 1962. Votre fromage phare, le Comté Légende, représente 90% de votre CA. La grande distribution vous propose de référencer vos produits, mais votre production est déjà à 100% de capacité.",
      situation: "Un investisseur vous propose d'acheter une boulangerie artisanale et une épicerie fine pour 'compléter votre offre gastronomique'.",
      options: [
        { id: "a", texte: "Accepter : diversifier pour ne plus dépendre d'un seul produit", correct: false },
        { id: "b", texte: "Refuser : rester spécialisé et investir pour augmenter la capacité fromagère", correct: true },
        { id: "c", texte: "Accepter partiellement : racheter uniquement la boulangerie", correct: false },
        { id: "d", texte: "Chercher un partenaire pour sous-traiter la production de fromage", correct: false }
      ],
      explication: "La bonne réponse est B. Fromagerie Légende a construit son succès sur une expertise unique (fromages AOC). Diversifier dans la boulangerie et l'épicerie nécessiterait de nouvelles compétences et diluerait ses ressources. La stratégie de spécialisation recommande d'investir dans ce qui fait la force de l'entreprise : agrandir la capacité de production fromagère pour répondre à la demande."
    },
    {
      id: "sc2",
      titre: "TechStart Solutions",
      contexte: "TechStart est une startup de 3 ans qui développe une application de gestion RH pour les PME. Elle compte 50 clients et génère 500K€ de CA. Deux clients représentent 60% du CA. Elle n'a pas encore rentabilisé son développement initial.",
      situation: "Un grand groupe industriel veut vous racheter pour 5M€. Vos concurrents commencent à développer des fonctionnalités similaires.",
      options: [
        { id: "a", texte: "Accepter le rachat : 5M€ c'est une excellente valorisation pour une startup de 3 ans", correct: false },
        { id: "b", texte: "Refuser et lever des fonds pour financer une croissance rapide et contre-attaquer", correct: true },
        { id: "c", texte: "Refuser et rester sur votre modèle actuel sans changement", correct: false },
        { id: "d", texte: "Proposer une alliance stratégique plutôt qu'une acquisition", correct: false }
      ],
      explication: "La bonne réponse est B. Accepter un rachat à 5M€ avec 500K€ de CA signifie vendre avec une valorisation de seulement 10x le CA, ce qui est faible pour une startup tech. La dépendance à 2 clients est un risque mais peut être résolu en levant des fonds pour accélérer l'acquisition de nouveaux clients et développer de nouvelles fonctionnalités avant la concurrence."
    },
    {
      id: "sc3",
      titre: "Mode & Tendances",
      contexte: "Votre chaîne de prêt-à-porter 'Mode & Tendances' a 50 magasins en France. Votre positionnement milieu de gamme souffre : Zara et H&M vous attaquent par le bas, des boutiques tendance vous prennent vos clients par le haut. Vos ventes baissent de 5% par an depuis 3 ans.",
      situation: "Votre directrice marketing propose de vous repositionner sur le luxe accessible (comme Sandro ou Maje). Votre DAF propose de baisser encore les prix pour concurrencer Zara.",
      options: [
        { id: "a", texte: "Baisser les prix pour concurrencer Zara sur son terrain", correct: false },
        { id: "b", texte: "Monter en gamme (différenciation) avec des collections plus qualitatives", correct: true },
        { id: "c", texte: "Ne rien changer et attendre que la situation se rétablisse", correct: false },
        { id: "d", texte: "Diversifier en ouvrant des restaurants dans vos magasins", correct: false }
      ],
      explication: "La bonne réponse est B. Vouloir concurrencer Zara sur les prix est une stratégie perdante : Zara et H&M ont des économies d'échelle et des processus bien plus optimisés. Le 'ventre mou' du milieu de gamme est la position la plus dangereuse. La différenciation vers le haut (comme Sandro, Maje, Jacquemus) est la meilleure option pour se démarquer et reconstruire une identité claire."
    },
    {
      id: "sc4",
      titre: "BioFresh Agriculture",
      contexte: "BioFresh est une coopérative agricole bretonne spécialisée dans les légumes bio. Elle vend actuellement à des grossistes qui revendent à la grande distribution. La marge est faible (8%). Les agriculteurs membres veulent augmenter leurs revenus.",
      situation: "Pour améliorer votre rentabilité, vous avez le choix entre plusieurs stratégies de développement.",
      options: [
        { id: "a", texte: "Augmenter la production pour profiter d'économies d'échelle", correct: false },
        { id: "b", texte: "Intégration verticale aval : créer votre propre réseau de distribution directe (AMAP, site web)", correct: true },
        { id: "c", texte: "Fusionner avec une autre coopérative pour avoir plus de poids face aux grossistes", correct: false },
        { id: "d", texte: "Se diversifier dans les produits transformés (jus, conserves)", correct: false }
      ],
      explication: "La bonne réponse est B. En intégrant la distribution aval (vente directe via AMAP, drive fermier, site web), BioFresh supprime les intermédiaires (grossistes) et récupère leur marge. C'est l'intégration verticale aval. Les producteurs gardent la valeur créée. C'est d'ailleurs la stratégie qu'ont adoptée de nombreuses coopératives agricoles françaises avec succès."
    },
    {
      id: "sc5",
      titre: "AirMobi - Startup mobilité",
      contexte: "AirMobi a développé une application de covoiturage pour les trajets domicile-travail en entreprise. Elle a signé des contrats avec 20 grandes entreprises françaises. Elle veut s'étendre en Europe mais n'a pas les ressources pour créer des filiales dans chaque pays.",
      situation: "Pour conquérir l'Europe rapidement, AirMobi doit choisir sa stratégie d'internationalisation.",
      options: [
        { id: "a", texte: "Croissance interne : recruter des équipes locales dans chaque pays européen", correct: false },
        { id: "b", texte: "Racheter des applications de covoiturage locales dans chaque pays cible", correct: false },
        { id: "c", texte: "Nouer des alliances avec des acteurs locaux de la mobilité dans chaque pays", correct: true },
        { id: "d", texte: "Attendre d'avoir plus de fonds propres avant de s'internationaliser", correct: false }
      ],
      explication: "La bonne réponse est C. AirMobi n'a pas les ressources pour la croissance interne (trop lent, trop coûteux) ni pour des acquisitions dans chaque pays. Des alliances avec des acteurs locaux permettent d'accéder rapidement aux marchés locaux en s'appuyant sur leurs connaissances culturelles, leurs réseaux et leurs clients existants. C'est la stratégie 'glocale' recommandée pour les startups en phase d'expansion."
    }
  ],

  // ============================================================
  // NIVEAU 2 - MISSION 2.1 : Timeline croissance interne/externe
  // ============================================================
  timeline_croissance: {
    scenario_interne: {
      titre: "Croissance interne : Boulangerie → Chaîne nationale",
      etapes: [
        { id: "ti1", ordre: 1, texte: "Réinvestissement des bénéfices dans une seconde boutique", phase: "Autofinancement" },
        { id: "ti2", ordre: 2, texte: "Recrutement d'un chef boulanger et de 3 vendeurs", phase: "Ressources humaines" },
        { id: "ti3", ordre: 3, texte: "Standardisation des recettes et du concept visuel", phase: "Processus et organisation" },
        { id: "ti4", ordre: 4, texte: "Obtention d'un prêt bancaire pour ouvrir 5 boutiques supplémentaires", phase: "Financement externe" },
        { id: "ti5", ordre: 5, texte: "Création d'un laboratoire de production centralisé", phase: "Investissement productif" },
        { id: "ti6", ordre: 6, texte: "Ouverture de 20 boutiques supplémentaires en franchise", phase: "Développement réseau" }
      ]
    },
    scenario_externe: {
      titre: "Croissance externe : Rachat d'une marque concurrente",
      etapes: [
        { id: "te1", ordre: 1, texte: "Identification de la cible : concurrent avec forte notoriété régionale", phase: "Veille stratégique" },
        { id: "te2", ordre: 2, texte: "Audit financier et due diligence de l'entreprise cible", phase: "Évaluation" },
        { id: "te3", ordre: 3, texte: "Négociation du prix de rachat et des conditions", phase: "Négociation" },
        { id: "te4", ordre: 4, texte: "Signature du contrat d'acquisition et transfert de propriété", phase: "Acquisition" },
        { id: "te5", ordre: 5, texte: "Intégration des équipes et harmonisation des processus", phase: "Intégration" },
        { id: "te6", ordre: 6, texte: "Réalisation des synergies : réduction des coûts communs", phase: "Synergies" }
      ]
    }
  },

  // ============================================================
  // NIVEAU 2 - MISSION 2.2 : Memory game concepts/définitions
  // ============================================================
  memory_cards: [
    { id: "m1", type: "concept", texte: "Fusion-absorption", paire: "p1" },
    { id: "m2", type: "definition", texte: "Une entreprise est intégrée dans une autre qui l'absorbe et en prend le contrôle total", paire: "p1" },
    { id: "m3", type: "concept", texte: "Alliance stratégique", paire: "p2" },
    { id: "m4", type: "definition", texte: "Accord entre concurrents pour atteindre un objectif commun en restant indépendants", paire: "p2" },
    { id: "m5", type: "concept", texte: "Franchise", paire: "p3" },
    { id: "m6", type: "definition", texte: "Un franchiseur accorde à un franchisé le droit d'exploiter son concept en échange d'une redevance", paire: "p3" },
    { id: "m7", type: "concept", texte: "Joint-venture", paire: "p4" },
    { id: "m8", type: "definition", texte: "Création d'une société commune par deux entreprises qui partagent les risques et les bénéfices", paire: "p4" },
    { id: "m9", type: "concept", texte: "OPA (Offre Publique d'Achat)", paire: "p5" },
    { id: "m10", type: "definition", texte: "Offre faite aux actionnaires d'une entreprise cotée de racheter leurs actions à un prix fixé", paire: "p5" },
    { id: "m11", type: "concept", texte: "Synergies", paire: "p6" },
    { id: "m12", type: "definition", texte: "Gains obtenus lorsque deux entités réunies créent plus de valeur que séparément (1+1=3)", paire: "p6" },
    { id: "m13", type: "concept", texte: "Externalisation (Outsourcing)", paire: "p7" },
    { id: "m14", type: "definition", texte: "Confier à un prestataire externe une activité auparavant réalisée en interne", paire: "p7" },
    { id: "m15", type: "concept", texte: "Croissance organique", paire: "p8" },
    { id: "m16", type: "definition", texte: "Développement par ses propres moyens sans recourir à des acquisitions", paire: "p8" }
  ],

  // ============================================================
  // NIVEAU 2 - MISSION 2.3 : Simulation décision croissance
  // ============================================================
  simulation_croissance: [
    {
      id: "sim1",
      entreprise: "Pharmacies Martin",
      contexte: "Chaîne de 5 pharmacies indépendantes en Normandie. CA de 8M€, rentabilité de 12%. Veut s'étendre à 20 pharmacies en 5 ans. Fonds propres : 2M€. Budget d'acquisition moyen d'une pharmacie : 800K€.",
      criteres: { temps: "5 ans", budget: "2M€ fonds propres", risque: "Faible (secteur réglementé)" },
      options: [
        { id: "a", texte: "Croissance interne : créer de nouvelles pharmacies", avantages: "Maîtrise totale, pas d'endettement excessif", inconvenients: "Très lent (création d'une licence difficile), impossibilité réglementaire" },
        { id: "b", texte: "Croissance externe : racheter des pharmacies existantes avec emprunt bancaire", avantages: "Rapide, clientèle existante, pas de création de licence nécessaire", inconvenients: "Endettement, risque d'intégration", correct: true },
        { id: "c", texte: "Alliance avec une autre chaîne de pharmacies", avantages: "Partage des ressources", inconvenients: "Perte d'autonomie, complexité de gestion" }
      ],
      explication: "La croissance externe (rachat) est la solution la plus adaptée : les licences de pharmacie ne se créent pas librement (numérus clausus), donc la croissance interne est quasi impossible réglementairement. Avec 2M€ et un emprunt, Martin peut racheter des pharmacies existantes avec leur clientèle."
    },
    {
      id: "sim2",
      entreprise: "CleanTech Innovations",
      contexte: "Startup de 2 ans spécialisée en filtration d'eau. Technologie brevetée, 3 ingénieurs fondateurs. CA de 200K€ (phase de lancement). Veut être présente dans 10 pays en 3 ans. Pas de capitaux propres suffisants pour investir à l'international.",
      criteres: { temps: "3 ans", budget: "Limité", risque: "Élevé (marché incertain)" },
      options: [
        { id: "a", texte: "Ouvrir des filiales dans chaque pays cible", avantages: "Contrôle total", inconvenients: "Impossible financièrement, trop lent" },
        { id: "b", texte: "Accords de licence avec des industriels locaux dans chaque pays", avantages: "Rapide, pas d'investissement lourd, royalties récurrentes", inconvenients: "Risque de perte de contrôle technologique", correct: true },
        { id: "c", texte: "Attendre d'être rentable et bien financé avant de s'internationaliser", avantages: "Moins de risque à court terme", inconvenients: "Des concurrents pourraient développer des technologies similaires" }
      ],
      explication: "Les accords de licence permettent à CleanTech de diffuser rapidement sa technologie dans le monde sans investir massivement. Les industriels locaux connaissent leur marché, ont les capitaux et les réseaux. CleanTech touche des royalties récurrentes sur chaque installation. C'est une forme de croissance externe légère, idéale pour les startups technologiques."
    }
  ],

  // ============================================================
  // MOTS CROISÉS - MISSION FINALE
  // ============================================================
  mots_croises: {
    grille_solution: [
      // Représentation 15x15 de la grille solution
      // Sera générée dynamiquement dans app.js
    ],
    mots: [
      { id: "mc1", mot: "SPECIALISATION", direction: "horizontal", ligne: 0, colonne: 0, definition: "Stratégie consistant à se concentrer sur un seul domaine d'activité pour y atteindre l'excellence" },
      { id: "mc2", mot: "SWOT", direction: "vertical", ligne: 0, colonne: 0, definition: "Outil d'analyse des Forces, Faiblesses, Opportunités et Menaces" },
      { id: "mc3", mot: "FUSION", direction: "horizontal", ligne: 2, colonne: 1, definition: "Regroupement de deux entreprises qui n'en forment plus qu'une" },
      { id: "mc4", mot: "DAS", direction: "vertical", ligne: 1, colonne: 5, definition: "Sous-ensemble d'activités homogènes d'une entreprise : sigle à 3 lettres" },
      { id: "mc5", mot: "ALLIANCE", direction: "horizontal", ligne: 4, colonne: 0, definition: "Accord entre concurrents restant indépendants pour atteindre un objectif commun" },
      { id: "mc6", mot: "DIVERSIFICATION", direction: "vertical", ligne: 0, colonne: 7, definition: "Stratégie d'expansion vers de nouveaux marchés et produits" },
      { id: "mc7", mot: "BCG", direction: "horizontal", ligne: 6, colonne: 2, definition: "Matrice d'analyse de portefeuille d'activités : Vaches, Vedettes, Dilemmes, Poids morts" },
      { id: "mc8", mot: "ACQUISITION", direction: "horizontal", ligne: 8, colonne: 0, definition: "Prise de contrôle d'une entreprise par le rachat de son capital" },
      { id: "mc9", mot: "SYNERGIE", direction: "vertical", ligne: 5, colonne: 3, definition: "Gain obtenu quand 1 + 1 = 3 dans un regroupement d'entreprises" },
      { id: "mc10", mot: "FRANCHISE", direction: "horizontal", ligne: 10, colonne: 1, definition: "Mode de développement par lequel le franchisé exploite le concept du franchiseur" },
      { id: "mc11", mot: "INNOVATION", direction: "vertical", ligne: 7, colonne: 9, definition: "Processus de création et d'introduction d'une nouveauté dans l'entreprise" },
      { id: "mc12", mot: "RUPTURE", direction: "horizontal", ligne: 12, colonne: 0, definition: "Type d'innovation qui transforme radicalement un secteur existant" },
      { id: "mc13", mot: "PARTENARIAT", direction: "horizontal", ligne: 14, colonne: 0, definition: "Accord de coopération entre entreprises non concurrentes" },
      { id: "mc14", mot: "VERTICAL", direction: "vertical", ligne: 8, colonne: 12, definition: "Type d'intégration qui contrôle la chaîne de valeur en amont et/ou aval" },
      { id: "mc15", mot: "CROISSANCE", direction: "horizontal", ligne: 1, colonne: 5, definition: "Développement de l'entreprise, peut être interne ou externe" }
    ]
  },

  // ============================================================
  // MESSAGES MOTIVATIONNELS
  // ============================================================
  messages: {
    debut: [
      "Agent, votre mission commence maintenant. Le monde de la stratégie d'entreprise n'attend que vous !",
      "Bienvenue dans l'Escape Game Management ! Vous avez 2 heures pour prouver votre talent de stratège.",
      "Mission acceptée ! Chaque question résolue vous rapproche du titre de Directeur Stratégique."
    ],
    succes: [
      "Excellent travail, stratège ! Vous maîtrisez parfaitement ce concept.",
      "Bravo ! Votre analyse est digne d'un vrai consultant McKinsey.",
      "Parfait ! Ce niveau est débloqué. Continuez sur cette lancée !",
      "Impressionnant ! Vous avez l'étoffe d'un grand dirigeant.",
      "Excellent ! Votre connaissance du management est remarquable."
    ],
    erreur: [
      "Pas tout à fait ! Revoyez vos notes et réessayez - les grands stratèges apprennent de leurs erreurs.",
      "Presque ! Ce concept mérite d'être revu. Consultez le glossaire pour plus d'aide.",
      "Incorrect, mais ne vous découragez pas ! Chaque erreur est une opportunité d'apprentissage.",
      "Ce n'est pas la bonne réponse. Relisez l'explication et vous y arriverez !"
    ],
    niveau_complete: [
      "Niveau débloqué ! Vous progressez à une vitesse impressionnante.",
      "Mission accomplie ! Le code secret est révélé. Passez au niveau suivant !",
      "Félicitations ! Vous avez prouvé votre maîtrise de ce thème."
    ],
    temps_alerte: {
      "60": "⚠️ Plus qu'une heure ! Accélérez le rythme, stratège !",
      "30": "🔴 30 minutes restantes ! Concentrez-vous sur l'essentiel.",
      "10": "🚨 10 minutes ! Sprint final - vous pouvez le faire !"
    },
    fin_jeu: {
      excellent: "🏆 PERFORMANCE EXCEPTIONNELLE ! Vous êtes un véritable expert en stratégie d'entreprise. Votre futur employeur sera impressionné !",
      bien: "⭐ TRÈS BON RÉSULTAT ! Vous maîtrisez les grandes lignes du management stratégique. Quelques révisions et vous serez imbattable !",
      moyen: "👍 RÉSULTAT CORRECT ! Vous avez les bases. Revoyez les concepts que vous avez trouvé difficiles avant l'examen.",
      insuffisant: "💪 CONTINUEZ VOS EFFORTS ! Les notions de stratégie demandent de la pratique. Relisez votre cours et rejouez pour progresser !"
    }
  },

  // ============================================================
  // CODES SECRETS PAR NIVEAU
  // ============================================================
  codes_secrets: {
    niveau1: "STRAT2024",
    niveau2: "FUSION42",
    final: "MANAGER"
  }
};
