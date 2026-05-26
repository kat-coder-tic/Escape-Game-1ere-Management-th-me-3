// ============================================================
// SYNTHESE-GENERATOR.JS — Générateur de synthèse imprimable
// Escape Game Management STMG — Thème 3
// Produit un document HTML 4 pages A4 dans une nouvelle fenêtre
// ============================================================

'use strict';

const syntheseGenerator = (() => {

  // Labels et scores max par mission
  const MISSION_INFO = {
    '1-1': { label: 'Quiz — Stratégies d\'entreprise',   competence: 'Identifier les stratégies', max: 1000 },
    '1-2': { label: 'Associer entreprises / stratégies', competence: 'Analyser des cas réels',    max: 750  },
    '1-3': { label: 'Puzzle SWOT Tesla',                 competence: 'Utiliser les outils',       max: 600  },
    '1-4': { label: 'Jeu de rôle — Décisions',           competence: 'Choisir une stratégie',     max: 750  },
    '2-1': { label: 'Timeline croissance',               competence: 'Organiser les étapes',      max: 640  },
    '2-2': { label: 'Memory — Concepts',                 competence: 'Maîtriser le vocabulaire',  max: 840  },
    '2-3': { label: 'Simulation stratégique',            competence: 'Comparer et décider',       max: 600  },
    '2-4': { label: 'Cas d\'entreprise LVMH',            competence: 'Évaluer un cas réel',       max: 450  }
  };

  const REMEDIATIONS = {
    '1-1': 'Relire les définitions des 4 stratégies de domaine et créer une fiche avec 1 exemple réel par stratégie.',
    '1-2': 'Analyser 5 entreprises connues et identifier leur stratégie principale en justifiant.',
    '1-3': 'Refaire un SWOT complet sur une entreprise au choix (Apple, McDonald\'s, Zara…)',
    '1-4': 'Lire le chapitre "Prise de décision stratégique" et faire les exercices du manuel.',
    '2-1': 'Créer une timeline comparant la croissance de deux entreprises (une interne, une externe).',
    '2-2': 'Faire des flashcards recto/verso : terme → définition + exemple d\'entreprise.',
    '2-3': 'Analyser 3 cas réels récents et justifier le choix de la modalité de développement.',
    '2-4': 'Lire un article sur une acquisition majeure récente et l\'analyser avec les concepts du cours.'
  };

  const NOTIONS_BY_MISSION = {
    '1-1': 'Spécialisation, Diversification, Domination par les coûts, Différenciation',
    '1-2': 'Stratégies concurrentielles appliquées à des entreprises réelles',
    '1-3': 'Matrice SWOT et analyse stratégique',
    '1-4': 'Choix stratégiques selon le contexte d\'entreprise',
    '2-1': 'Étapes de la croissance interne et de la croissance externe',
    '2-2': 'Vocabulaire : Fusion, Acquisition, Alliance, Synergie, Joint-venture, OPA',
    '2-3': 'Critères de choix entre les modalités de développement',
    '2-4': 'Croissance externe et synergies (cas LVMH / Tiffany)'
  };

  // ----------------------------------------------------------
  // ANALYSE DES PERFORMANCES
  // ----------------------------------------------------------
  function analyze(gs) {
    // Résultats par mission
    const missions = {};
    Object.entries(MISSION_INFO).forEach(([id, info]) => {
      const lvl  = id.split('-')[0];
      const mst  = gs['level' + lvl]?.missions?.[id] || {};
      const done = !!mst.done;
      const score = mst.score || 0;
      const pct  = done ? Math.min(100, Math.round((score / info.max) * 100)) : 0;
      missions[id] = { ...info, done, score, pct, hintsUsed: mst.hintsUsed || 0 };
    });

    // Compétences (0-100)
    const comp = {
      'Identifier les stratégies':      avg(missions['1-1'].pct, missions['1-2'].pct),
      'Analyser les outils':            avg(missions['1-3'].pct, missions['2-2'].pct),
      'Maîtriser le vocabulaire':       missions['2-2'].pct,
      'Comparer et choisir':            avg(missions['1-4'].pct, missions['2-3'].pct),
      'Appliquer à des cas réels':      avg(missions['1-2'].pct, missions['2-4'].pct),
      'Synthétiser les connaissances':  gs.finale?.completed
                                          ? Math.min(100, Math.round((gs.finale.score || 0) / 10))
                                          : 0
    };

    const totalHints = sumHints(gs);
    const timeUsed   = 7200 - (gs.timeLeft || 0);
    const doneMissions = Object.values(missions).filter(m => m.done).length;
    const globalPct  = Math.round(
      Object.values(missions).reduce((s, m) => s + m.pct, 0) / 8
    );

    const sorted    = Object.entries(missions).sort((a, b) => b[1].pct - a[1].pct);
    const strong    = sorted.filter(([, m]) => m.done && m.pct >= 70).slice(0, 3);
    const weak      = sorted.filter(([, m]) => !m.done || m.pct < 70).slice(0, 3);

    return {
      missions, comp, totalHints,
      timeUsed, timeMin: Math.floor(timeUsed / 60),
      doneMissions, globalPct, strong, weak,
      profile: profile(gs, doneMissions, totalHints, timeUsed)
    };
  }

  function avg(a, b) { return Math.round((a + b) / 2); }

  function sumHints(gs) {
    return [...Object.values(gs.level1?.missions || {}),
            ...Object.values(gs.level2?.missions || {})]
      .reduce((s, m) => s + (m.hintsUsed || 0), 0);
  }

  function profile(gs, done, hints, timeUsed) {
    const min = Math.floor(timeUsed / 60);
    if (hints <= 2 && done >= 6)
      return { icon: '📊', name: 'L\'Analyste Méthodique',
        desc: 'Vous prenez le temps d\'analyser avant d\'agir. Peu d\'indices utilisés, missions réussies avec méthode.',
        conseil: 'Faites confiance à votre intuition pour gagner du temps sur les questions simples.' };
    if (min < 60 && done >= 5)
      return { icon: '⚡', name: 'Le Fonceur Intuitif',
        desc: 'Vous avancez rapidement et testez plusieurs solutions. Vous progressez vite par essai-erreur.',
        conseil: 'Prenez le temps de lire les définitions avant de répondre pour consolider vos bases.' };
    if (hints >= 7)
      return { icon: '🔍', name: 'Le Chercheur Curieux',
        desc: 'Vous utilisez toutes les ressources disponibles pour comprendre. La curiosité est votre force.',
        conseil: 'Mémorisez les définitions avant de jouer pour avoir besoin de moins d\'indices.' };
    return { icon: '🤝', name: 'Le Stratège Équilibré',
      desc: 'Vous alternez réflexion et action de manière efficace, en utilisant les ressources à bon escient.',
      conseil: 'Vous avez trouvé votre rythme, continuez à approfondir chaque notion !' };
  }

  // ----------------------------------------------------------
  // PAGE 1 — Carte de mission & résultats
  // ----------------------------------------------------------
  function page1(gs, a) {
    const now = new Date().toLocaleDateString('fr-FR');
    const hh  = String(Math.floor(a.timeUsed / 3600)).padStart(2,'0');
    const mm  = String(Math.floor((a.timeUsed % 3600) / 60)).padStart(2,'0');
    const badge =
      a.globalPct >= 85 ? '🏆 Expert Stratège'   :
      a.globalPct >= 65 ? '⭐ Consultant Confirmé' :
      a.globalPct >= 45 ? '👍 Analyste Junior'    : '💪 Stagiaire Motivé';

    const lvl1ids = ['1-1','1-2','1-3','1-4'];
    const lvl2ids = ['2-1','2-2','2-3','2-4'];
    const lvl1sc  = lvl1ids.reduce((s,id) => s + a.missions[id].score, 0);
    const lvl2sc  = lvl2ids.reduce((s,id) => s + a.missions[id].score, 0);
    const lvl1dn  = lvl1ids.filter(id => a.missions[id].done).length;
    const lvl2dn  = lvl2ids.filter(id => a.missions[id].done).length;

    const mRow = (id) => {
      const m = a.missions[id];
      const bar = m.done
        ? '<div class="sbar"><div class="sbar-fill" style="width:' + m.pct + '%"></div></div>'
        : '<span class="nd">Non complété</span>';
      return '<tr>'
        + '<td class="tc">' + (m.done ? '✅' : '⬜') + '</td>'
        + '<td><strong>Mission ' + id + '</strong> — ' + m.label + '</td>'
        + '<td class="tc">' + (m.done ? m.score + ' pts' : '—') + '</td>'
        + '<td>' + bar + '</td>'
        + '<td class="tc">' + (m.done ? m.pct + '%' : '—') + '</td>'
        + '<td class="sm">' + m.competence + '</td>'
        + '</tr>';
    };

    const compRows = Object.entries(a.comp).map(([name, pct]) =>
      '<tr><td>' + name + '</td>'
      + '<td class="bc"><div class="cbar"><div class="cbar-fill" style="width:' + pct + '%"></div></div></td>'
      + '<td class="tc"><strong>' + pct + '%</strong></td></tr>'
    ).join('');

    return '<div class="page">'
      + header('🎯', 'ESCAPE GAME MANAGEMENT — THÈME 3 STMG', 'Les Choix Stratégiques de l\'Entreprise',
          'Joueur : <strong>' + (gs.player.name||'—') + '</strong>'
          + ' &nbsp;|&nbsp; Classe : <strong>' + (gs.player.class||'—') + '</strong>'
          + ' &nbsp;|&nbsp; Date : <strong>' + now + '</strong>'
          + ' &nbsp;|&nbsp; Temps : <strong>' + hh + 'h' + mm + ' / 2h00</strong>')
      + sec('A — RÉSULTATS GLOBAUX',
          '<div class="rbox">'
          + '<div class="rmain"><div class="rscore">' + gs.totalScore + '</div><div class="rlbl">points</div></div>'
          + '<div class="rdet">'
          + '<div class="ri">🏅 Badge : <strong>' + badge + '</strong></div>'
          + '<div class="ri">🎯 Missions réussies : <strong>' + a.doneMissions + '/8</strong></div>'
          + '<div class="ri">💡 Indices utilisés : <strong>' + a.totalHints + '/18</strong></div>'
          + '<div class="ri">📊 Taux de réussite : <strong>' + a.globalPct + '%</strong></div>'
          + '</div></div>')
      + sec('B — PROGRESSION DÉTAILLÉE PAR MISSION',
          '<table class="mt"><thead><tr>'
          + '<th>✓</th><th>Mission</th><th>Score</th><th>Progression</th><th>%</th><th>Compétence</th>'
          + '</tr></thead><tbody>'
          + '<tr class="lh"><td colspan="6">📚 NIVEAU 1 — Les Stratégies de Domaine &nbsp; ' + lvl1dn + '/4 missions — ' + lvl1sc + ' pts</td></tr>'
          + lvl1ids.map(mRow).join('')
          + '<tr class="lh lh2"><td colspan="6">🚀 NIVEAU 2 — Les Modalités de Développement &nbsp; ' + lvl2dn + '/4 missions — ' + lvl2sc + ' pts</td></tr>'
          + lvl2ids.map(mRow).join('')
          + '<tr class="lh lh3"><td colspan="6">🏆 MISSION FINALE — Mots Croisés &nbsp; '
          + (gs.finale?.completed ? '✅ Complétée — ' + (gs.finale.score||0) + ' pts' : '⬜ Non complétée')
          + '</td></tr>'
          + '</tbody></table>')
      + sec('C — PROFIL DE COMPÉTENCES',
          '<table class="ct"><tbody>' + compRows + '</tbody></table>')
      + footer('Page 1/4', now)
      + '</div>';
  }

  // ----------------------------------------------------------
  // PAGE 2 — Synthèse pédagogique (17 notions)
  // ----------------------------------------------------------
  function page2() {
    const n = (title, def, plus) =>
      '<div class="nb">'
      + '<div class="nt">' + title + '</div>'
      + '<div class="nd">' + def + '</div>'
      + (plus || '')
      + '</div>';

    const col1 =
      heading1('I. LES STRATÉGIES DE DOMAINE 🎯')
      + n('1. Spécialisation',
          'Concentration sur <strong>un seul DAS</strong> pour développer une expertise pointue et des économies d\'échelle.',
          avEx('Expertise reconnue · Économies d\'échelle · Image spécialiste',
               'Dépendance à un marché · Vulnérabilité aux crises sectorielles',
               'Décathlon, Boulanger, Fnac'))
      + n('2. Diversification',
          'Développement dans de <strong>nouvelles activités</strong>. Liée (proche du métier) ou conglomérale (sans lien).',
          avEx('Répartition des risques · Nouvelles sources de revenus',
               'Dispersion des ressources · Complexité de gestion',
               'LVMH (liée) · Bouygues (conglomérale)'))
      + n('3. Domination par les coûts',
          'Prix <strong>plus bas</strong> que la concurrence grâce à des coûts réduits (économies d\'échelle, optimisation, volume).',
          '<div class="ex">💼 Lidl, Action, Dacia, Ryanair</div>')
      + n('4. Différenciation',
          'Offre perçue comme <strong>supérieure et unique</strong> (qualité, innovation, design, image de marque, service).',
          '<div class="ex">💼 Apple, Nespresso, Michel & Augustin</div>')
      + heading1('II. LES MODALITÉS DE DÉVELOPPEMENT 🚀')
      + n('5. Croissance interne (organique)',
          'Développement par les <strong>ressources propres</strong> : investissements, R&D, recrutement, nouveaux points de vente.',
          avEx('Maîtrise totale · Culture préservée · Développement progressif',
               'Lenteur · Investissements lourds',
               'Décathlon — marques propres Quechua, Domyos'))
      + n('6. Croissance externe',
          'Développement par <strong>acquisition ou prise de contrôle</strong> d\'entreprises existantes.',
          avEx('Rapidité · Accès immédiat à marques et clientèle',
               'Coût élevé · Risque de choc culturel', ''))
      + n('7. Fusion',
          'Union de deux entreprises pour n\'en former <strong>qu\'une seule</strong>. Absorption (B disparaît) ou création (A+B=C).',
          '<div class="ex">💼 PSA + Fiat Chrysler = Stellantis · Carrefour + Promodès</div>')
      + n('8. Acquisition (rachat)',
          'Prise de contrôle par <strong>achat d\'actions</strong> ; l\'entreprise rachetée conserve son existence juridique.',
          '<div class="ex">💼 Facebook → Instagram · LVMH → Tiffany (15,8 Md$)</div>');

    const col2 =
      n('9. Intégration verticale',
          'Rachat en <strong>amont</strong> (fournisseurs) ou en <strong>aval</strong> (distributeurs) de la chaîne de valeur.',
          '<div class="ex">💼 Nespresso (plantations) · Nike (boutiques propres)</div>')
      + n('10. Intégration horizontale',
          'Rachat d\'<strong>entreprises concurrentes</strong> situées au même niveau de la chaîne.',
          '<div class="ex">💼 Carrefour rachète des enseignes concurrentes</div>')
      + n('11. Alliance stratégique',
          'Coopération entre entreprises qui <strong>restent indépendantes</strong> pour atteindre un objectif commun.',
          '<div class="ex">💼 Renault-Nissan-Mitsubishi · Air France-KLM</div>')
      + n('12. Partenariat / Joint-venture',
          '<strong>Partenariat</strong> : collaboration ponctuelle sur un projet. <strong>Joint-venture</strong> : création d\'une nouvelle société commune.',
          '<div class="ex">💼 Adidas × Yeezy · Airbus (JV européenne)</div>')
      + heading2('III. LES OUTILS D\'ANALYSE 🛠️')
      + n('13. Matrice SWOT (FFOM)',
          'Diagnostic croisant analyse <strong>interne</strong> (Forces / Faiblesses) et <strong>externe</strong> (Opportunités / Menaces).',
          '<table class="swot-t">'
          + '<tr><th>💪 Forces</th><th>⚠️ Faiblesses</th></tr>'
          + '<tr><td>Atouts internes</td><td>Points à améliorer</td></tr>'
          + '<tr><th>🌟 Opportunités</th><th>🔴 Menaces</th></tr>'
          + '<tr><td>Tendances favorables</td><td>Risques externes</td></tr>'
          + '</table>')
      + n('14. Matrice BCG',
          'Analyse du portefeuille selon <strong>part de marché relative</strong> et <strong>taux de croissance du marché</strong>.',
          '<div class="bcg">'
          + '<div class="bcg-c">⭐ Vedettes<br><small>Forte PM + Forte ↑ → Investir</small></div>'
          + '<div class="bcg-c">❓ Dilemmes<br><small>Faible PM + Forte ↑ → Décider</small></div>'
          + '<div class="bcg-c">💰 Vaches à lait<br><small>Forte PM + Faible ↑ → Rentabiliser</small></div>'
          + '<div class="bcg-c">🐕 Poids morts<br><small>Faible PM + Faible ↑ → Abandonner</small></div>'
          + '</div>')
      + n('15. DAS (Domaine d\'Activité Stratégique)',
          'Ensemble homogène de produits/services sur un <strong>marché spécifique</strong> avec des concurrents identifiés.',
          '<div class="ex">💼 Danone : Produits laitiers · Eaux · Nutrition spécialisée</div>')
      + heading2('IV. INNOVATION & BUSINESS MODEL 💡')
      + n('16. Innovation de rupture vs incrémentale',
          '<strong>Rupture</strong> : transforme radicalement un marché (iPhone, Netflix, Tesla). '
          + '<strong>Incrémentale</strong> : amélioration progressive d\'un produit existant (nouvel iPhone, nouvelle formule Ariel).')
      + n('17. Business Model',
          'Comment l\'entreprise <strong>crée, délivre et capture de la valeur</strong>. Exemples : Freemium (Spotify), Abonnement (Netflix), Marketplace (Leboncoin), Low-cost (Ryanair).')
      + '<div class="nb" style="margin-top:6px">'
      + '<div class="nt">📊 Tableau comparatif : Croissance interne vs externe</div>'
      + '<table style="width:100%;font-size:7.5pt;border-collapse:collapse">'
      + '<tr style="background:#374151;color:white"><th>Critère</th><th>Interne</th><th>Externe</th></tr>'
      + ['Vitesse|Lente|Rapide','Coût|Progressif|Élevé','Risque|Maîtrisé|Élevé','Culture|Préservée|Choc possible']
          .map(r => { const [c,a,b] = r.split('|'); return '<tr><td>' + c + '</td><td>' + a + '</td><td>' + b + '</td></tr>'; }).join('')
      + '</table></div>';

    return '<div class="page">'
      + header('📚', 'SYNTHÈSE PÉDAGOGIQUE — Thème 3 : Les Choix Stratégiques',
               'Programme officiel Première STMG — Management', '')
      + '<div class="twocol"><div class="col">' + col1 + '</div><div class="col">' + col2 + '</div></div>'
      + footer('Page 2/4', '')
      + '</div>';
  }

  // ----------------------------------------------------------
  // PAGE 3 — Diagnostic personnalisé
  // ----------------------------------------------------------
  function page3(gs, a) {
    const now = new Date().toLocaleDateString('fr-FR');
    const p   = a.profile;

    // Points forts
    const strongHTML = a.strong.length
      ? a.strong.map(([id, m], i) =>
          '<div class="str-item">'
          + '<div class="str-num">' + (i+1) + '</div>'
          + '<div><div class="str-t">' + NOTIONS_BY_MISSION[id] + ' — ' + m.pct + '%</div>'
          + '<div class="str-d">✅ Mission ' + id + ' réussie · ' + m.score + ' pts'
          + (m.hintsUsed === 0 ? ' · Sans indice 🏅' : ' · ' + m.hintsUsed + ' indice(s)') + '</div>'
          + '</div></div>'
        ).join('')
      : '<p class="empty">Continuez à jouer pour débloquer vos points forts !</p>';

    // Axes d'amélioration
    const weakHTML = a.weak.length
      ? a.weak.map(([id, m], i) => {
          const pri = i===0 ? '⭐⭐⭐ Priorité haute' : i===1 ? '⭐⭐ Moyenne' : '⭐ À surveiller';
          return '<div class="wk-item">'
            + '<div class="wk-hdr">'
            + '<span class="wk-num">' + (i+1) + '</span>'
            + '<span class="wk-t">' + NOTIONS_BY_MISSION[id] + '</span>'
            + '<span class="wk-pri">' + pri + '</span>'
            + '<span class="wk-sc">' + (m.done ? m.pct+'%' : 'Non fait') + '</span>'
            + '</div>'
            + '<div class="wk-body">'
            + '<div class="wk-n">📌 <em>' + NOTIONS_BY_MISSION[id] + '</em></div>'
            + '<div class="wk-a">💡 ' + REMEDIATIONS[id] + '</div>'
            + '<div class="wk-e">✏️ Refaire la mission ' + id + ' puis expliquer les concepts à voix haute.</div>'
            + '</div></div>';
        }).join('')
      : '<p class="ok">🎉 Toutes les missions sont réussies ! Visez le perfectionnement.</p>';

    const week1notions = a.weak.slice(0,2).map(([id]) => NOTIONS_BY_MISSION[id]).join(', ') || 'Toutes les notions du thème';

    const hintsLbl =
      a.totalHints === 0 ? 'Aucun indice — autonomie totale 🏅' :
      a.totalHints <= 3  ? 'Peu d\'indices — bonne autonomie' :
      a.totalHints <= 9  ? 'Utilisation modérée des indices' :
                           'Nombreux indices — accompagnement conseillé';

    const timeLbl =
      a.timeMin < 45  ? 'Très rapide — vérifiez la qualité des réponses' :
      a.timeMin < 75  ? 'Rythme optimal' :
      a.timeMin < 100 ? 'Rythme posé et réfléchi' :
                        'Lent — optimiser la vitesse de lecture';

    const col1 =
      '<div class="prfbox">'
      + '<div class="prf-ic">' + p.icon + '</div>'
      + '<div class="prf-ct">'
      + '<div class="prf-n">Votre profil : <strong>' + p.name + '</strong></div>'
      + '<div class="prf-d">' + p.desc + '</div>'
      + '<div class="prf-c">💡 ' + p.conseil + '</div>'
      + '</div>'
      + '<div class="prf-st">'
      + '<div class="ps"><div class="ps-v">' + a.totalHints + '</div><div class="ps-l">Indices</div></div>'
      + '<div class="ps"><div class="ps-v">' + a.timeMin + 'min</div><div class="ps-l">Temps</div></div>'
      + '</div></div>'
      + sec2('D — VOS POINTS FORTS ✅', 'green', strongHTML)
      + sec2('E — AXES D\'AMÉLIORATION PRIORITAIRES ⚠️', 'orange', weakHTML);

    const col2 =
      '<div class="section">'
      + '<div class="st">F — PLAN D\'ACTION 3 SEMAINES 📅</div>'
      + week('Semaine 1 : Consolider les bases',
          ['Revoir les notions prioritaires : <em>' + week1notions + '</em>',
           'Relire la synthèse page 2 (17 notions)',
           'Créer des fiches Bristol avec exemples d\'entreprises',
           'Compléter le tableau de mémorisation (page 4)'])
      + week('Semaine 2 : Approfondir',
          ['Refaire les missions échouées dans l\'escape game',
           'Analyser 2 entreprises au choix (SWOT complet)',
           'Travailler les études de cas du manuel',
           'Faire le quiz d\'auto-évaluation (page 4)'])
      + week('Semaine 3 : Synthétiser',
          ['Compléter la carte mentale (page 4)',
           'Expliquer 3 notions à un(e) camarade',
           'Refaire l\'escape game (objectif : +' + Math.min(a.globalPct + 15, 100) + '%)',
           'Mémoriser les 17 définitions clés'])
      + weekRed('🎯 Avant l\'évaluation',
          ['Refaire le quiz sans notes',
           'Vérifier chaque notion avec 1 exemple d\'entreprise',
           'Réviser les tableaux comparatifs (page 2)'])
      + '</div>'
      + '<div class="section">'
      + '<div class="st">G — INDICATEURS COMPORTEMENTAUX 📋</div>'
      + '<table class="ind-t"><tbody>'
      + '<tr><td><strong>Autonomie</strong></td><td>' + hintsLbl + '</td></tr>'
      + '<tr><td><strong>Vitesse</strong></td><td>' + timeLbl + '</td></tr>'
      + '<tr><td><strong>Persévérance</strong></td><td>' + a.doneMissions + '/8 missions complétées</td></tr>'
      + '</tbody></table>'
      + '</div>';

    return '<div class="page">'
      + header('🎯', 'DIAGNOSTIC PERSONNALISÉ — ' + (gs.player.name||'Agent'),
               'Analyse de votre parcours dans l\'Escape Game', '')
      + '<div class="twocol"><div class="col">' + col1 + '</div><div class="col">' + col2 + '</div></div>'
      + footer('Page 3/4', now)
      + '</div>';
  }

  // ----------------------------------------------------------
  // PAGE 4 — Outils de révision actifs
  // ----------------------------------------------------------
  function page4(gs, a) {
    const now = new Date().toLocaleDateString('fr-FR');
    const { missions, totalHints, doneMissions, globalPct } = a;

    const lvl1ids = ['1-1','1-2','1-3','1-4'];
    const lvl2ids = ['2-1','2-2','2-3','2-4'];
    const lvl1pct = Math.round(lvl1ids.reduce((s,id) => s + missions[id].pct, 0) / 4);
    const lvl2pct = Math.round(lvl2ids.reduce((s,id) => s + missions[id].pct, 0) / 4);
    const lvl1dn  = lvl1ids.filter(id => missions[id].done).length;
    const lvl2dn  = lvl2ids.filter(id => missions[id].done).length;

    const reco = [];
    if (totalHints === 0)  reco.push('Élève très autonome, peut tutorer des camarades en difficulté.');
    if (totalHints >= 9)   reco.push('Difficultés d\'autonomie, prévoir un accompagnement individualisé.');
    if (globalPct < 50)    reco.push('Score insuffisant, prévoir une séance de remédiation sur les bases.');
    if (globalPct >= 80)   reco.push('Excellent niveau, proposer un approfondissement via étude de cas complexe.');
    if (lvl1pct < 60)      reco.push('Difficultés sur les stratégies de domaine, revoir les stratégies génériques (Porter).');
    if (lvl2pct < 60)      reco.push('Difficultés sur les modalités de développement, revoir fusion/acquisition/alliance.');
    if (reco.length === 0) reco.push('Niveau satisfaisant, consolidation autonome recommandée.');

    const diffLevel =
      globalPct < 50  ? '☐ Remédiation (groupe besoins)' :
      globalPct < 75  ? '☐ Consolidation (travail autonome)' :
                        '☐ Approfondissement (projet recherche)';

    const col1 =
      '<div class="section">'
      + '<div class="st">H — QUIZ D\'AUTO-ÉVALUATION ✏️</div>'
      + '<p class="qi"><em>Répondez SANS regarder la synthèse, puis vérifiez page 2</em></p>'
      + q(1, 'Quelle différence entre <strong>fusion</strong> et <strong>acquisition</strong> ?', 2)
      + q(2, 'Citez 2 avantages et 2 risques de la <strong>spécialisation</strong>.', 2)
      + q(3, 'Donnez un exemple en <strong>domination par les coûts</strong> et expliquez comment.', 2)
      + q(4, 'Qu\'est-ce qu\'un <strong>DAS</strong> ? Donnez un exemple concret.', 1)
      + q(5, 'Différenciez <strong>innovation de rupture</strong> et <strong>incrémentale</strong> (1 exemple chacune).', 2)
      + q(6, 'Pourquoi une <strong>alliance stratégique</strong> plutôt qu\'une fusion ?', 2)
      + q(7, 'Analysez la stratégie de <strong>Netflix</strong> : quel type ? Quel business model ?', 2)
      + '<div class="qscore">Score : ___/7 → Si &lt; 5/7 : relire la synthèse page 2</div>'
      + '</div>'
      + '<div class="section">'
      + '<div class="st">I — TABLEAU DE MÉMORISATION ACTIVE 🧠</div>'
      + '<p class="qi"><em>Couvrez la colonne de droite, testez-vous, puis vérifiez</em></p>'
      + '<table class="memo-t"><thead><tr><th>Notion clé</th><th>Définition en 1 phrase</th><th>Mon exemple</th></tr></thead><tbody>'
      + ['Spécialisation','Diversification liée','Domination par les coûts','Différenciation',
         'Croissance interne','Fusion','Acquisition','Alliance stratégique',
         'Intégration verticale','DAS','Matrice SWOT','Matrice BCG','Innovation de rupture','Business Model']
        .map(n => '<tr><td class="memo-key">' + n + '</td><td></td><td></td></tr>').join('')
      + '</tbody></table>'
      + '</div>';

    const col2 =
      '<div class="section">'
      + '<div class="st">J — CARTE MENTALE À COMPLÉTER 🗺️</div>'
      + '<p class="qi"><em>Placez les 17 notions dans les bonnes branches avec 1 exemple chacune</em></p>'
      + '<div class="mmap">'
      + '<div class="mmap-c">LES CHOIX<br>STRATÉGIQUES</div>'
      + '<div class="mmap-grid">'
      + branch('🎯 Stratégies de domaine',     4)
      + branch('🚀 Modalités de développement', 8)
      + branch('🛠️ Outils d\'analyse',          3)
      + branch('💡 Innovation & Business Model', 2)
      + '</div></div>'
      + '</div>'
      + '<div class="section teacher-s">'
      + '<div class="st">K — GRILLE D\'OBSERVATION ENSEIGNANT 📋</div>'
      + '<table class="teach-t"><tbody>'
      + '<tr><td><strong>Autonomie</strong></td><td>☐ Faible &nbsp;☐ Moyenne &nbsp;☐ Forte</td><td class="td">' + totalHints + ' indice(s)/18</td></tr>'
      + '<tr><td><strong>Niveau 1</strong></td><td>☐ Insuffisant &nbsp;☐ Satisfaisant &nbsp;☐ Maîtrisé</td><td class="td">' + lvl1dn + '/4 — ' + lvl1pct + '%</td></tr>'
      + '<tr><td><strong>Niveau 2</strong></td><td>☐ Insuffisant &nbsp;☐ Satisfaisant &nbsp;☐ Maîtrisé</td><td class="td">' + lvl2dn + '/4 — ' + lvl2pct + '%</td></tr>'
      + '<tr><td><strong>Score global</strong></td><td colspan="2">' + gs.totalScore + ' pts — Réussite : ' + globalPct + '%</td></tr>'
      + '</tbody></table>'
      + '<div class="teach-r"><strong>Recommandations :</strong><ul>'
      + reco.map(r => '<li>' + r + '</li>').join('')
      + '</ul></div>'
      + '<div class="teach-d"><strong>Différenciation suggérée :</strong> ' + diffLevel + '</div>'
      + '</div>';

    return '<div class="page">'
      + header('🔧', 'OUTILS DE RÉVISION ACTIFS',
               'Activités à compléter pour consolider vos connaissances', '')
      + '<div class="twocol"><div class="col">' + col1 + '</div><div class="col">' + col2 + '</div></div>'
      + footer('Page 4/4', now)
      + '</div>';
  }

  // ----------------------------------------------------------
  // HELPERS HTML
  // ----------------------------------------------------------
  function header(icon, title, sub, meta) {
    return '<div class="ph">'
      + '<div class="ph-l"><span class="ph-ic">' + icon + '</span>'
      + '<div><div class="ph-t">' + title + '</div><div class="ph-s">' + sub + '</div></div></div>'
      + (meta ? '<div class="ph-m">' + meta + '</div>' : '')
      + '</div>';
  }

  function footer(page, date) {
    return '<div class="pf">Escape Game Management STMG — Thème 3 : Choix Stratégiques'
      + (date ? ' | Généré le ' + date : '') + ' | ' + page + '</div>';
  }

  function sec(title, content) {
    return '<div class="section"><div class="st">' + title + '</div>' + content + '</div>';
  }

  function sec2(title, cls, content) {
    return '<div class="section"><div class="st ' + cls + '">' + title + '</div>' + content + '</div>';
  }

  function heading1(t) {
    return '<div class="h1-lbl">' + t + '</div>';
  }

  function heading2(t) {
    return '<div class="h2-lbl">' + t + '</div>';
  }

  function avEx(av, ri, ex) {
    return '<div class="av">✅ ' + av + '</div>'
         + '<div class="ri">❌ ' + ri + '</div>'
         + (ex ? '<div class="ex">💼 ' + ex + '</div>' : '');
  }

  function week(title, tasks) {
    return '<div class="wk">'
      + '<div class="wk-h">' + title + '</div>'
      + '<div class="wk-b">' + tasks.map(t => '<div class="tk">☐ ' + t + '</div>').join('') + '</div>'
      + '</div>';
  }

  function weekRed(title, tasks) {
    return '<div class="wk wk-red">'
      + '<div class="wk-h">' + title + '</div>'
      + '<div class="wk-b">' + tasks.map(t => '<div class="tk">☐ ' + t + '</div>').join('') + '</div>'
      + '</div>';
  }

  function q(num, text, lines) {
    const lineHtml = Array.from({length: lines}, () => '<div class="al"></div>').join('');
    return '<div class="qi-item"><span class="qn">' + num + '.</span> ' + text + lineHtml + '</div>';
  }

  function branch(title, count) {
    const items = Array.from({length: count}, (_, i) =>
      '<div class="br-item">' + (i+1) + '. _______________</div>'
    ).join('');
    return '<div class="branch"><div class="br-t">' + title + '</div>' + items + '</div>';
  }

  // ----------------------------------------------------------
  // CSS COMPLET DE LA SYNTHÈSE
  // ----------------------------------------------------------
  function css() {
    return `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Inter', Arial, sans-serif; font-size: 9.5pt; color: #1a1a2e; background: #eee; line-height: 1.4; }

/* PAGES */
.page { width: 210mm; min-height: 297mm; background: white; margin: 8mm auto; padding: 11mm 13mm 14mm; position: relative; box-shadow: 0 2px 10px rgba(0,0,0,.18); }

/* HEADER */
.ph { display:flex; justify-content:space-between; align-items:flex-start; background:#1a1a2e; color:white; padding:7px 11px; border-radius:5px; margin-bottom:9px; gap:8px; }
.ph-l { display:flex; align-items:center; gap:8px; }
.ph-ic { font-size:1.4rem; }
.ph-t { font-size:9.5pt; font-weight:700; letter-spacing:.4px; }
.ph-s { font-size:8pt; opacity:.8; margin-top:1px; }
.ph-m { font-size:7.5pt; text-align:right; line-height:1.8; white-space:nowrap; }

/* SECTIONS */
.section { margin-bottom:7px; }
.st { font-size:8pt; font-weight:700; text-transform:uppercase; letter-spacing:.4px; background:#e8ecf5; padding:2px 8px; border-left:3px solid #1a1a2e; margin-bottom:5px; }
.st.green { border-color:#10b981; background:#ecfdf5; }
.st.orange { border-color:#f59e0b; background:#fffbeb; }

/* TWO COL */
.twocol { display:flex; gap:7px; }
.col { flex:1; min-width:0; }

/* RESULTS BOX */
.rbox { display:flex; gap:12px; align-items:center; background:#f8faff; border:1px solid #dde4f5; border-radius:5px; padding:7px 11px; }
.rmain { text-align:center; min-width:64px; }
.rscore { font-size:1.9rem; font-weight:900; color:#1a1a2e; }
.rlbl { font-size:7pt; color:#666; }
.rdet { flex:1; }
.ri { font-size:8pt; margin-bottom:2px; }

/* MISSIONS TABLE */
.mt { width:100%; border-collapse:collapse; font-size:7.5pt; }
.mt th { background:#2d3561; color:white; padding:3px 5px; text-align:left; font-weight:600; }
.mt td { padding:2px 5px; border-bottom:1px solid #eee; vertical-align:middle; }
.lh td { background:#1a1a2e; color:white; font-weight:600; font-size:7.5pt; padding:3px 5px; }
.lh2 td { background:#374151; }
.lh3 td { background:#92400e; }
.tc { text-align:center; }
.sm { font-size:7pt; }
.nd { color:#999; font-style:italic; font-size:7pt; }

/* SCORE BARS */
.sbar { background:#e5e7eb; border-radius:3px; height:7px; width:75px; display:inline-block; vertical-align:middle; }
.sbar-fill { background:linear-gradient(90deg,#3b82f6,#10b981); height:100%; border-radius:3px; }

/* COMP TABLE */
.ct { width:100%; border-collapse:collapse; font-size:8pt; }
.ct td { padding:2px 5px; border-bottom:1px solid #f0f0f0; }
.bc { width:55%; }
.cbar { background:#e5e7eb; border-radius:4px; height:9px; width:100%; }
.cbar-fill { background:linear-gradient(90deg,#8b5cf6,#3b82f6); height:100%; border-radius:4px; }

/* NOTIONS PAGE 2 */
.h1-lbl { font-size:8.5pt; font-weight:700; text-transform:uppercase; background:#1a1a2e; color:white; padding:3px 7px; margin:5px 0 4px; border-radius:3px; }
.h2-lbl { font-size:8pt; font-weight:700; text-transform:uppercase; background:#374151; color:white; padding:2px 7px; margin:5px 0 4px; border-radius:3px; }
.nb { margin-bottom:5px; padding:3px 6px; border-left:2px solid #3b82f6; background:#f8faff; }
.nt { font-weight:700; font-size:8pt; color:#1a1a2e; }
.nd { font-size:7.5pt; color:#333; margin:1px 0; }
.av { font-size:7pt; color:#059669; }
.ri { font-size:7pt; color:#dc2626; }
.ex { font-size:7pt; color:#7c3aed; margin-top:1px; }
.swot-t { width:100%; border-collapse:collapse; font-size:7pt; margin-top:2px; }
.swot-t th { background:#374151; color:white; padding:2px 4px; }
.swot-t td { border:1px solid #e5e7eb; padding:2px 4px; }
.bcg { display:grid; grid-template-columns:1fr 1fr; gap:2px; margin-top:2px; }
.bcg-c { background:#f3f4f6; border:1px solid #e5e7eb; padding:2px 4px; font-size:7pt; }
.bcg-c small { color:#666; }

/* PAGE 3 — PROFILE */
.prfbox { display:flex; align-items:center; gap:9px; background:#f0f4ff; border:1px solid #c7d2fe; border-radius:5px; padding:7px 10px; margin-bottom:7px; }
.prf-ic { font-size:1.8rem; }
.prf-ct { flex:1; }
.prf-n { font-size:8.5pt; font-weight:700; color:#1a1a2e; }
.prf-d { font-size:7.5pt; color:#444; margin:2px 0; }
.prf-c { font-size:7.5pt; color:#7c3aed; font-style:italic; }
.prf-st { display:flex; gap:8px; }
.ps { text-align:center; }
.ps-v { font-size:1.1rem; font-weight:700; color:#1a1a2e; }
.ps-l { font-size:6.5pt; color:#666; }

.str-item { display:flex; gap:7px; margin-bottom:4px; align-items:flex-start; }
.str-num { background:#10b981; color:white; border-radius:50%; width:17px; height:17px; display:flex; align-items:center; justify-content:center; font-size:7.5pt; font-weight:700; flex-shrink:0; }
.str-t { font-size:8pt; font-weight:600; }
.str-d { font-size:7pt; color:#555; }

.wk-item { margin-bottom:5px; border:1px solid #fde68a; border-radius:4px; overflow:hidden; }
.wk-hdr { display:flex; gap:5px; align-items:center; background:#fffbeb; padding:2px 5px; font-size:7.5pt; flex-wrap:wrap; }
.wk-num { background:#f59e0b; color:white; border-radius:50%; width:15px; height:15px; display:flex; align-items:center; justify-content:center; font-size:7pt; font-weight:700; flex-shrink:0; }
.wk-t { font-weight:600; flex:1; }
.wk-pri { font-size:6.5pt; color:#92400e; }
.wk-sc { font-weight:700; color:#dc2626; }
.wk-body { padding:3px 7px; font-size:7pt; }
.wk-n { color:#555; margin-bottom:1px; }
.wk-a { color:#1d4ed8; margin-bottom:1px; }
.wk-e { color:#059669; }
.empty { font-size:7.5pt; color:#666; font-style:italic; padding:4px; }
.ok { font-size:7.5pt; color:#059669; padding:4px; }

.wk { background:#f9fafb; border:1px solid #e5e7eb; border-radius:4px; margin-bottom:4px; overflow:hidden; }
.wk-h { background:#374151; color:white; padding:2px 7px; font-size:7.5pt; font-weight:600; }
.wk-red .wk-h { background:#dc2626; }
.wk-b { padding:3px 7px; }
.tk { font-size:7pt; color:#374151; margin-bottom:1px; }

.ind-t { width:100%; border-collapse:collapse; font-size:7.5pt; }
.ind-t td { padding:3px 5px; border-bottom:1px solid #e5e7eb; }
.ind-t td:first-child { width:28%; }

/* PAGE 4 */
.qi { font-size:7pt; color:#666; font-style:italic; margin-bottom:4px; }
.qi-item { margin-bottom:5px; font-size:7.5pt; }
.qn { font-weight:700; color:#1a1a2e; margin-right:2px; }
.al { border-bottom:1px solid #bbb; margin:2px 0 2px 13px; height:12pt; }
.qscore { margin-top:5px; font-size:7.5pt; font-weight:600; color:#1a1a2e; border-top:1px solid #e5e7eb; padding-top:3px; }

.memo-t { width:100%; border-collapse:collapse; font-size:7pt; }
.memo-t th { background:#1a1a2e; color:white; padding:2px 4px; font-weight:600; }
.memo-t td { border:1px solid #e5e7eb; padding:2px 4px; height:16px; }
.memo-key { font-weight:600; background:#f8faff; }

.mmap { background:#f8faff; border:1px solid #dde4f5; border-radius:5px; padding:7px; text-align:center; }
.mmap-c { background:#1a1a2e; color:white; border-radius:50%; width:64px; height:64px; display:inline-flex; align-items:center; justify-content:center; font-size:7pt; font-weight:700; margin:0 auto 7px; line-height:1.2; }
.mmap-grid { display:grid; grid-template-columns:1fr 1fr; gap:5px; }
.branch { background:white; border:1px solid #dde4f5; border-radius:4px; padding:4px; }
.br-t { font-size:7.5pt; font-weight:700; color:#1a1a2e; border-bottom:1px solid #e5e7eb; padding-bottom:2px; margin-bottom:2px; }
.br-item { font-size:7pt; color:#555; border-bottom:1px dashed #eee; padding:2px 0; }

.teacher-s { background:#fffbeb; border:1px solid #fde68a; }
.teach-t { width:100%; border-collapse:collapse; font-size:7.5pt; margin-bottom:4px; }
.teach-t td { border:1px solid #fde68a; padding:2px 5px; }
.td { font-weight:600; color:#92400e; }
.teach-r { font-size:7pt; margin-bottom:3px; }
.teach-r ul { margin-left:13px; }
.teach-r li { margin-bottom:1px; }
.teach-d { font-size:7.5pt; font-weight:600; color:#92400e; }

/* FOOTER */
.pf { position:absolute; bottom:7mm; left:13mm; right:13mm; text-align:center; font-size:7pt; color:#999; border-top:1px solid #eee; padding-top:3px; }

/* PRINT */
@media print {
  @page { size:A4 portrait; margin:0; }
  body { background:white; }
  .page { width:100%; min-height:auto; margin:0; padding:11mm 13mm 14mm; box-shadow:none; page-break-after:always; page-break-inside:avoid; }
  .page:last-child { page-break-after:auto; }
  .print-btn-bar { display:none !important; }
  * { -webkit-print-color-adjust:exact !important; print-color-adjust:exact !important; }
}`;
  }

  // ----------------------------------------------------------
  // ENTRÉE PUBLIQUE
  // ----------------------------------------------------------
  function open(gameState) {
    const a    = analyze(gameState);
    const html =
      '<!DOCTYPE html><html lang="fr"><head>'
      + '<meta charset="UTF-8"/>'
      + '<meta name="viewport" content="width=device-width,initial-scale=1.0"/>'
      + '<title>Synthèse — ' + (gameState.player.name||'Agent') + ' — Escape Game STMG</title>'
      + '<style>' + css() + '</style>'
      + '</head><body>'
      + '<div class="print-btn-bar" style="position:fixed;top:0;left:0;right:0;z-index:999;'
      + 'background:#1a1a2e;padding:7px 14px;display:flex;gap:8px;align-items:center">'
      + '<span style="color:white;font-family:Arial;font-size:12px;font-weight:700;flex:1">'
      + '📄 Synthèse 4 pages — ' + (gameState.player.name||'Agent') + ' (' + (gameState.player.class||'') + ')'
      + '</span>'
      + '<button onclick="window.print()" style="background:#3b82f6;color:white;border:none;'
      + 'padding:5px 13px;border-radius:4px;cursor:pointer;font-size:11px">🖨️ Imprimer</button>'
      + '<button onclick="window.print()" style="background:#10b981;color:white;border:none;'
      + 'padding:5px 13px;border-radius:4px;cursor:pointer;font-size:11px">💾 Enregistrer en PDF</button>'
      + '<button onclick="window.close()" style="background:#6b7280;color:white;border:none;'
      + 'padding:5px 13px;border-radius:4px;cursor:pointer;font-size:11px">✕ Fermer</button>'
      + '</div>'
      + '<div style="padding-top:48px">'
      + page1(gameState, a)
      + page2()
      + page3(gameState, a)
      + page4(gameState, a)
      + '</div>'
      + '</body></html>';

    const win = window.open('', '_blank', 'width=960,height=720,scrollbars=yes');
    if (!win) {
      alert('Veuillez autoriser les pop-ups pour générer la synthèse.\n\n'
          + 'Dans Chrome : cliquez sur l\'icône 🚫 dans la barre d\'adresse → "Toujours autoriser".');
      return;
    }
    win.document.write(html);
    win.document.close();
  }

  return { open };

})();
