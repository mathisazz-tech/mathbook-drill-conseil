/* MathDrill — mini-cases sur exhibits (2/4) : familles 6 à 10. Exhibits originaux. */
var EXDATA = EXDATA || { cases: [], fam: {} };
(function (X) {
  "use strict";
  function T(t, u, h, r, n) { return { k: "t", t: t, u: u, h: h, r: r, n: n }; }
  function B(t, u, x, s, n, o) { return { k: "b", t: t, u: u, x: x, s: s, n: n, stack: !!(o && o.stack), dec: o && o.dec, hz: !!(o && o.hz) }; }
  function K(id, f, sec, t, c, ask, x, st, so) { X.cases.push({ id: id, f: f, sec: sec, t: t, c: c, ask: ask, x: x, st: st, so: so }); }
  Object.assign(X.fam, { 6: "Point mort et coûts fixes", 7: "Capacité et goulots", 8: "Investissement et retour", 9: "Valorisation par multiples", 10: "LBO et rendement" });

  // ================= 6. Point mort =================
  K("X026", 6, "Cinéma", "Combien de spectateurs pour être rentable ?",
    "Un exploitant ouvre un cinéma de 5 salles. Le distributeur du film reprend la moitié du prix du billet. La confiserie rapporte en plus.",
    "« Combien de spectateurs faut-il par an pour couvrir les coûts ? »",
    [T("Hypothèses du cinéma", "", ["Indicateur", "Valeur"], [["Frais fixes annuels", "1,2 M€"], ["Prix moyen du billet", "10 €"], ["Part reversée au distributeur", "50 %"], ["Marge confiserie par spectateur", "3 €"], ["Salles × places", "5 × 200"], ["Séances par salle et par jour", "4"], ["Jours d'ouverture", "360"]])],
    [{ q: "Quelle marge garde le cinéma par spectateur (€) ?", o: ["Calculer la marge par spectateur, puis fixes ÷ marge", "Fixes ÷ prix du billet", "Fixes ÷ nombre de places", "Prix × places"], ok: 0,
       a: 8, u: "€", tol: 0.1, e: "10*0.5+3", m: ["Billet : 10 × 50 % = 5 €", "+ confiserie 3 € = 8 €"], p: "Oublier la part du distributeur : le cinéma ne garde pas 10 €." },
     { q: "Combien de spectateurs au point mort (milliers par an) ?", a: 150, u: "k", tol: 1, e: "1200/8", m: ["1 200 k€ ÷ 8 € = 150 k spectateurs"] },
     { q: "Quel taux de remplissage des places cela suppose-t-il (%) ?", h: "Places disponibles par an = salles × places × séances × jours.", a: 10.4, u: "%", tol: 0.3, e: "150000/(5*200*4*360)*100",
       m: ["5 × 200 × 4 × 360 = 1 440 000 places par an", "150 000 ÷ 1 440 000 ≈ 10,4 %", "Astuce : 150 ÷ 1 440 ≈ 15 ÷ 144 ≈ 0,104"] }],
    "Le point mort est à 150 000 spectateurs, soit 10 % de remplissage : c'est atteignable (un cinéma remplit souvent 15 à 20 %). La confiserie pèse lourd : 3 € sur 8 de marge.");

  K("X027", 6, "Santé", "Un centre dentaire",
    "Un groupe ouvre un centre dentaire. Le centre est ouvert 250 jours par an. Un fauteuil permet au maximum 12 actes par jour.",
    "« Combien de fauteuils faut-il pour être rentable ? »",
    [T("Hypothèses", "", ["Indicateur", "Valeur"], [["Frais fixes annuels", "900 k€"], ["Prix moyen d'un acte", "120 €"], ["Coûts variables", "40 % du prix"], ["Jours d'ouverture", "250"], ["Actes max par fauteuil et par jour", "12"]])],
    [{ q: "Marge par acte (€) ?", o: ["Marge par acte, puis actes au point mort, puis fauteuils nécessaires", "Fixes ÷ prix", "Fauteuils × actes × prix", "Prix × 40 %"], ok: 0,
       a: 72, u: "€", tol: 0.5, e: "120*0.6", m: ["120 × 60 % = 72 €"] },
     { q: "Actes par an au point mort ?", a: 12500, u: "actes", tol: 50, e: "900000/72", m: ["900 000 ÷ 72 = 12 500", "Astuce : 72 × 12 500 = 72 × 100 000 ÷ 8 = 900 000"] },
     { q: "Actes par jour au point mort ?", a: 50, u: "actes", tol: 0.5, e: "12500/250", m: ["12 500 ÷ 250 = 50"] },
     { q: "Nombre minimal de fauteuils ?", a: 5, u: "fauteuils", tol: 0, e: "Math.ceil(50/12)", m: ["50 ÷ 12 ≈ 4,2", "On arrondit au-dessus : 5 fauteuils"], p: "Arrondir à 4 : on ne peut pas avoir 0,2 fauteuil." }],
    "Il faut 50 actes par jour, donc au moins 5 fauteuils, avec un remplissage de 83 % (50 ÷ 60). C'est tendu : prévoir 6 fauteuils ou viser des actes plus chers.");

  K("X028", 6, "Logiciel freemium", "Le modèle gratuit est-il tenable ?",
    "Un éditeur propose une application gratuite et une version payante. Seuls 5 % des utilisateurs paient.",
    "« Combien d'utilisateurs payants faut-il pour couvrir nos coûts fixes ? »",
    [T("Hypothèses", "", ["Indicateur", "Valeur"], [["Frais fixes", "6 M€ / an"], ["Prix de la version payante", "10 € / mois"], ["Coût variable par utilisateur payant", "2 € / mois"], ["Coût variable par utilisateur gratuit", "0,40 € / mois"], ["Part d'utilisateurs payants", "5 %"]])],
    [{ q: "Sans compter les gratuits, combien de payants au point mort (milliers) ?", o: ["Marge annuelle par payant, puis fixes ÷ marge", "Fixes ÷ prix mensuel", "Fixes × 5 %", "Utilisateurs × prix"], ok: 0,
       a: 62.5, u: "k", tol: 0.5, e: "6000/((10-2)*12)", m: ["(10 − 2) × 12 = 96 € par an", "6 000 k€ ÷ 96 = 62,5 k payants"] },
     { q: "Combien coûtent par an les gratuits qui accompagnent un payant (€) ?", h: "Avec 5 % de payants, il y a 19 gratuits par payant.", a: 91.2, u: "€", tol: 0.5, e: "19*0.4*12",
       m: ["95 % ÷ 5 % = 19 gratuits par payant", "19 × 0,40 = 7,60 € par mois", "× 12 = 91,2 € par an"] },
     { q: "En comptant les gratuits, combien de payants au point mort (milliers) ?", a: 1250, u: "k", tol: 15, e: "6000/(96-91.2)",
       m: ["Marge nette par payant : 96 − 91,2 = 4,8 € par an", "6 000 k€ ÷ 4,8 = 1 250 k payants", "Soit 25 M d'utilisateurs au total"] }],
    "Le modèle ne tient pas : les gratuits mangent 95 % de la marge des payants. Il faut soit réduire le coût d'un gratuit, soit convertir beaucoup plus (à 10 % de payants, il n'y a plus que 9 gratuits par payant).");

  K("X029", 6, "Transport aérien", "Remplissage au point mort d'un vol",
    "Une compagnie étudie une ligne opérée en avion de 180 places.",
    "« À partir de combien de passagers le vol est-il rentable ? Et si on baisse les prix de 10 % ? »",
    [T("Un vol", "", ["Indicateur", "Valeur"], [["Places", "180"], ["Coût complet du vol", "18 000 €"], ["Prix moyen du billet", "120 €"]], "Le coût du vol ne dépend presque pas du nombre de passagers.")],
    [{ q: "Combien de passagers au point mort ?", o: ["Coût du vol ÷ prix moyen", "Places × prix", "Coût ÷ places", "Prix ÷ coût"], ok: 0,
       a: 150, u: "passagers", tol: 0.5, e: "18000/120", m: ["18 000 ÷ 120 = 150"] },
     { q: "Taux de remplissage au point mort (%) ?", a: 83.3, u: "%", tol: 0.5, e: "150/180*100", m: ["150 ÷ 180 = 5/6 ≈ 83 %"] },
     { q: "Avec des prix baissés de 10 %, remplissage au point mort (%) ?", a: 92.6, u: "%", tol: 0.5, e: "18000/108/180*100",
       m: ["Nouveau prix : 108 €", "18 000 ÷ 108 ≈ 167 passagers", "167 ÷ 180 ≈ 93 %"] }],
    "Le vol est rentable à 83 % de remplissage. Une baisse de prix de 10 % pousse le point mort à 93 % : il faudrait presque remplir l'avion. La baisse n'a de sens que si elle fait gagner beaucoup de passagers.");

  K("X030", 6, "Logistique", "Faut-il automatiser l'entrepôt ?",
    "Un logisticien hésite à automatiser son entrepôt. Ses volumes croissent de 10 % par an.",
    "« À partir de quel volume l'automatisation devient-elle rentable, et quand y serons-nous ? »",
    [T("Deux options", "", ["", "Manuel", "Automatisé"], [["Coût fixe annuel", "200 k€", "1 000 k€"], ["Coût par colis", "2,00 €", "0,40 €"]], "Volume actuel : 400 k colis par an.")],
    [{ q: "À partir de combien de colis l'automatisation coûte-t-elle moins cher (milliers) ?", o: ["Écart de fixes ÷ écart de coût par colis", "Somme des fixes ÷ somme des coûts", "Fixe automatisé ÷ coût manuel", "Comparer les coûts au volume actuel seulement"], ok: 0,
       a: 500, u: "k", tol: 2, e: "(1000-200)/(2-0.4)", m: ["800 k€ de fixes en plus", "1,60 € économisés par colis", "800 ÷ 1,6 = 500 k colis"] },
     { q: "Dans combien d'années dépasse-t-on ce seuil ?", a: 3, u: "ans", tol: 0, e: "3", m: ["400 → 440 → 484 → 532", "On dépasse 500 k la 3ᵉ année"] },
     { q: "Coût par colis automatisé à 600 k colis (€) ?", a: 2.07, u: "€", tol: 0.03, e: "1000/600+0.4", m: ["1 000 ÷ 600 ≈ 1,67 €", "+ 0,40 = 2,07 € (contre 200 ÷ 600 + 2 = 2,33 € en manuel)"] }],
    "L'automatisation devient rentable à 500 k colis, atteints dans 3 ans. Si le projet prend 2 ans, il faut lancer maintenant. Risque : un ralentissement de la croissance repousserait le seuil.");

  // ================= 7. Capacité et goulots =================
  K("X031", 7, "Boulangerie industrielle", "Trouver le goulot",
    "Une ligne de production enchaîne trois postes. Elle tourne 8 heures par jour. La demande est de 7 000 kg par jour.",
    "« Le client veut absorber 20 % de demande en plus. Que faut-il faire ? »",
    [B("Capacité par poste", "kg/h", ["Pétrissage", "Cuisson", "Emballage"], [{ n: "Capacité", v: [1200, 900, 1000] }], "Les postes sont en série : chaque kilo passe par les trois.", { hz: true })],
    [{ q: "Quelle est la capacité de la ligne (kg par jour) ?", o: ["Capacité du poste le plus lent × heures", "Somme des capacités × heures", "Moyenne des capacités × heures", "Capacité du poste le plus rapide × heures"], ok: 0,
       a: 7200, u: "kg", tol: 10, e: "900*8", m: ["Goulot : la cuisson, 900 kg/h", "900 × 8 = 7 200 kg par jour"], p: "Additionner les postes : ils sont en série, pas en parallèle." },
     { q: "Taux d'utilisation du goulot aujourd'hui (%) ?", a: 97.2, u: "%", tol: 0.3, e: "7000/7200*100", m: ["7 000 ÷ 7 200 ≈ 97 %"] },
     { q: "Avec +20 % de demande, combien d'heures par jour doit tourner la cuisson ?", a: 9.33, u: "h", tol: 0.05, e: "7000*1.2/900", m: ["7 000 × 1,2 = 8 400 kg", "8 400 ÷ 900 ≈ 9,3 h"] }],
    "La cuisson est le goulot, déjà à 97 %. Pour +20 %, il faut 9,3 h de cuisson par jour : allonger la cuisson d'environ 1h20 (équipe décalée) coûte bien moins qu'un nouveau four. Les autres postes suivent : pétrissage 7 h, emballage 8,4 h.");

  K("X032", 7, "Hôpital", "Plus de patients sans plus de lits",
    "Un hôpital de 200 lits veut accueillir plus de patients sans construire.",
    "« Combien de patients de plus si on réduit la durée moyenne de séjour à 4 jours ? »",
    [T("Activité", "", ["Indicateur", "Valeur"], [["Lits", "200"], ["Taux d'occupation cible", "85 %"], ["Durée moyenne de séjour (DMS)", "5 jours"]])],
    [{ q: "Combien de patients par an aujourd'hui ?", o: ["Journées-lits disponibles × occupation ÷ durée de séjour", "Lits × 365", "Lits ÷ durée de séjour", "Lits × occupation × durée"], ok: 0,
       a: 12410, u: "patients", tol: "r1", e: "200*365*0.85/5", m: ["200 × 85 % = 170 lits occupés en moyenne", "170 × 365 = 62 050 journées", "÷ 5 jours = 12 410 patients"] },
     { q: "Patients supplémentaires par an avec une DMS de 4 jours ?", a: 3103, u: "patients", tol: "r2", e: "200*365*0.85/4-200*365*0.85/5", m: ["62 050 ÷ 4 ≈ 15 510", "15 510 − 12 410 ≈ 3 100 patients (+25 %)"] }],
    "Réduire la DMS d'un jour libère 25 % de capacité, soit environ 3 100 patients par an, l'équivalent de 50 lits. Levier : sorties plus rapides (soins de suite, hospitalisation à domicile).");

  K("X033", 7, "Centre d'appels", "Dimensionner les équipes",
    "Un service client reçoit 12 000 appels par jour.",
    "« Combien de conseillers faut-il, et combien en économiserait un nouvel outil ? »",
    [T("Données", "", ["Indicateur", "Valeur"], [["Appels par jour", "12 000"], ["Durée moyenne d'un appel", "6 min"], ["Temps productif par conseiller", "7 h / jour"], ["Taux d'occupation des conseillers", "80 %"]])],
    [{ q: "Combien d'heures d'appels par jour ?", o: ["Charge totale en heures ÷ heures utiles par conseiller", "Appels ÷ conseillers", "Appels × 7 h", "Durée × conseillers"], ok: 0,
       a: 1200, u: "h", tol: 5, e: "12000*6/60", m: ["12 000 × 6 min = 72 000 min = 1 200 h"] },
     { q: "Combien de conseillers faut-il ?", a: 215, u: "conseillers", tol: 1, e: "Math.ceil(1200/(7*0.8))", m: ["Heures utiles : 7 × 80 % = 5,6 h", "1 200 ÷ 5,6 ≈ 214,3, donc 215"] },
     { q: "Si l'outil ramène la durée d'appel à 5 minutes, combien de conseillers économise-t-on ?", a: 36, u: "conseillers", tol: 1, e: "Math.ceil(1200/5.6)-Math.ceil(1000/5.6)", m: ["1 000 h ÷ 5,6 ≈ 178,6, donc 179", "215 − 179 = 36"] }],
    "Il faut 215 conseillers. Une minute de moins par appel en économise 36 (−17 %). Si un conseiller coûte 40 k€, l'outil vaut jusqu'à 1,4 M€ par an.");

  K("X034", 7, "Station de ski", "Pourquoi les files d'attente ?",
    "Une station reçoit 9 000 skieurs les jours de pic. Chaque skieur fait en moyenne 8 montées sur 6 heures de ski.",
    "« Les clients se plaignent des files d'attente. Faut-il une nouvelle remontée ? »",
    [B("Débit des remontées", "personnes/h", ["Télésiège A", "Télésiège B", "Téléski C"], [{ n: "Débit", v: [2400, 1800, 900] }], "", { hz: true })],
    [{ q: "Combien de montées sont demandées par heure ?", o: ["Comparer montées demandées par heure et débit total", "Skieurs ÷ remontées", "Débit × 6 h", "Skieurs × 8"], ok: 0,
       a: 12000, u: "montées/h", tol: 50, e: "9000*8/6", m: ["9 000 × 8 = 72 000 montées", "÷ 6 h = 12 000 par heure"] },
     { q: "Débit total des remontées (par heure) ?", a: 5100, u: "personnes/h", tol: 10, e: "2400+1800+900", m: ["2 400 + 1 800 + 900 = 5 100"] },
     { q: "Ratio demande / capacité ?", a: 2.35, u: "×", tol: 0.05, e: "12000/5100", m: ["12 000 ÷ 5 100 ≈ 2,35"] }],
    "La demande dépasse 2,3 fois la capacité : les skieurs passent plus de temps en file qu'à skier, et font en réalité bien moins de 8 montées. Une remontée de plus ne suffit pas ; il faut aussi lisser la demande (forfaits à horaires, prix les jours de pic).");

  K("X035", 7, "Restaurant", "Accélérer la rotation des tables",
    "Un restaurant sert le dîner de 19 h à 22 h. Ticket moyen : 35 €.",
    "« Que gagnerait-on à faire passer la durée du repas de 1 h 30 à 1 h ? »",
    [T("Salle", "", ["Indicateur", "Valeur"], [["Tables", "40 tables de 4"], ["Service du soir", "3 h"], ["Durée moyenne d'un repas", "1 h 30"], ["Taux de remplissage des places", "75 %"], ["Ticket moyen", "35 €"]])],
    [{ q: "Combien de couverts servis par soir aujourd'hui ?", o: ["Places × rotations × remplissage", "Tables × 4", "Places × 3 h", "Tables × remplissage"], ok: 0,
       a: 240, u: "couverts", tol: 1, e: "160*(3/1.5)*0.75", m: ["160 places", "3 h ÷ 1 h 30 = 2 rotations : 320 couverts possibles", "× 75 % = 240"] },
     { q: "CA du dîner par soir (€) ?", a: 8400, u: "€", tol: 20, e: "240*35", m: ["240 × 35 = 8 400 €"] },
     { q: "CA supplémentaire par soir avec des repas d'une heure, au même remplissage (€) ?", a: 4200, u: "€", tol: 20, e: "160*3*0.75*35-8400", m: ["3 rotations : 160 × 3 × 75 % = 360 couverts", "+120 couverts × 35 € = 4 200 €"] }],
    "Une heure de repas au lieu de 1 h 30 pourrait ajouter 50 % de CA, mais seulement si la demande existe le soir (clients refusés aujourd'hui). Sinon on remplit moins. Vérifier les refus de réservation.");

  // ================= 8. Investissement et retour =================
  K("X036", 8, "Industrie", "Panneaux solaires sur l'usine",
    "Une usine envisage de couvrir son toit de panneaux solaires.",
    "« Le projet vaut-il le coup ? »",
    [T("Projet", "", ["Indicateur", "Valeur"], [["Investissement", "2 M€"], ["Économie d'électricité", "400 k€ / an"], ["Durée de vie", "20 ans"], ["Facteur d'annuité 20 ans à 8 %", "≈ 9,8"]], "Facteur d'annuité : valeur actuelle de 1 € reçu chaque année pendant 20 ans.")],
    [{ q: "Délai de récupération (ans) ?", o: ["Investissement ÷ économie annuelle", "Économie ÷ investissement", "Investissement × durée", "Durée ÷ investissement"], ok: 0,
       a: 5, u: "ans", tol: 0.05, e: "2000/400", m: ["2 000 ÷ 400 = 5 ans"] },
     { q: "Valeur actuelle nette à 8 % (M€) ?", a: 1.92, u: "M€", tol: 0.05, e: "0.4*9.8-2", m: ["0,4 × 9,8 = 3,92 M€", "3,92 − 2 = 1,92 M€"], p: "Prendre 0,4 × 20 = 8 M€ : sans actualisation, on surestime fortement." }],
    "Oui : remboursé en 5 ans sur 20, VAN de 1,9 M€ à 8 %. Risques : prix futur de l'électricité, état du toit, rendement des panneaux qui baisse avec le temps.");

  K("X037", 8, "Industrie agroalimentaire", "Remplacer une machine",
    "Une ligne produit 10 M€ de marchandises par an. La machine actuelle est vieille et génère beaucoup de rebuts.",
    "« Faut-il remplacer la machine ? »",
    [T("Comparaison", "", ["", "Machine actuelle", "Nouvelle machine"], [["Investissement", "–", "1,5 M€"], ["Maintenance annuelle", "300 k€", "100 k€"], ["Taux de rebut", "4 %", "1 %"]], "Production : 10 M€ par an ; un produit rebuté est perdu.")],
    [{ q: "Économie annuelle totale (k€) ?", o: ["Additionner l'économie de maintenance et celle de rebuts", "Économie de maintenance seule", "Écart de rebut en points seulement", "Investissement ÷ maintenance"], ok: 0,
       a: 500, u: "k€", tol: 2, e: "(300-100)+0.03*10000", m: ["Maintenance : 300 − 100 = 200 k€", "Rebuts : 3 points × 10 M€ = 300 k€", "Total : 500 k€"] },
     { q: "Délai de récupération (ans) ?", a: 3, u: "ans", tol: 0.05, e: "1500/500", m: ["1 500 ÷ 500 = 3 ans"] }],
    "La machine est remboursée en 3 ans, dont 60 % grâce à la baisse des rebuts. Point à vérifier : l'arrêt de la ligne pendant l'installation.");

  K("X038", 8, "Distribution", "Rénover tout le parc de magasins ?",
    "Une enseigne a rénové 5 magasins tests. Elle compare leur CA à celui des magasins non rénovés.",
    "« Le CA des magasins rénovés progresse de 8 %. On lance la rénovation des 50 magasins ? »",
    [T("Test de rénovation", "", ["Indicateur", "Valeur"], [["Croissance du CA, magasins rénovés", "+8 %"], ["Croissance du CA, magasins non rénovés", "+1 %"], ["CA moyen d'un magasin", "5 M€"], ["Marge sur coûts variables", "40 %"], ["Coût de rénovation par magasin", "400 k€"], ["Magasins du parc", "50"]])],
    [{ q: "Quel gain de CA par magasin attribuer à la rénovation (k€) ?", o: ["Écart de croissance avec les magasins non rénovés × CA", "+8 % × CA", "+1 % × CA", "+9 % × CA"], ok: 0,
       a: 350, u: "k€", tol: 2, e: "(0.08-0.01)*5000", m: ["8 − 1 = 7 points vraiment dus à la rénovation", "7 % × 5 M€ = 350 k€"], p: "Prendre +8 % : 1 point aurait eu lieu de toute façon." },
     { q: "Marge additionnelle par magasin (k€) ?", a: 140, u: "k€", tol: 1, e: "350*0.4", m: ["350 × 40 % = 140 k€"] },
     { q: "Délai de récupération (ans) ?", a: 2.86, u: "ans", tol: 0.05, e: "400/140", m: ["400 ÷ 140 ≈ 2,9 ans"] }],
    "Le payback est de moins de 3 ans par magasin : on peut lancer, en commençant par les magasins qui ressemblent le plus aux tests. Limite : 5 magasins est un petit échantillon, et l'effet nouveauté peut s'estomper.");

  K("X039", 8, "Énergie", "Deux projets, une seule enveloppe",
    "Une entreprise ne peut financer qu'un projet sur deux. Taux d'actualisation : 10 %.",
    "« Lequel choisir ? »",
    [T("Flux de trésorerie", "M€", ["Année", "0", "1", "2"], [["Projet A", "−100", "60", "60"], ["Projet B", "−100", "0", "130"]], "Facteurs d'actualisation à 10 % : année 1 ≈ 0,91 ; année 2 ≈ 0,83.")],
    [{ q: "VAN du projet A (M€) ?", o: ["Actualiser chaque flux et additionner", "Additionner les flux sans actualiser", "Comparer seulement les flux de l'année 2", "Comparer les délais de récupération seulement"], ok: 0,
       a: 4.4, u: "M€", tol: 0.5, e: "-100+60*0.91+60*0.83", m: ["60 × 0,91 = 54,6 ; 60 × 0,83 = 49,8", "−100 + 54,6 + 49,8 = 4,4 M€"] },
     { q: "VAN du projet B (M€) ?", a: 7.9, u: "M€", tol: 0.5, e: "-100+130*0.83", m: ["130 × 0,83 = 107,9", "−100 + 107,9 = 7,9 M€"] },
     { q: "Délai de récupération du projet A (ans) ?", a: 1.67, u: "ans", tol: 0.05, e: "1+40/60", m: ["Après l'année 1, il reste 40 à récupérer", "40 ÷ 60 = 0,67, soit 1,67 an"] }],
    "B crée plus de valeur (7,9 contre 4,4 M€), mais A rembourse plus vite (1,7 an contre 2). Choisir B, sauf si l'entreprise a une contrainte de trésorerie ou si le flux de l'année 2 de B est incertain.");

  K("X040", 8, "Flotte d'entreprise", "Passer la flotte à l'électrique",
    "Une entreprise a 500 véhicules de service, gardés 6 ans.",
    "« Passer à l'électrique coûte plus cher à l'achat. Est-ce rentable ? »",
    [T("Coûts par véhicule", "k€", ["", "Thermique", "Électrique"], [["Prix d'achat", "30", "40"], ["Énergie par an", "4,0", "1,5"], ["Entretien par an", "1,5", "0,8"]], "Durée de détention : 6 ans ; flotte : 500 véhicules.")],
    [{ q: "Économie annuelle par véhicule (k€) ?", o: ["Économies annuelles, puis payback et gain sur la durée", "Comparer les prix d'achat", "Comparer l'énergie seule", "Additionner tous les coûts sans les durées"], ok: 0,
       a: 3.2, u: "k€", tol: 0.05, e: "(4-1.5)+(1.5-0.8)", m: ["Énergie : 4 − 1,5 = 2,5", "Entretien : 1,5 − 0,8 = 0,7", "Total : 3,2 k€ par an"] },
     { q: "Délai de récupération du surcoût (ans) ?", a: 3.1, u: "ans", tol: 0.05, e: "10/3.2", m: ["10 ÷ 3,2 ≈ 3,1 ans"] },
     { q: "Gain total sur 6 ans pour la flotte (M€) ?", a: 4.6, u: "M€", tol: 0.05, e: "(3.2*6-10)*500/1000", m: ["3,2 × 6 = 19,2 k€ d'économies", "− 10 k€ de surcoût = 9,2 k€", "× 500 = 4,6 M€"] }],
    "Oui : le surcoût est remboursé en 3 ans et la flotte gagne 4,6 M€ sur 6 ans, sans compter la valeur de revente. Risques : prix de l'électricité, bornes de recharge à installer.");

  // ================= 9. Valorisation par multiples =================
  K("X041", 9, "Équipement industriel", "Valoriser par les comparables",
    "Un fonds veut valoriser une cible avec un EBITDA de 50 M€ et une dette nette de 150 M€.",
    "« À combien valorises-tu les fonds propres de la cible ? »",
    [T("Sociétés comparables", "M€", ["Société", "Valeur d'entreprise", "EBITDA"], [["A", "1 200", "100"], ["B", "900", "90"], ["C", "1 100", "100"], ["D", "2 000", "160"]])],
    [{ q: "Quel est le multiple VE/EBITDA médian ?", o: ["Calculer chaque multiple, puis prendre la médiane", "Somme des VE ÷ somme des EBITDA", "Le multiple le plus haut", "VE moyenne ÷ EBITDA de la cible"], ok: 0,
       a: 11.5, u: "×", tol: 0.1, e: "(11+12)/2", m: ["A 12 ; B 10 ; C 11 ; D 12,5", "Rangés : 10 ; 11 ; 12 ; 12,5", "Médiane : (11 + 12) ÷ 2 = 11,5"] },
     { q: "Valeur d'entreprise de la cible (M€) ?", a: 575, u: "M€", tol: 3, e: "11.5*50", m: ["11,5 × 50 = 575 M€"] },
     { q: "Valeur des fonds propres (M€) ?", a: 425, u: "M€", tol: 3, e: "11.5*50-150", m: ["575 − 150 = 425 M€"], p: "Oublier de retirer la dette nette : la VE revient aux prêteurs et aux actionnaires." }],
    "Fonds propres autour de 425 M€ (fourchette 350 à 475 M€ avec les multiples extrêmes 10× et 12,5×). Il faut vérifier que les comparables ont la même croissance et la même marge.");

  K("X042", 9, "Agroalimentaire coté", "Valoriser par le PER",
    "Une société a un résultat net de 60 M€ et 10 M d'actions.",
    "« Quel prix par action justifient les comparables ? »",
    [T("Comparables cotés", "€", ["Société", "Cours", "Bénéfice par action"], [["A", "40", "2"], ["B", "30", "2"], ["C", "45", "3"]])],
    [{ q: "PER moyen des comparables ?", o: ["Cours ÷ bénéfice par action pour chacun, puis la moyenne", "Moyenne des cours", "Bénéfice ÷ cours", "Somme des cours ÷ 3"], ok: 0,
       a: 16.7, u: "×", tol: 0.1, e: "(20+15+15)/3", m: ["A : 20 ; B : 15 ; C : 15", "Moyenne : 50 ÷ 3 ≈ 16,7"] },
     { q: "Valeur des fonds propres (M€) ?", a: 1000, u: "M€", tol: 10, e: "60*50/3", m: ["16,7 × 60 = 1 000 M€ (50 ÷ 3 × 60 = 1 000)"] },
     { q: "Prix par action (€) ?", a: 100, u: "€", tol: 1, e: "1000/10", m: ["1 000 ÷ 10 = 100 €", "Contrôle : bénéfice par action 6 € × 16,7 = 100 €"] }],
    "Environ 100 € par action avec le PER moyen, 90 € avec la médiane (15). L'écart vient de A, qui cote cher : comprendre pourquoi (croissance ?) avant de le garder.");

  K("X043", 9, "Distribution spécialisée", "La prime d'une offre publique",
    "Un acheteur propose 65 € par action pour une société cotée à 50 €. La cible a 20 M d'actions, une dette nette de 300 M€ et un EBITDA de 150 M€.",
    "« Quel multiple paie-t-on vraiment ? »",
    [T("Cible", "", ["Indicateur", "Valeur"], [["Cours avant l'offre", "50 €"], ["Prix offert", "65 €"], ["Nombre d'actions", "20 M"], ["Dette nette", "300 M€"], ["EBITDA", "150 M€"]])],
    [{ q: "Prime offerte (%) ?", o: ["(Prix offert − cours) ÷ cours", "(Prix offert − cours) ÷ prix offert", "Prix offert ÷ EBITDA", "Cours ÷ prix offert"], ok: 0,
       a: 30, u: "%", tol: 0.3, e: "(65-50)/50*100", m: ["15 ÷ 50 = 30 %"] },
     { q: "Valeur d'entreprise implicite (M€) ?", a: 1600, u: "M€", tol: 5, e: "65*20+300", m: ["Fonds propres : 65 × 20 = 1 300", "+ dette nette 300 = 1 600 M€"] },
     { q: "Multiple VE/EBITDA payé ?", a: 10.7, u: "×", tol: 0.1, e: "1600/150", m: ["1 600 ÷ 150 ≈ 10,7×", "Avant l'offre : 1 300 ÷ 150 ≈ 8,7×"] }],
    "L'acheteur paie 10,7× l'EBITDA, contre 8,7× avant l'offre. Pour que l'opération crée de la valeur, il faut des synergies qui couvrent les 300 M€ de prime.");

  K("X044", 9, "Matériaux", "Somme des parties",
    "Un groupe coté a trois activités. Sa capitalisation boursière est de 900 M€ et sa dette nette de 1 200 M€.",
    "« Un activiste dit que le groupe vaut plus découpé. A-t-il raison ? »",
    [T("Activités", "", ["Activité", "EBITDA (M€)", "Multiple des pure players"], [["Ciment", "200", "7×"], ["Granulats", "100", "9×"], ["Négoce", "50", "5×"]])],
    [{ q: "Valeur d'entreprise par somme des parties (M€) ?", o: ["EBITDA × multiple par activité, puis additionner", "EBITDA total × multiple moyen", "Capitalisation + dette", "EBITDA total × multiple le plus haut"], ok: 0,
       a: 2550, u: "M€", tol: 10, e: "200*7+100*9+50*5", m: ["1 400 + 900 + 250 = 2 550 M€"] },
     { q: "Valeur des fonds propres (M€) ?", a: 1350, u: "M€", tol: 10, e: "2550-1200", m: ["2 550 − 1 200 = 1 350 M€"] },
     { q: "Décote du cours par rapport à la somme des parties (%) ?", a: 33.3, u: "%", tol: 0.5, e: "(1350-900)/1350*100", m: ["(1 350 − 900) ÷ 1 350 = 450 ÷ 1 350 = 1/3"] }],
    "Le marché valorise le groupe un tiers sous la somme de ses parties. L'activiste a un argument, mais une scission coûte (frais, synergies perdues, impôts) : il faut chiffrer ces coûts face aux 450 M€ d'écart.");

  K("X045", 9, "Logiciel", "Quel multiple de CA retenir ?",
    "Une société de logiciels a 50 M€ de revenus récurrents annuels (ARR) et croît de 40 % par an.",
    "« Combien vaut-elle ? »",
    [T("Comparables", "", ["Société", "VE / CA", "Croissance"], [["A", "8×", "20 %"], ["B", "10×", "30 %"], ["C", "12×", "40 %"]])],
    [{ q: "Valeur avec le comparable de même croissance (M€) ?", o: ["Choisir le comparable qui croît comme la cible", "Prendre la moyenne des trois", "Prendre le plus bas par prudence", "Ignorer la croissance"], ok: 0,
       a: 600, u: "M€", tol: 3, e: "12*50", m: ["C croît de 40 %, comme la cible", "12 × 50 = 600 M€"] },
     { q: "Valeur avec le multiple moyen (M€) ?", a: 500, u: "M€", tol: 3, e: "10*50", m: ["Moyenne : (8 + 10 + 12) ÷ 3 = 10×", "10 × 50 = 500 M€"], p: "Moyenner des sociétés qui ne croissent pas pareil sous-évalue la cible." }],
    "Dans le logiciel, le multiple suit la croissance : environ 2× de multiple pour 10 points de croissance ici. Valeur autour de 600 M€, à condition que la croissance de 40 % soit durable.");

  // ================= 10. LBO et rendement =================
  K("X046", 10, "Services aux entreprises", "Le rendement d'un LBO",
    "Un fonds rachète une société et la revend 5 ans plus tard.",
    "« Quel rendement fait le fonds ? »",
    [T("Opération", "M€", ["", "Entrée", "Sortie (5 ans)"], [["EBITDA", "50", "70"], ["Multiple VE/EBITDA", "10×", "10×"], ["Dette nette", "300", "150"]])],
    [{ q: "Valeur d'entreprise à la sortie (M€) ?", o: ["VE, puis fonds propres = VE − dette, à l'entrée et à la sortie", "EBITDA × 5 ans", "Dette ÷ EBITDA", "Multiple × dette"], ok: 0,
       a: 700, u: "M€", tol: 3, e: "70*10", m: ["70 × 10 = 700 M€"] },
     { q: "Fonds propres à la sortie (M€) ?", a: 550, u: "M€", tol: 3, e: "700-150", m: ["700 − 150 = 550 M€", "Entrée : 500 − 300 = 200 M€"] },
     { q: "Multiple de mise (MOIC) ?", a: 2.75, u: "×", tol: 0.03, e: "550/200", m: ["550 ÷ 200 = 2,75×"] },
     { q: "TRI (%) ?", h: "Repères sur 5 ans : 1,2⁵ ≈ 2,5 ; 1,25⁵ ≈ 3.", a: 22.4, u: "%", tol: 1, e: "(Math.pow(2.75,1/5)-1)*100", m: ["2,75 est entre 2,5 (20 %) et 3 (25 %), à mi-chemin", "TRI ≈ 22 %"], p: "Diviser 175 % par 5 = 35 % : on oublie la composition." }],
    "Le fonds fait 2,75× sa mise, soit environ 22 % par an, au-dessus du seuil habituel de 20 %. Le rendement vient de la croissance de l'EBITDA et du désendettement, à multiple constant.");

  K("X047", 10, "Services aux entreprises", "D'où vient la création de valeur ?",
    "Même opération que le cas précédent : entrée à 10× un EBITDA de 50 M€ avec 300 M€ de dette ; sortie à 10× un EBITDA de 70 M€ avec 150 M€ de dette.",
    "« Le fonds veut savoir ce qui a créé la valeur. »",
    [T("Opération", "M€", ["", "Entrée", "Sortie"], [["EBITDA", "50", "70"], ["Multiple", "10×", "10×"], ["Valeur d'entreprise", "500", "700"], ["Dette nette", "300", "150"], ["Fonds propres", "200", "550"]])],
    [{ q: "Valeur créée par la croissance de l'EBITDA (M€) ?", o: ["Séparer croissance d'EBITDA, variation de multiple et désendettement", "Fonds propres de sortie seulement", "Variation de la VE seulement", "Variation de la dette seulement"], ok: 0,
       a: 200, u: "M€", tol: 2, e: "(70-50)*10", m: ["+20 M€ d'EBITDA × 10 = 200 M€"] },
     { q: "Valeur créée par le désendettement (M€) ?", a: 150, u: "M€", tol: 2, e: "300-150", m: ["300 − 150 = 150 M€", "Multiple inchangé : 0"] },
     { q: "Part de la création de valeur due à l'EBITDA (%) ?", a: 57.1, u: "%", tol: 0.5, e: "200/350*100", m: ["Total : 550 − 200 = 350 M€", "200 ÷ 350 ≈ 57 %"] }],
    "57 % de la valeur vient de la croissance opérationnelle, 43 % du remboursement de la dette, rien du multiple. C'est un LBO « sain » : il ne dépend pas d'une hausse des multiples à la sortie.");

  K("X048", 10, "Distribution B2B", "Combien payer pour viser 20 % de TRI ?",
    "Un fonds vise 20 % de TRI sur 5 ans. Il pense revendre l'entreprise avec 400 M€ de fonds propres. Les banques prêtent 5× l'EBITDA de 40 M€.",
    "« Quel prix maximum peut-on payer ? »",
    [T("Hypothèses", "", ["Indicateur", "Valeur"], [["Fonds propres à la sortie", "400 M€"], ["Durée", "5 ans"], ["TRI visé", "20 %"], ["EBITDA actuel", "40 M€"], ["Levier bancaire", "5× l'EBITDA"]], "Repère : 1,2⁵ ≈ 2,49.")],
    [{ q: "Multiple de mise exigé (MOIC) ?", o: ["MOIC exigé, puis fonds propres max, puis VE max = fonds propres + dette", "400 × 20 %", "EBITDA × 5", "400 ÷ 5 ans"], ok: 0,
       a: 2.49, u: "×", tol: 0.03, e: "Math.pow(1.2,5)", m: ["1,2⁵ ≈ 2,49"] },
     { q: "Fonds propres maximum à investir (M€) ?", a: 161, u: "M€", tol: 3, e: "400/Math.pow(1.2,5)", m: ["400 ÷ 2,49 ≈ 160 M€", "Astuce : 400 ÷ 2,5 = 160"] },
     { q: "Valeur d'entreprise maximum (M€) ?", a: 361, u: "M€", tol: 4, e: "400/Math.pow(1.2,5)+5*40", m: ["Dette : 5 × 40 = 200", "160 + 200 = 360 M€"] },
     { q: "Multiple d'entrée maximum (VE/EBITDA) ?", a: 9, u: "×", tol: 0.1, e: "(400/Math.pow(1.2,5)+200)/40", m: ["360 ÷ 40 = 9×"] }],
    "Le fonds peut payer jusqu'à 9× l'EBITDA. Au-delà, il ne tient plus ses 20 % de TRI, sauf si la dette est plus forte ou la sortie meilleure.");

  K("X049", 10, "Industrie", "Combien de dette lever ?",
    "Un fonds structure la dette d'un LBO. Les banques imposent deux limites.",
    "« Combien de dette peut-on lever au maximum ? »",
    [T("Contraintes bancaires", "", ["Indicateur", "Valeur"], [["EBITDA", "80 M€"], ["Levier maximum (dette ÷ EBITDA)", "5×"], ["Taux d'intérêt", "6 %"], ["Couverture minimum (EBITDA ÷ intérêts)", "3×"]])],
    [{ q: "Dette maximum selon le levier (M€) ?", o: ["Calculer la dette max sous chaque contrainte, puis garder la plus basse", "Prendre la plus haute des deux", "EBITDA × 6 %", "Additionner les deux limites"], ok: 0,
       a: 400, u: "M€", tol: 2, e: "5*80", m: ["5 × 80 = 400 M€"] },
     { q: "Dette maximum selon la couverture des intérêts (M€) ?", a: 444, u: "M€", tol: 4, e: "80/3/0.06", m: ["Intérêts max : 80 ÷ 3 ≈ 26,7 M€", "26,7 ÷ 6 % ≈ 444 M€"] },
     { q: "Dette maximum retenue (M€) ?", a: 400, u: "M€", tol: 2, e: "Math.min(400,444)", m: ["La plus basse : 400 M€ (le levier contraint)"] }],
    "Le levier est la contrainte qui bloque : 400 M€. Si les taux montaient à 7 %, la couverture limiterait à 381 M€ et deviendrait la contrainte.");

  K("X050", 10, "Santé", "L'effet d'un dividende intermédiaire",
    "Un fonds a investi 100 M€. Il prévoit de revendre au bout de 5 ans pour 220 M€. Il étudie un dividende de 60 M€ versé en année 3.",
    "« Le dividende améliore-t-il le rendement ? »",
    [T("Flux pour le fonds", "M€", ["Année", "0", "3", "5"], [["Sans dividende", "−100", "0", "220"], ["Avec dividende", "−100", "60", "220"]], "Repères sur 5 ans : 1,15⁵ ≈ 2,01 ; 1,2⁵ ≈ 2,49.")],
    [{ q: "MOIC sans dividende ?", o: ["Somme reçue ÷ mise, puis TRI avec les repères", "Mise ÷ somme reçue", "Sortie − mise", "Sortie ÷ 5 ans"], ok: 0,
       a: 2.2, u: "×", tol: 0.02, e: "220/100", m: ["220 ÷ 100 = 2,2×"] },
     { q: "MOIC avec dividende ?", a: 2.8, u: "×", tol: 0.02, e: "(220+60)/100", m: ["(220 + 60) ÷ 100 = 2,8×"] },
     { q: "TRI sans dividende (%) ?", a: 17.1, u: "%", tol: 1, e: "(Math.pow(2.2,1/5)-1)*100", m: ["2,2 entre 2,01 (15 %) et 2,49 (20 %), aux 4/10", "TRI ≈ 17 %"] }],
    "Sans dividende, 2,2× soit environ 17 % de TRI. Le dividende ajoute 0,6× et, versé tôt, augmente encore plus le TRI. À vérifier : la dette levée pour le payer doit rester supportable.");
})(EXDATA);
if (typeof module !== "undefined") module.exports = EXDATA;
