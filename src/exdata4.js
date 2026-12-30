/* MathDrill — mini-cases sur exhibits (4/4) : familles 16 à 20. Exhibits originaux. */
var EXDATA = EXDATA || { cases: [], fam: {} };
(function (X) {
  "use strict";
  function T(t, u, h, r, n) { return { k: "t", t: t, u: u, h: h, r: r, n: n }; }
  function B(t, u, x, s, n, o) { return { k: "b", t: t, u: u, x: x, s: s, n: n, stack: !!(o && o.stack), dec: o && o.dec, hz: !!(o && o.hz) }; }
  function L(t, u, x, s, n) { return { k: "l", t: t, u: u, x: x, s: s, n: n }; }
  // Waterfall : p = [[libellé, valeur, "t" si total]]
  function W(t, u, p, n) { return { k: "w", t: t, u: u, p: p, n: n }; }
  function K(id, f, sec, t, c, ask, x, st, so) { X.cases.push({ id: id, f: f, sec: sec, t: t, c: c, ask: ask, x: x, st: st, so: so }); }
  Object.assign(X.fam, { 16: "Lire un waterfall (pont)", 17: "Trésorerie et BFR", 18: "Effet mix et moyennes trompeuses", 19: "Productivité et benchmarks", 20: "Supply chain et logistique" });

  // ================= 16. Waterfall =================
  K("X076", 16, "Agroalimentaire", "Pourquoi l'EBITDA a baissé",
    "Le directeur financier d'un groupe agroalimentaire présente le pont d'EBITDA entre deux années.",
    "« Explique-moi ce qui s'est passé. »",
    [W("Pont d'EBITDA", "M€", [["EBITDA N−1", 100, "t"], ["Volume", 15], ["Prix", 10], ["Matières premières", -30], ["Salaires", -8], ["Autres", 3], ["EBITDA N", 90, "t"]])],
    [{ q: "Vérifie le pont : EBITDA N (M€) ?", o: ["Additionner les barres en partant de N−1, puis isoler le facteur principal", "Lire seulement la plus grande barre", "Comparer N et N−1 seulement", "Additionner les seules barres négatives"], ok: 0,
       a: 90, u: "M€", tol: 0.5, e: "100+15+10-30-8+3", m: ["100 + 15 + 10 = 125", "125 − 30 − 8 + 3 = 90"] },
     { q: "Variation de l'EBITDA (%) ?", a: -10, u: "%", tol: 0.2, e: "(90-100)/100*100", m: ["−10 ÷ 100 = −10 %"] },
     { q: "Effet net « prix − matières premières » (M€) ?", a: -20, u: "M€", tol: 0.5, e: "10-30", m: ["+10 − 30 = −20 M€"], p: "Regarder les volumes : ils sont positifs, ce n'est pas le problème." }],
    "La baisse vient de l'inflation des matières premières (−30), que les hausses de prix n'ont compensée qu'au tiers (+10). Priorité : répercuter davantage dans les prix, ou couvrir les achats.");

  K("X077", 16, "Transport aérien", "Le pont du chiffre d'affaires",
    "Une compagnie aérienne décompose l'évolution de son CA.",
    "« Le CA a progressé. Est-ce grâce au prix ou au volume ? »",
    [W("Pont du CA", "M€", [["CA N−1", 5000, "t"], ["Passagers", 400], ["Recette par passager", 50], ["Change", -100], ["Fret", 100], ["CA N", 5450, "t"]])],
    [{ q: "Croissance du CA (%) ?", o: ["Croissance totale, puis part de chaque facteur", "Regarder la plus grande barre seulement", "Retirer le change seulement", "Comparer passagers et fret"], ok: 0,
       a: 9, u: "%", tol: 0.2, e: "450/5000*100", m: ["5 450 − 5 000 = 450", "450 ÷ 5 000 = 9 %"] },
     { q: "Croissance à change constant (%) ?", a: 11, u: "%", tol: 0.2, e: "550/5000*100", m: ["Sans le change : 450 + 100 = 550", "550 ÷ 5 000 = 11 %"] },
     { q: "Part des effets passagers et prix due aux passagers (%) ?", a: 88.9, u: "%", tol: 0.5, e: "400/450*100", m: ["400 ÷ (400 + 50) = 400 ÷ 450 ≈ 89 %"] }],
    "La croissance (11 % à change constant) vient presque entièrement du volume de passagers ; la recette par passager bouge peu. À creuser : est-ce rentable (coût des passagers en plus) ?");

  K("X078", 16, "Électroménager", "Le pont du coût unitaire",
    "Un fabricant de lave-linge suit le coût de revient d'une machine.",
    "« Le coût d'une machine a augmenté de 4 %. Le programme d'achats a-t-il fonctionné ? »",
    [W("Coût de revient d'une machine", "€", [["Coût N−1", 100, "t"], ["Acier", 12], ["Électronique", 5], ["Programme d'achats", -8], ["Productivité usine", -5], ["Coût N", 104, "t"]])],
    [{ q: "Coût N (€) ?", o: ["Séparer inflation subie et gains obtenus", "Comparer le coût N à 100 seulement", "Lire la barre achats seulement", "Moyenne des barres"], ok: 0,
       a: 104, u: "€", tol: 0.2, e: "100+12+5-8-5", m: ["100 + 17 − 13 = 104"] },
     { q: "Inflation subie (€) ?", a: 17, u: "€", tol: 0.2, e: "12+5", m: ["Acier 12 + électronique 5 = 17 €"] },
     { q: "Gains obtenus par les actions (€) ?", a: 13, u: "€", tol: 0.2, e: "8+5", m: ["Achats 8 + productivité 5 = 13 €", "Sans actions : 117 € (+17 %)"] }],
    "Le programme a fonctionné : il a absorbé 13 € sur 17 € d'inflation (plus de 3/4). Le coût n'a pris que 4 % au lieu de 17 %. Il reste 4 € à répercuter dans le prix.");

  K("X079", 16, "Distribution", "Le pont de trésorerie",
    "Une enseigne présente l'évolution de sa trésorerie sur l'année.",
    "« L'entreprise génère-t-elle du cash ? »",
    [W("Pont de trésorerie", "M€", [["Trésorerie début", 20, "t"], ["EBITDA", 120], ["Investissements", -80], ["Variation du BFR", -15], ["Impôts", -20], ["Dividendes", -30], ["Trésorerie fin", -5, "t"]], "CA : 120 M€ d'EBITDA pour 1,2 Md€ de CA.")],
    [{ q: "Flux de trésorerie disponible avant dividendes (M€) ?", o: ["EBITDA − investissements − BFR − impôts : le cash avant dividendes", "Trésorerie fin − début", "EBITDA seulement", "Dividendes + impôts"], ok: 0,
       a: 5, u: "M€", tol: 0.2, e: "120-80-15-20", m: ["120 − 80 − 15 − 20 = 5 M€"] },
     { q: "Ce flux rapporté à l'EBITDA (%) ?", a: 4.2, u: "%", tol: 0.2, e: "5/120*100", m: ["5 ÷ 120 ≈ 4 %"] },
     { q: "Combien de dividendes ne sont pas couverts par le cash généré (M€) ?", a: 25, u: "M€", tol: 0.2, e: "30-5", m: ["30 − 5 = 25 M€", "La trésorerie passe de +20 à −5"] }],
    "Presque pas de cash (4 % de l'EBITDA), et des dividendes payés en puisant dans la trésorerie, qui devient négative. Leviers : réduire les investissements ou le BFR, ou baisser le dividende.");

  K("X080", 16, "Cosmétique", "Le pont de marge brute",
    "Un groupe de cosmétiques réalise 1 Md€ de CA, stable d'une année sur l'autre.",
    "« La marge brute a baissé de 3 points. Combien en euros, et pourquoi ? »",
    [W("Pont de taux de marge brute", "points de %", [["Marge N−1", 62, "t"], ["Mix produits", -2], ["Promotions", -2.5], ["Coûts de production", 1.5], ["Marge N", 59, "t"]])],
    [{ q: "Perte de marge brute en euros (M€) ?", o: ["Points perdus × CA", "Points perdus × marge", "Points perdus seulement", "3 % de la marge N−1"], ok: 0,
       a: 30, u: "M€", tol: 0.5, e: "0.03*1000", m: ["3 points × 1 Md€ = 30 M€"], p: "Calculer 3 % de 620 M€ : une baisse de 3 points ≠ une baisse de 3 %." },
     { q: "Part de la baisse brute (hors gains de production) due aux promotions (%) ?", a: 55.6, u: "%", tol: 0.5, e: "2.5/4.5*100", m: ["Baisses : 2 + 2,5 = 4,5 points", "2,5 ÷ 4,5 ≈ 56 %"] }],
    "30 M€ de marge perdus, surtout à cause des promotions (plus de la moitié des baisses) et d'un mix moins favorable. Les gains de production ne compensent qu'un tiers.");

  // ================= 17. Trésorerie et BFR =================
  K("X081", 17, "Distribution B2B", "Calculer le cycle de cash",
    "Un distributeur de matériel électrique a 365 M€ de CA et 292 M€ d'achats (coût des ventes).",
    "« Combien de jours de trésorerie sont immobilisés dans l'activité ? »",
    [T("Bilan de fin d'année", "M€", ["Poste", "Montant"], [["Créances clients", "60"], ["Stocks", "40"], ["Dettes fournisseurs", "24"]], "CA 365 M€ (1 M€ par jour) ; achats 292 M€ (0,8 M€ par jour).")],
    [{ q: "Délai de paiement des clients, DSO (jours) ?", o: ["Calculer chaque délai en jours, puis clients + stocks − fournisseurs", "Additionner les trois montants", "Créances ÷ stocks", "Diviser tout par le CA"], ok: 0,
       a: 60, u: "jours", tol: 0.5, e: "60/365*365", m: ["60 ÷ 1 M€ par jour = 60 jours"] },
     { q: "Jours de stock (sur les achats) ?", a: 50, u: "jours", tol: 0.5, e: "40/(292/365)", m: ["40 ÷ 0,8 = 50 jours"] },
     { q: "Cycle de conversion du cash (jours) ?", a: 80, u: "jours", tol: 0.5, e: "60+50-24/(292/365)", m: ["Fournisseurs : 24 ÷ 0,8 = 30 jours", "60 + 50 − 30 = 80 jours"] },
     { q: "Trésorerie libérée en ramenant le DSO à 45 jours (M€) ?", a: 15, u: "M€", tol: 0.2, e: "15*365/365", m: ["15 jours × 1 M€ = 15 M€"] }],
    "80 jours de cycle. Le levier le plus simple est le DSO : 15 jours de moins libèrent 15 M€ une fois pour toutes.");

  K("X082", 17, "Jouets", "Un besoin de trésorerie saisonnier",
    "Un fabricant de jouets fait 60 % de son CA en fin d'année. Ses clients paient à 60 jours.",
    "« Quand le besoin de trésorerie est-il au plus haut, et de combien ? »",
    [B("Encaissements et décaissements par trimestre", "M€", ["T1", "T2", "T3", "T4"], [{ n: "Encaissements", v: [30, 10, 10, 30] }, { n: "Décaissements", v: [15, 20, 25, 20] }], "Trésorerie de départ : 0. Décaissements = production et frais.")],
    [{ q: "Trésorerie cumulée en fin de T3 (M€) ?", o: ["Cumuler encaissements − décaissements trimestre par trimestre et chercher le point bas", "Total encaissements − total décaissements", "Regarder le T4 seulement", "Encaissements du T1 seulement"], ok: 0,
       a: -10, u: "M€", tol: 0.2, e: "(30-15)+(10-20)+(10-25)", m: ["T1 : +15", "T2 : −10 → +5", "T3 : −15 → −10"] },
     { q: "Trésorerie cumulée en fin d'année (M€) ?", a: 0, u: "M€", tol: 0.2, e: "-10+(30-20)", m: ["−10 + 10 = 0"] },
     { q: "Quand est le besoin maximal ?", o: ["Fin du T3 : on produit pour Noël sans encore être payé", "Fin du T1", "Fin du T4", "Il n'y a pas de besoin : l'année est à l'équilibre"], ok: 0, m: ["Le point bas est −10 M€ fin T3", "L'équilibre annuel cache un trou en cours d'année"] }],
    "L'année est à l'équilibre, mais il faut financer 10 M€ fin septembre (ligne de crédit saisonnière). Leviers : produire plus tard, faire payer les clients plus tôt.");

  K("X083", 17, "Industrie", "Accepter l'escompte pour paiement anticipé ?",
    "Un fournisseur propose : 2 % de remise si l'on paie à 10 jours au lieu de 60. Le client emprunte à 6 % par an.",
    "« Faut-il accepter l'escompte ? »",
    [T("Conditions", "", ["Indicateur", "Valeur"], [["Remise pour paiement anticipé", "2 %"], ["Paiement anticipé", "10 jours"], ["Paiement normal", "60 jours"], ["Coût de la dette du client", "6 % / an"], ["Achats annuels concernés", "50 M€"]])],
    [{ q: "Gain annuel de la remise (M€) ?", o: ["Comparer le rendement annualisé de la remise au coût de la dette", "Comparer 2 % et 6 % directement", "Comparer 10 et 60 jours", "Calculer 2 % × 60"], ok: 0,
       a: 1, u: "M€", tol: 0.02, e: "50*0.02", m: ["2 % × 50 M€ = 1 M€"] },
     { q: "Rendement annualisé de la remise (%) ?", a: 14.6, u: "%", tol: 0.5, e: "2*365/50", m: ["On gagne 2 % pour payer 50 jours plus tôt", "Il y a 365 ÷ 50 ≈ 7,3 périodes de 50 jours dans l'année", "2 % × 7,3 ≈ 14,6 %"], p: "Comparer 2 % et 6 % : la remise est gagnée sur 50 jours, pas sur un an." },
     { q: "Coût du financement de ces 50 jours d'avance (M€) ?", a: 0.41, u: "M€", tol: 0.02, e: "50*0.06*50/365", m: ["50 M€ × 6 % × 50 ÷ 365", "≈ 3 M€ × 0,137 ≈ 0,41 M€"] }],
    "Oui : la remise rapporte l'équivalent de 15 % par an, bien plus que les 6 % de la dette. Gain net : environ 0,6 M€ par an.");

  K("X084", 17, "Pièces détachées", "Trop de stock ?",
    "Un distributeur de pièces détachées automobiles a 360 M€ de coût des ventes.",
    "« Le stock est-il trop élevé ? »",
    [T("Stock", "", ["", "Client", "Meilleur concurrent"], [["Stock (M€)", "120", "–"], ["Coût des ventes (M€)", "360", "–"], ["Rotation du stock (fois par an)", "?", "4,5"]], "Coût de détention du stock : 15 % par an (financement, entrepôt, obsolescence).")],
    [{ q: "Rotation du stock du client ?", o: ["Rotation = coût des ventes ÷ stock, puis stock cible", "Stock ÷ coût des ventes", "Stock ÷ CA", "CA ÷ coût des ventes"], ok: 0,
       a: 3, u: "fois", tol: 0.05, e: "360/120", m: ["360 ÷ 120 = 3 fois par an (4 mois de stock)"] },
     { q: "Stock à la rotation du concurrent (M€) ?", a: 80, u: "M€", tol: 0.5, e: "360/4.5", m: ["360 ÷ 4,5 = 80 M€"] },
     { q: "Économie annuelle de coût de détention (M€) ?", a: 6, u: "M€", tol: 0.1, e: "(120-80)*0.15", m: ["40 M€ de stock en moins × 15 % = 6 M€ par an", "Plus 40 M€ de cash libérés une fois"] }],
    "Le stock est trop haut d'un tiers. Le ramener à 80 M€ libère 40 M€ de cash et économise 6 M€ par an. Attention au taux de service : une pièce manquante fait perdre la vente.");

  K("X085", 17, "Logiciels et services", "La croissance consomme du cash",
    "Une entreprise rentable croît vite. Son BFR représente 25 % du CA.",
    "« Nous sommes rentables mais notre trésorerie baisse. Pourquoi ? »",
    [T("Compte simplifié", "M€", ["", "N−1", "N"], [["CA", "100", "120"], ["Résultat net", "5", "6"], ["BFR (25 % du CA)", "25", "30"], ["Investissements", "–", "8"]], "On prend le résultat net comme approximation du cash généré avant BFR et investissements.")],
    [{ q: "Hausse du CA (M€) ?", o: ["Calculer l'augmentation du BFR créée par la croissance", "Regarder seulement le résultat net", "Comparer CA et résultat", "Additionner résultat et BFR"], ok: 0,
       a: 20, u: "M€", tol: 0.2, e: "120-100", m: ["120 − 100 = 20 M€"] },
     { q: "Hausse du BFR (M€) ?", a: 5, u: "M€", tol: 0.1, e: "20*0.25", m: ["20 × 25 % = 5 M€"] },
     { q: "Variation de trésorerie de l'année (M€) ?", a: -7, u: "M€", tol: 0.1, e: "6-5-8", m: ["6 − 5 − 8 = −7 M€"] }],
    "La croissance absorbe presque tout le résultat (5 sur 6) dans le BFR. Avec les investissements, la trésorerie baisse de 7 M€. Il faut soit financer la croissance, soit réduire le BFR (facturation plus rapide).");

  // ================= 18. Effet mix =================
  K("X086", 18, "Santé", "Quel hôpital est le meilleur ?",
    "Un ministère compare la mortalité de deux hôpitaux.",
    "« L'hôpital A a plus de décès en moyenne. Est-il moins bon ? »",
    [T("Taux de mortalité par type de patient", "", ["", "A : patients", "A : mortalité", "B : patients", "B : mortalité"], [["Cas légers", "100", "1 %", "800", "2 %"], ["Cas graves", "900", "8 %", "200", "10 %"]])],
    [{ q: "Taux de mortalité global de A (%) ?", o: ["Comparer catégorie par catégorie, et calculer les moyennes pondérées", "Comparer les moyennes globales seulement", "Comparer les nombres de patients", "Regarder les cas légers seulement"], ok: 0,
       a: 7.3, u: "%", tol: 0.1, e: "(100*0.01+900*0.08)/1000*100", m: ["1 + 72 = 73 décès sur 1 000", "7,3 %"] },
     { q: "Taux de mortalité global de B (%) ?", a: 3.6, u: "%", tol: 0.1, e: "(800*0.02+200*0.1)/1000*100", m: ["16 + 20 = 36 décès sur 1 000", "3,6 %"] },
     { q: "Quel hôpital est meilleur ?", o: ["A : il fait mieux dans chaque catégorie ; il a juste plus de cas graves", "B : sa moyenne est deux fois plus basse", "Les deux sont équivalents", "On ne peut rien dire"], ok: 0, m: ["Cas légers : 1 % contre 2 %", "Cas graves : 8 % contre 10 %", "La moyenne de A est haute parce que 90 % de ses patients sont graves"] }],
    "A est meilleur dans chaque catégorie, mais sa moyenne est double parce qu'il soigne surtout des cas graves. C'est un effet mix : toujours comparer à mix égal avant de conclure.");

  K("X087", 18, "Ressources humaines", "Le salaire moyen a augmenté, et pourtant…",
    "Une entreprise constate que son salaire moyen a nettement augmenté. Elle n'a pourtant augmenté personne.",
    "« Comment l'expliquer ? »",
    [T("Effectifs et salaires", "", ["Catégorie", "Salaire (k€)", "Effectif N−1", "Effectif N"], [["Ouvriers", "30", "600", "400"], ["Cadres", "60", "400", "600"]])],
    [{ q: "Salaire moyen N−1 (k€) ?", o: ["Moyennes pondérées par les effectifs, avant et après", "Moyenne simple 30 et 60", "Salaire des cadres", "Masse salariale ÷ 2"], ok: 0,
       a: 42, u: "k€", tol: 0.1, e: "(600*30+400*60)/1000", m: ["0,6 × 30 + 0,4 × 60 = 18 + 24 = 42 k€"] },
     { q: "Salaire moyen N (k€) ?", a: 48, u: "k€", tol: 0.1, e: "(400*30+600*60)/1000", m: ["0,4 × 30 + 0,6 × 60 = 12 + 36 = 48 k€"] },
     { q: "Hausse du salaire moyen (%) ?", a: 14.3, u: "%", tol: 0.3, e: "(48-42)/42*100", m: ["6 ÷ 42 ≈ 14 %", "Tout est un effet mix : aucun salaire n'a bougé"] }],
    "Le salaire moyen monte de 14 % sans aucune augmentation : la part des cadres est passée de 40 à 60 %. Un indicateur moyen bouge avec le mix ; il faut le décomposer en effet taux et effet mix.");

  K("X088", 18, "Agroalimentaire", "La marge baisse alors que chaque produit fait mieux",
    "Un fabricant vend deux gammes. Sa marge moyenne baisse alors que la marge de chaque gamme monte.",
    "« Le directeur commercial ne comprend pas. Explique-lui. »",
    [T("Gammes", "", ["Gamme", "Marge N−1", "Part du CA N−1", "Marge N", "Part du CA N"], [["Premium", "50 %", "50 %", "52 %", "20 %"], ["Standard", "20 %", "50 %", "21 %", "80 %"]])],
    [{ q: "Marge moyenne N−1 (%) ?", o: ["Calculer les moyennes pondérées, puis séparer effet mix et effet taux", "Moyenne simple des marges", "Regarder la gamme premium seule", "Comparer les parts de CA seules"], ok: 0,
       a: 35, u: "%", tol: 0.1, e: "0.5*50+0.5*20", m: ["0,5 × 50 + 0,5 × 20 = 35 %"] },
     { q: "Marge moyenne N (%) ?", a: 27.2, u: "%", tol: 0.1, e: "0.2*52+0.8*21", m: ["0,2 × 52 + 0,8 × 21 = 10,4 + 16,8 = 27,2 %"] },
     { q: "Effet mix seul, aux marges N−1 (points) ?", a: -9, u: "points", tol: 0.1, e: "(0.2*50+0.8*20)-35", m: ["Aux marges N−1 avec le mix N : 0,2 × 50 + 0,8 × 20 = 26 %", "26 − 35 = −9 points", "Effet taux : 27,2 − 26 = +1,2 point"] }],
    "Chaque gamme améliore sa marge (+1,2 point d'effet taux), mais la part du premium s'effondre (de 50 à 20 %), ce qui coûte 9 points. La priorité est de comprendre pourquoi le premium a reculé.");

  K("X089", 18, "Hôtellerie", "Le canal de vente coûte cher",
    "Un hôtel vend ses chambres par trois canaux. Les plateformes prennent une commission.",
    "« Combien gagnerait-on en faisant passer 20 points de nuits des plateformes au site (60 % → 40 %) ? »",
    [T("Canaux de vente", "", ["Canal", "Part des nuits", "Prix moyen", "Commission"], [["Site de l'hôtel", "30 %", "120 €", "0 %"], ["Plateformes en ligne", "60 %", "110 €", "18 %"], ["Agences", "10 %", "100 €", "10 %"]], "20 000 nuits vendues par an.")],
    [{ q: "Revenu net moyen par nuit d'une plateforme (€) ?", o: ["Revenu net par canal, puis effet du changement de mix", "Prix moyen des trois canaux", "Commission moyenne", "Nombre de nuits × 18 %"], ok: 0,
       a: 90.2, u: "€", tol: 0.2, e: "110*0.82", m: ["110 × 0,82 = 90,2 €"] },
     { q: "Revenu net moyen par nuit, tous canaux (€) ?", a: 99.1, u: "€", tol: 0.3, e: "0.3*120+0.6*90.2+0.1*90", m: ["Agences : 100 × 0,9 = 90 €", "0,3 × 120 + 0,6 × 90,2 + 0,1 × 90", "= 36 + 54,1 + 9 = 99,1 €"] },
     { q: "Gain annuel si 20 points de nuits passent des plateformes au site (k€) ?", a: 119, u: "k€", tol: 2, e: "20000*0.2*(120-90.2)/1000", m: ["20 % × 20 000 = 4 000 nuits basculent", "Gain par nuit : 120 − 90,2 = 29,8 €", "4 000 × 29,8 ≈ 119 k€"] }],
    "Une nuit vendue en direct rapporte 30 € de plus qu'une nuit vendue par plateforme. Ramener les plateformes à 40 % rapporte environ 120 k€ par an : programme de fidélité, meilleur prix garanti sur le site.");

  K("X090", 18, "Assurance", "Pourquoi la sinistralité se dégrade",
    "Un assureur auto voit son ratio sinistres / primes passer de 66 % à 72 %. Les sinistres de chaque segment n'ont pas bougé.",
    "« Que s'est-il passé, et combien ça coûte ? »",
    [T("Portefeuille", "", ["Segment", "Ratio sinistres / primes", "Part des primes N−1", "Part des primes N"], [["Jeunes conducteurs", "90 %", "20 %", "40 %"], ["Conducteurs expérimentés", "60 %", "80 %", "60 %"]], "Primes totales : 1 Md€ par an.")],
    [{ q: "Ratio global N−1 (%) ?", o: ["Moyenne pondérée par les primes, avant et après", "Moyenne simple 90 et 60", "Ratio des jeunes", "Ratio des expérimentés"], ok: 0,
       a: 66, u: "%", tol: 0.2, e: "0.2*90+0.8*60", m: ["0,2 × 90 + 0,8 × 60 = 18 + 48 = 66 %"] },
     { q: "Ratio global N (%) ?", a: 72, u: "%", tol: 0.2, e: "0.4*90+0.6*60", m: ["0,4 × 90 + 0,6 × 60 = 36 + 36 = 72 %"] },
     { q: "Quelle est la cause ?", o: ["Un effet mix : la part des jeunes conducteurs a doublé", "Les sinistres des jeunes ont augmenté", "Les primes ont baissé", "Une fraude"], ok: 0, m: ["Les ratios par segment sont stables", "Seul le poids des jeunes (plus risqués) a changé"] },
     { q: "Coût annuel de la dégradation (M€) ?", a: 60, u: "M€", tol: 0.5, e: "(0.72-0.66)*1000", m: ["6 points × 1 Md€ = 60 M€"] }],
    "La dégradation vient du mix : l'assureur a doublé sa part de jeunes conducteurs, probablement avec des prix trop bas. Il faut revoir le tarif des jeunes ou ralentir leur recrutement.");

  // ================= 19. Productivité =================
  K("X091", 19, "Distribution", "Le CA au mètre carré",
    "Une enseigne de mode compare deux magasins.",
    "« Quel magasin est le plus performant ? »",
    [T("Magasins", "", ["", "Magasin A", "Magasin B"], [["CA (M€)", "6", "8"], ["Surface (m²)", "1 000", "800"], ["Loyer (k€ / an)", "300", "400"]])],
    [{ q: "CA au m² du magasin A (k€) ?", o: ["Ramener à la surface et comparer le loyer au CA", "Comparer les CA bruts", "Comparer les surfaces", "Comparer les loyers seulement"], ok: 0,
       a: 6, u: "k€", tol: 0.05, e: "6000/1000", m: ["6 M€ ÷ 1 000 m² = 6 k€/m²"] },
     { q: "CA au m² du magasin B (k€) ?", a: 10, u: "k€", tol: 0.05, e: "8000/800", m: ["8 M€ ÷ 800 m² = 10 k€/m²"] },
     { q: "Loyer en % du CA pour A (%) ?", a: 5, u: "%", tol: 0.1, e: "300/6000*100", m: ["300 ÷ 6 000 = 5 %", "B : 400 ÷ 8 000 = 5 % aussi"] }],
    "B vend 67 % de plus au m², mais son loyer est plus cher : les deux paient 5 % du CA en loyer. B est plus performant en ventes ; A a de la surface en trop (réduire ou densifier l'offre).");

  K("X092", 19, "Conseil", "Le taux de staffing d'un cabinet",
    "Un cabinet de conseil de 200 consultants veut augmenter son CA sans recruter.",
    "« Combien de CA en plus si le taux de staffing passe de 70 % à 80 % ? »",
    [T("Cabinet", "", ["Indicateur", "Valeur"], [["Consultants", "200"], ["Jours facturables par an et par consultant", "200"], ["Taux de staffing", "70 %"], ["Prix moyen d'un jour", "1 200 €"]])],
    [{ q: "CA actuel (M€) ?", o: ["Consultants × jours × staffing × prix", "Consultants × prix", "Jours × prix", "Consultants × 200 × prix"], ok: 0,
       a: 33.6, u: "M€", tol: 0.2, e: "200*200*0.7*1200/1e6", m: ["200 × 200 = 40 000 jours", "× 70 % = 28 000 jours facturés", "× 1 200 € = 33,6 M€"] },
     { q: "CA par consultant (k€) ?", a: 168, u: "k€", tol: 1, e: "200*0.7*1200/1000", m: ["140 jours × 1 200 € = 168 k€"] },
     { q: "CA supplémentaire à 80 % de staffing (M€) ?", a: 4.8, u: "M€", tol: 0.1, e: "200*200*0.1*1200/1e6", m: ["10 points × 40 000 jours = 4 000 jours", "× 1 200 € = 4,8 M€ (+14 %)"] }],
    "10 points de staffing = 4,8 M€ de CA en plus, presque sans coût (les consultants sont déjà payés). C'est le premier levier de rentabilité d'un cabinet.");

  K("X093", 19, "Agriculture", "Rendements de deux exploitations",
    "Un groupe agricole compare deux fermes de blé.",
    "« Quelle ferme est la plus rentable, et pourquoi ? »",
    [T("Fermes de blé", "", ["", "Ferme Nord", "Ferme Sud"], [["Surface (ha)", "500", "800"], ["Production (t)", "4 000", "4 800"], ["Coût de production (€ / ha)", "1 000", "700"]], "Prix du blé : 200 € la tonne.")],
    [{ q: "Rendement de la ferme Nord (t par ha) ?", o: ["Rendement et marge à l'hectare de chaque ferme", "Production totale", "Coût total", "Surface"], ok: 0,
       a: 8, u: "t/ha", tol: 0.05, e: "4000/500", m: ["4 000 ÷ 500 = 8 t/ha", "Sud : 4 800 ÷ 800 = 6 t/ha"] },
     { q: "Marge par hectare de la ferme Sud (€) ?", a: 500, u: "€", tol: 2, e: "6*200-700", m: ["6 × 200 = 1 200 €", "− 700 = 500 €/ha"] },
     { q: "Marge par hectare de la ferme Nord (€) ?", a: 600, u: "€", tol: 2, e: "8*200-1000", m: ["8 × 200 = 1 600 €", "− 1 000 = 600 €/ha"] }],
    "Nord est plus rentable à l'hectare (600 € contre 500 €) malgré des coûts plus élevés : le rendement compense. La ferme Sud produit plus en total, mais seulement parce qu'elle est plus grande.");

  K("X094", 19, "Automobile", "Productivité des usines",
    "Un constructeur compare ses deux usines d'assemblage.",
    "« Combien d'emplois de trop dans l'usine la moins productive ? »",
    [B("Véhicules produits et effectifs", "", ["Usine A", "Usine B"], [{ n: "Véhicules (k)", v: [300, 200] }, { n: "Salariés (k)", v: [3, 1.6] }], "")],
    [{ q: "Véhicules par salarié et par an, usine A ?", o: ["Véhicules par salarié, puis effectif à la productivité la meilleure", "Comparer les volumes", "Comparer les effectifs", "Volumes ÷ 2"], ok: 0,
       a: 100, u: "véhicules", tol: 1, e: "300/3", m: ["300 k ÷ 3 k = 100"] },
     { q: "Véhicules par salarié et par an, usine B ?", a: 125, u: "véhicules", tol: 1, e: "200/1.6", m: ["200 k ÷ 1,6 k = 125"] },
     { q: "Effectif de A à la productivité de B ?", a: 2400, u: "salariés", tol: 10, e: "300000/125", m: ["300 000 ÷ 125 = 2 400", "Écart : 3 000 − 2 400 = 600 postes"] }],
    "L'usine A a 20 % d'effectif de trop par rapport à B (600 postes). Avant de conclure, vérifier les modèles produits (plus complexes ?) et le degré d'automatisation.");

  K("X095", 19, "Pharmacie", "La force de vente",
    "Un laboratoire compare ses commerciaux à ceux d'un concurrent.",
    "« Combien de CA rapporte un commercial, et que gagner à s'aligner ? »",
    [T("Force de vente", "", ["", "Client", "Concurrent"], [["Commerciaux", "200", "150"], ["CA (M€)", "300", "300"], ["Coût d'un commercial (k€ / an)", "100", "100"]])],
    [{ q: "CA par commercial du client (M€) ?", o: ["CA par commercial, puis effectif nécessaire et économie", "Comparer les effectifs", "Comparer les CA", "Coût × effectif seulement"], ok: 0,
       a: 1.5, u: "M€", tol: 0.02, e: "300/200", m: ["300 ÷ 200 = 1,5 M€"] },
     { q: "CA par commercial du concurrent (M€) ?", a: 2, u: "M€", tol: 0.02, e: "300/150", m: ["300 ÷ 150 = 2 M€"] },
     { q: "Coût commercial pour 1 M€ de CA chez le client (k€) ?", a: 66.7, u: "k€", tol: 0.5, e: "100/1.5", m: ["100 ÷ 1,5 ≈ 67 k€", "Concurrent : 100 ÷ 2 = 50 k€", "S'aligner : 50 commerciaux de moins, 5 M€ par an"] }],
    "Chaque commercial du client vend 25 % de moins. S'aligner économiserait 5 M€ par an, mais il faut d'abord voir si le portefeuille est comparable (produits plus jeunes, à lancer, qui demandent plus de visites).");

  // ================= 20. Supply chain =================
  K("X096", 20, "Grande distribution", "Route ou rail ?",
    "Un distributeur transporte 100 000 tonnes par an sur 500 km entre son entrepôt et ses magasins.",
    "« Faut-il passer au rail ? »",
    [T("Coûts de transport", "", ["", "Camion", "Rail"], [["Coût par tonne-km", "0,08 €", "0,05 €"], ["Coût fixe annuel (terminaux)", "–", "500 k€"], ["Délai", "1 jour", "3 jours"]])],
    [{ q: "Coût par tonne en camion (€) ?", o: ["Coût total de chaque mode sur le volume annuel", "Comparer les coûts par tonne-km seulement", "Comparer les délais", "Coût fixe ÷ volume"], ok: 0,
       a: 40, u: "€", tol: 0.2, e: "0.08*500", m: ["0,08 × 500 = 40 €/t"] },
     { q: "Coût total annuel en rail (M€) ?", a: 3, u: "M€", tol: 0.05, e: "(0.05*500*100000+500000)/1e6", m: ["0,05 × 500 = 25 €/t", "25 × 100 000 = 2,5 M€", "+ 0,5 = 3 M€"] },
     { q: "Économie annuelle du rail (M€) ?", a: 1, u: "M€", tol: 0.05, e: "4-3", m: ["Camion : 40 × 100 000 = 4 M€", "4 − 3 = 1 M€"] }],
    "Le rail économise 1 M€ par an (−25 %), mais avec 2 jours de plus : il faut plus de stock en magasin. À réserver aux produits non frais.");

  K("X097", 20, "E-commerce", "Un ou deux entrepôts ?",
    "Un e-commerçant livre 2 M de colis par an. Il hésite à ouvrir un second entrepôt.",
    "« Le second entrepôt est-il rentable ? »",
    [T("Deux configurations", "", ["", "1 entrepôt", "2 entrepôts"], [["Coût fixe des entrepôts (M€)", "3,0", "4,5"], ["Coût de livraison moyen par colis", "5,30 €", "4,30 €"]])],
    [{ q: "Coût total avec un entrepôt (M€) ?", o: ["Coût total de chaque configuration, puis la différence", "Comparer les coûts fixes", "Comparer les coûts de livraison", "Moyenne des coûts"], ok: 0,
       a: 13.6, u: "M€", tol: 0.05, e: "3+5.3*2", m: ["5,30 × 2 M = 10,6 M€", "+ 3 = 13,6 M€"] },
     { q: "Coût total avec deux entrepôts (M€) ?", a: 13.1, u: "M€", tol: 0.05, e: "4.5+4.3*2", m: ["4,30 × 2 = 8,6 M€", "+ 4,5 = 13,1 M€"] },
     { q: "Volume à partir duquel le second entrepôt devient rentable (milliers de colis) ?", a: 1500, u: "k", tol: 10, e: "1.5/1*1000", m: ["1,5 M€ de fixe en plus ÷ 1 € d'économie par colis", "= 1,5 M colis"] }],
    "Le second entrepôt économise 0,5 M€ par an et devient rentable dès 1,5 M de colis. Il raccourcit aussi les délais, ce qui peut augmenter les ventes.");

  K("X098", 20, "Livraison à domicile", "Le coût des livraisons ratées",
    "Un transporteur livre 10 000 colis par jour. Un colis raté est représenté le lendemain.",
    "« Combien coûte une livraison ratée ? Et faut-il installer des consignes ? »",
    [T("Activité", "", ["Indicateur", "Valeur"], [["Colis à livrer par jour", "10 000"], ["Taux de réussite au premier passage", "85 %"], ["Coût d'un passage", "4 €"]], "On suppose que tous les colis sont livrés au second passage.")],
    [{ q: "Passages par jour ?", o: ["Compter les passages, premier et second", "Colis × 85 %", "Colis seulement", "Colis × 2"], ok: 0,
       a: 11500, u: "passages", tol: 10, e: "10000*1.15", m: ["10 000 premiers passages", "+ 15 % de seconds = 1 500", "11 500 passages"] },
     { q: "Coût réel par colis livré (€) ?", a: 4.6, u: "€", tol: 0.02, e: "11500*4/10000", m: ["11 500 × 4 = 46 000 €", "÷ 10 000 = 4,60 €"] },
     { q: "Économie par jour si le taux passe à 95 % (€) ?", a: 4000, u: "€", tol: 10, e: "(0.15-0.05)*10000*4", m: ["10 points × 10 000 = 1 000 passages en moins", "× 4 € = 4 000 € par jour"] }],
    "Les échecs de livraison coûtent 15 % de plus par colis. Passer à 95 % économise 4 000 € par jour, environ 1,2 M€ par an : de quoi financer un réseau de consignes.");

  K("X099", 20, "Industrie", "Faire ou faire faire ?",
    "Un fabricant de vélos produit lui-même ses roues. Un sous-traitant propose de les fournir à 40 € pièce.",
    "« Faut-il sous-traiter les roues ? »",
    [T("Coût de production interne d'une roue", "€", ["Poste", "Coût"], [["Matières", "20"], ["Main-d'œuvre directe", "12"], ["Frais fixes de l'atelier (répartis)", "12"], ["Total", "44"]], "100 000 roues par an. Si l'on sous-traite, 50 % des frais fixes de l'atelier disparaissent.")],
    [{ q: "Coût évitable par roue si l'on sous-traite (€) ?", o: ["Ne compter que les coûts qui disparaissent vraiment", "Comparer 44 € et 40 €", "Comparer 20 € et 40 €", "Comparer 32 € et 40 €"], ok: 0,
       a: 38, u: "€", tol: 0.1, e: "20+12+12*0.5", m: ["Matières 20 + main-d'œuvre 12 + la moitié des fixes 6 = 38 €"], p: "Comparer 44 € à 40 € : la moitié des frais fixes resterait à payer." },
     { q: "Surcoût par roue si l'on sous-traite (€) ?", a: 2, u: "€", tol: 0.1, e: "40-38", m: ["40 − 38 = 2 €"] },
     { q: "Surcoût annuel (k€) ?", a: 200, u: "k€", tol: 2, e: "2*100000/1000", m: ["2 € × 100 000 = 200 k€"] }],
    "En apparence la sous-traitance économise 4 € par roue ; en réalité elle coûte 2 € de plus (200 k€ par an), car la moitié des frais fixes reste. Ne sous-traiter que si l'atelier peut être réutilisé.");

  K("X100", 20, "Import", "Remplir mieux les conteneurs",
    "Un importateur fait venir 2 M de cartons de produits d'Asie par an. Un conteneur coûte 3 000 $.",
    "« Un nouvel emballage permet de mettre 1 500 cartons par conteneur au lieu de 1 200. Combien gagne-t-on ? »",
    [T("Transport maritime", "", ["Indicateur", "Actuel", "Nouvel emballage"], [["Cartons par conteneur", "1 200", "1 500"], ["Coût d'un conteneur", "3 000 $", "3 000 $"], ["Surcoût d'emballage par carton", "–", "0,30 $"]], "Volume : 2 M de cartons par an.")],
    [{ q: "Coût de transport par carton aujourd'hui ($) ?", o: ["Coût par carton avant et après, puis gain net de l'emballage", "Comparer le nombre de conteneurs seulement", "Comparer 1 200 et 1 500", "Coût du conteneur ÷ 2"], ok: 0,
       a: 2.5, u: "$", tol: 0.02, e: "3000/1200", m: ["3 000 ÷ 1 200 = 2,50 $"] },
     { q: "Coût de transport par carton avec le nouvel emballage ($) ?", a: 2, u: "$", tol: 0.02, e: "3000/1500", m: ["3 000 ÷ 1 500 = 2,00 $"] },
     { q: "Gain annuel net ($ k) ?", a: 400, u: "k$", tol: 3, e: "(2.5-2-0.3)*2000000/1000", m: ["Gain transport : 0,50 $ par carton", "− 0,30 $ d'emballage = 0,20 $", "× 2 M = 400 k$"] }],
    "Le nouvel emballage rapporte 400 k$ par an (0,20 $ par carton), et réduit de 20 % le nombre de conteneurs (1 667 → 1 333), donc le CO₂. Vérifier qu'il protège aussi bien les produits.");
})(EXDATA);
if (typeof module !== "undefined") module.exports = EXDATA;
