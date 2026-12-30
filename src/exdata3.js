/* MathDrill — mini-cases sur exhibits (3/4) : familles 11 à 15. Exhibits originaux. */
var EXDATA = EXDATA || { cases: [], fam: {} };
(function (X) {
  "use strict";
  function T(t, u, h, r, n) { return { k: "t", t: t, u: u, h: h, r: r, n: n }; }
  function B(t, u, x, s, n, o) { return { k: "b", t: t, u: u, x: x, s: s, n: n, stack: !!(o && o.stack), dec: o && o.dec, hz: !!(o && o.hz) }; }
  function L(t, u, x, s, n) { return { k: "l", t: t, u: u, x: x, s: s, n: n }; }
  function K(id, f, sec, t, c, ask, x, st, so) { X.cases.push({ id: id, f: f, sec: sec, t: t, c: c, ask: ask, x: x, st: st, so: so }); }
  Object.assign(X.fam, { 11: "Sizing à partir d'une enquête", 12: "Benchmark de coûts", 13: "Pricing et élasticité", 14: "Rétention et churn", 15: "Scénarios et espérance" });

  // ================= 11. Sizing à partir d'une enquête =================
  K("X051", 11, "Mobilité urbaine", "Le marché des trottinettes en libre-service",
    "Un opérateur veut entrer dans une ville de 2 M d'adultes. Une enquête donne l'usage des trottinettes. Un trajet coûte 3 €.",
    "« Quelle est la taille du marché dans cette ville ? »",
    [B("Enquête : fréquence chez les utilisateurs", "% des utilisateurs", ["1 trajet / sem.", "3 trajets / sem.", "5 trajets / sem."], [{ n: "Part", v: [50, 30, 20] }], "15 % des adultes utilisent des trottinettes en libre-service.")],
    [{ q: "Combien de trajets fait un utilisateur par semaine, en moyenne ?", o: ["Moyenne pondérée des fréquences, puis utilisateurs × trajets × prix", "Moyenne simple des fréquences", "Fréquence la plus courante", "Population × 3 €"], ok: 0,
       a: 2.4, u: "trajets", tol: 0.05, e: "0.5*1+0.3*3+0.2*5", m: ["0,5 × 1 + 0,3 × 3 + 0,2 × 5 = 0,5 + 0,9 + 1 = 2,4"], p: "Moyenne simple (1 + 3 + 5) ÷ 3 = 3 : on ignore que la moitié n'en fait qu'un." },
     { q: "Combien de trajets par an dans la ville (M) ?", a: 37.4, u: "M", tol: 0.8, e: "2*0.15*2.4*52", m: ["Utilisateurs : 15 % × 2 M = 300 k", "300 k × 2,4 = 720 k trajets par semaine", "× 52 ≈ 37,4 M"] },
     { q: "Taille du marché (M€) ?", a: 112, u: "M€", tol: 2.5, e: "2*0.15*2.4*52*3", m: ["37,4 × 3 ≈ 112 M€"] }],
    "Marché d'environ 110 M€ par an. Les 20 % d'utilisateurs quotidiens font 42 % des trajets (1 sur 2,4) : ce sont eux qu'il faut capter (abonnements).");

  K("X052", 11, "Alimentation animale", "Le marché des croquettes pour chiens",
    "Un fabricant de croquettes veut estimer son marché en France.",
    "« Estime le marché des croquettes pour chiens, en volume et en valeur. »",
    [T("Données", "", ["Indicateur", "Valeur"], [["Foyers en France", "30 M"], ["Foyers avec au moins un chien", "25 %"], ["Chiens par foyer équipé", "1"], ["Croquettes par chien et par jour", "0,3 kg"], ["Prix moyen", "3 € / kg"]])],
    [{ q: "Combien de chiens (M) ?", o: ["Foyers × taux d'équipement × chiens par foyer, puis consommation × prix", "Foyers × prix", "Population × 25 %", "Foyers × 0,3 kg"], ok: 0,
       a: 7.5, u: "M", tol: 0.05, e: "30*0.25", m: ["30 × 25 % = 7,5 M"] },
     { q: "Volume annuel (milliers de tonnes) ?", a: 821, u: "kt", tol: 15, e: "7.5*0.3*365", m: ["7,5 M × 0,3 kg = 2,25 M kg par jour", "× 365 ≈ 821 M kg = 821 kt"], p: "Perdre trois zéros : 1 kt = 1 M kg." },
     { q: "Marché en valeur (Md€) ?", a: 2.46, u: "Md€", tol: 0.05, e: "7.5*0.3*365*3/1000", m: ["821 kt × 3 €/kg ≈ 2,46 Md€"] }],
    "Environ 820 000 tonnes et 2,5 Md€. Contrôles : les chiens ne mangent pas tous que des croquettes (pâtée, restes), donc le chiffre est un plafond.");

  K("X053", 11, "Équipement de bureau", "Les machines à café en entreprise",
    "Un fabricant de machines à café professionnelles veut estimer ses ventes annuelles possibles. Une machine dure 5 ans.",
    "« Quel est le marché annuel des machines à café en entreprise ? »",
    [T("Parc d'entreprises", "", ["Taille", "Entreprises (k)", "Machines par entreprise", "Taux d'équipement"], [["10–49 salariés", "150", "1", "40 %"], ["50–249 salariés", "25", "3", "60 %"], ["250 et plus", "5", "10", "80 %"]], "Prix moyen d'une machine : 2 000 €.")],
    [{ q: "Parc installé (milliers de machines) ?", o: ["Parc installé par segment, puis ventes = parc ÷ durée de vie", "Entreprises × prix", "Entreprises × machines, sans taux d'équipement", "Parc × durée de vie"], ok: 0,
       a: 145, u: "k", tol: 1, e: "150*1*0.4+25*3*0.6+5*10*0.8", m: ["150 × 1 × 40 % = 60", "25 × 3 × 60 % = 45", "5 × 10 × 80 % = 40", "Total : 145 k machines"] },
     { q: "Machines vendues par an (milliers) ?", a: 29, u: "k", tol: 0.3, e: "145/5", m: ["145 ÷ 5 ans = 29 k par an"], p: "Prendre le parc pour les ventes annuelles : on surestime 5 fois." },
     { q: "Marché annuel (M€) ?", a: 58, u: "M€", tol: 0.5, e: "29*2", m: ["29 k × 2 000 € = 58 M€"] }],
    "Marché de remplacement d'environ 58 M€ par an, plus les premiers équipements (60 % des petites entreprises n'ont pas de machine : c'est le gisement de croissance).");

  K("X054", 11, "Biens de consommation", "Du sondage d'intention aux ventes",
    "Un fabricant teste un nouveau produit à 40 € auprès de sa cible de 5 M de personnes.",
    "« Combien peut-on vendre la première année ? »",
    [B("Intention d'achat", "% des sondés", ["Certainement", "Probablement", "Peut-être", "Non"], [{ n: "Réponses", v: [10, 20, 30, 40] }], "Règle de conversion habituelle : 75 % des « certainement », 25 % des « probablement », 5 % des « peut-être » achètent vraiment.")],
    [{ q: "Quel taux d'achat réel estimer (%) ?", o: ["Pondérer chaque réponse par son taux de conversion", "Additionner « certainement » et « probablement »", "Prendre tous les « oui »", "Prendre les « certainement » seulement"], ok: 0,
       a: 14, u: "%", tol: 0.2, e: "10*0.75+20*0.25+30*0.05", m: ["10 × 0,75 = 7,5", "20 × 0,25 = 5", "30 × 0,05 = 1,5", "Total : 14 %"], p: "Prendre les intentions au pied de la lettre (30 % ou 60 %) : les gens surestiment toujours." },
     { q: "Nombre d'acheteurs (milliers) ?", a: 700, u: "k", tol: 5, e: "5000*0.14", m: ["14 % × 5 M = 700 k"] },
     { q: "CA de la première année (M€) ?", a: 28, u: "M€", tol: 0.3, e: "5*0.14*40", m: ["700 k × 40 € = 28 M€"] }],
    "Environ 28 M€ la première année, si tout le monde connaît le produit. En pratique, il faut multiplier par la notoriété et la distribution atteintes (souvent 30 à 60 % la première année).");

  K("X055", 11, "Événementiel", "Le marché des réceptions de mariage",
    "Un groupe de lieux de réception veut connaître sa part du marché des mariages. Son CA mariage est de 45 M€.",
    "« Quelle est notre part de marché ? »",
    [T("Données", "", ["Indicateur", "Valeur"], [["Mariages par an", "240 000"], ["Budget moyen d'un mariage", "15 000 €"], ["Part du budget pour la réception (salle + traiteur)", "50 %"]])],
    [{ q: "Marché total des mariages (Md€) ?", o: ["Marché total, puis la part réception, puis la part du client", "CA du client ÷ budget moyen", "Mariages × part du client", "Budget × 50 %"], ok: 0,
       a: 3.6, u: "Md€", tol: 0.05, e: "240000*15000/1e9", m: ["240 000 × 15 000 = 3,6 Md€"] },
     { q: "Marché de la réception (Md€) ?", a: 1.8, u: "Md€", tol: 0.05, e: "3.6*0.5", m: ["3,6 × 50 % = 1,8 Md€"] },
     { q: "Part de marché du client sur la réception (%) ?", a: 2.5, u: "%", tol: 0.1, e: "45/1800*100", m: ["45 ÷ 1 800 = 2,5 %"], p: "Rapporter au marché total des mariages (1,25 %) : le client ne vend pas les robes." }],
    "Le client a 2,5 % d'un marché très fragmenté de 1,8 Md€ : il y a de la place pour une stratégie de consolidation (rachat de lieux indépendants).");

  // ================= 12. Benchmark de coûts =================
  K("X056", 12, "Transport aérien", "L'écart de coût avec la low-cost",
    "Une compagnie classique compare ses coûts à ceux de deux concurrents.",
    "« Combien d'économies faudrait-il pour être au niveau de la low-cost ? »",
    [T("Coûts et capacité", "", ["Compagnie", "Coûts totaux (Md€)", "Sièges-km offerts (Md)"], [["Client", "4,0", "50"], ["Low-cost", "2,4", "40"], ["Concurrent B", "3,0", "40"]])],
    [{ q: "Coût par siège-km du client (centimes) ?", o: ["Ramener les coûts à une unité commune : coût par siège-km", "Comparer les coûts totaux", "Comparer les sièges-km", "Coûts ÷ nombre d'avions"], ok: 0,
       a: 8, u: "c€", tol: 0.1, e: "4/50*100", m: ["4 Md€ ÷ 50 Md = 0,08 € = 8 c€"] },
     { q: "Coût par siège-km de la low-cost (centimes) ?", a: 6, u: "c€", tol: 0.1, e: "2.4/40*100", m: ["2,4 ÷ 40 = 0,06 € = 6 c€", "Concurrent B : 7,5 c€"] },
     { q: "Économie nécessaire pour être au niveau de la low-cost (Md€) ?", a: 1, u: "Md€", tol: 0.02, e: "(0.08-0.06)*50", m: ["2 c€ × 50 Md de sièges-km = 1 Md€", "Soit −25 % des coûts"] }],
    "L'écart est de 25 % (1 Md€). Une partie est structurelle (réseau, hubs, service à bord) : il faut séparer ce qui se rattrape (productivité, achats) de ce qui tient au modèle.");

  K("X057", 12, "Distribution", "Productivité du personnel en magasin",
    "Une enseigne compare ses magasins à ceux d'un concurrent de format similaire. Une heure travaillée coûte 25 € chargée.",
    "« Quel est le potentiel d'économie sur le personnel ? »",
    [T("Magasin moyen", "", ["", "Client", "Concurrent"], [["CA annuel", "50 M€", "60 M€"], ["Heures travaillées par an", "500 k", "400 k"]])],
    [{ q: "CA par heure travaillée du client (€) ?", o: ["Productivité = CA par heure, puis heures nécessaires au niveau du concurrent", "Comparer les heures seulement", "Comparer les CA", "CA ÷ nombre de salariés"], ok: 0,
       a: 100, u: "€", tol: 1, e: "50000000/500000", m: ["50 M€ ÷ 500 k h = 100 €/h", "Concurrent : 60 M€ ÷ 400 k h = 150 €/h"] },
     { q: "Heures nécessaires au client à la productivité du concurrent (milliers) ?", a: 333, u: "k h", tol: 3, e: "50000/150", m: ["50 M€ ÷ 150 €/h ≈ 333 k h"] },
     { q: "Économie annuelle possible (M€) ?", a: 4.17, u: "M€", tol: 0.08, e: "(500-50000/150)*25/1000", m: ["500 − 333 = 167 k h", "× 25 € ≈ 4,2 M€"] }],
    "Le potentiel théorique est de 4,2 M€ par magasin, soit un tiers des heures. Avant de recommander, vérifier ce qui explique l'écart : services en magasin, horaires d'ouverture, caisses automatiques chez le concurrent.");

  K("X058", 12, "Hôpitaux", "Le coût d'un séjour",
    "Un groupe hospitalier compare trois de ses établissements.",
    "« L'hôpital C coûte trop cher. Combien gagnerait-on s'il s'alignait sur B ? »",
    [T("Établissements", "", ["Hôpital", "Coûts totaux (M€)", "Séjours (k)"], [["A", "120", "30"], ["B", "90", "25"], ["C", "150", "30"]])],
    [{ q: "Coût par séjour de C (€) ?", o: ["Coût par séjour, puis écart × séjours de C", "Comparer les coûts totaux", "Coûts ÷ nombre de lits", "Moyenne des coûts des trois"], ok: 0,
       a: 5000, u: "€", tol: 20, e: "150000/30", m: ["150 M€ ÷ 30 k = 5 000 €", "A : 4 000 € ; B : 3 600 €"] },
     { q: "Économie si C atteint le coût par séjour de B (M€) ?", a: 42, u: "M€", tol: 0.5, e: "(5000-3600)*30/1000", m: ["5 000 − 3 600 = 1 400 € par séjour", "× 30 k séjours = 42 M€"] },
     { q: "Avant de recommander, que faut-il vérifier en premier ?", o: ["La lourdeur des patients (case mix) de chaque hôpital", "Le nombre de places de parking", "Le CA de C", "L'âge des bâtiments seulement"], ok: 0,
       m: ["Un hôpital qui traite des cas plus graves (réanimation, cancérologie) a des séjours plus chers.", "Il faut comparer à case mix égal (coût par séjour pondéré par la gravité)."] }],
    "Potentiel brut de 42 M€, à corriger par le case mix : si C est un centre de référence avec des patients plus lourds, une partie de l'écart est justifiée.");

  K("X059", 12, "Industrie", "Le potentiel d'économies sur les achats",
    "Un industriel fait 1,2 Md€ de CA. Un benchmark donne le potentiel d'économie par catégorie d'achats.",
    "« Combien peut-on gagner sur les achats, et où ? »",
    [T("Achats", "", ["Catégorie", "Dépense (M€)", "Potentiel d'économie"], [["Matières premières", "400", "3 %"], ["Transport", "100", "8 %"], ["Énergie", "80", "5 %"], ["Services", "120", "10 %"]])],
    [{ q: "Économie totale possible (M€) ?", o: ["Dépense × potentiel par catégorie, puis additionner", "Dépense totale × potentiel moyen", "Potentiel le plus haut × dépense totale", "Additionner les potentiels"], ok: 0,
       a: 36, u: "M€", tol: 0.5, e: "400*0.03+100*0.08+80*0.05+120*0.10", m: ["12 + 8 + 4 + 12 = 36 M€"], p: "Moyenne simple des potentiels (6,5 %) × 700 = 45,5 M€ : on surpondère les petites catégories." },
     { q: "Part de l'économie venant des achats hors matières (%) ?", a: 66.7, u: "%", tol: 0.5, e: "24/36*100", m: ["8 + 4 + 12 = 24 M€", "24 ÷ 36 = 2/3"] },
     { q: "Gain en points de marge (sur 1,2 Md€ de CA) ?", a: 3, u: "points", tol: 0.05, e: "36/1200*100", m: ["36 ÷ 1 200 = 3 %"] }],
    "36 M€ possibles, soit 3 points de marge. Les deux tiers viennent des achats hors matières, qui ne pèsent que 43 % de la dépense : c'est là qu'il faut commencer.");

  K("X060", 12, "Télécoms", "Quelle unité pour comparer les coûts réseau ?",
    "Un opérateur compare ses coûts de réseau à ceux d'un concurrent.",
    "« Notre réseau coûte-t-il trop cher ? »",
    [T("Réseau", "", ["", "Client", "Concurrent"], [["Coûts d'exploitation réseau (M€)", "1 200", "900"], ["Abonnés (M)", "15", "12"], ["Sites (antennes)", "20 000", "18 000"]])],
    [{ q: "Quelle unité de comparaison est la plus juste pour les coûts de réseau ?", o: ["Le coût par site : c'est le nombre de sites qui fait les coûts", "Le coût par abonné", "Le coût total", "Le coût par employé"], ok: 0,
       m: ["Les coûts de réseau (loyers, énergie, maintenance) dépendent du nombre de sites, pas du nombre d'abonnés.", "Par abonné : 80 € contre 75 €, écart faible et trompeur."] },
     { q: "Coût par site du client (k€) ?", a: 60, u: "k€", tol: 0.5, e: "1200000/20000", m: ["1 200 M€ ÷ 20 000 = 60 k€", "Concurrent : 900 ÷ 18 000 = 50 k€"] },
     { q: "Économie si le client atteint 50 k€ par site (M€) ?", a: 200, u: "M€", tol: 2, e: "(60-50)*20000/1000", m: ["10 k€ × 20 000 sites = 200 M€"] }],
    "Par abonné l'écart semble faible (7 %) ; par site il est de 20 %, soit 200 M€. Pistes : partage de sites avec un autre opérateur, renégociation des loyers, efficacité énergétique.");

  // ================= 13. Pricing et élasticité =================
  K("X061", 13, "Boulangerie de quartier", "Quel prix pour la nouvelle tarte ?",
    "Une boulangerie a testé trois prix pour une tarte, une semaine chacun. Chaque tarte coûte 4 € à produire.",
    "« Quel prix retenir ? »",
    [L("Ventes par semaine selon le prix", "tartes", ["8 €", "10 €", "12 €"], [{ n: "Tartes vendues", v: [1000, 800, 550] }])],
    [{ q: "Marge par semaine à 10 € (€) ?", o: ["Marge totale = (prix − coût) × volume pour chaque prix", "Le CA le plus haut", "Le volume le plus haut", "Le prix le plus haut"], ok: 0,
       a: 4800, u: "€", tol: 10, e: "(10-4)*800", m: ["(10 − 4) × 800 = 4 800 €"] },
     { q: "Marge par semaine à 12 € (€) ?", a: 4400, u: "€", tol: 10, e: "(12-4)*550", m: ["8 × 550 = 4 400 €", "À 8 € : 4 × 1 000 = 4 000 €"] }],
    "10 € maximise la marge (4 800 €), même si 8 € maximise le volume et 12 € le prix unitaire. Il faut maximiser la marge, pas le CA ni le volume.");

  K("X062", 13, "Biens de consommation", "Jusqu'où peut-on perdre du volume ?",
    "Un produit se vend 50 € et coûte 30 €. Le client veut monter son prix de 10 %.",
    "« Combien de volume peut-on perdre sans perdre de marge ? »",
    [T("Produit", "€", ["Indicateur", "Valeur"], [["Prix actuel", "50"], ["Coût variable", "30"], ["Hausse de prix envisagée", "+10 %"]])],
    [{ q: "Nouvelle marge unitaire (€) ?", o: ["Comparer l'ancienne et la nouvelle marge unitaire", "Comparer les prix", "Appliquer +10 % à la marge", "Comparer les coûts"], ok: 0,
       a: 25, u: "€", tol: 0.1, e: "55-30", m: ["Nouveau prix : 55 €", "55 − 30 = 25 € (contre 20)"] },
     { q: "Baisse de volume maximum acceptable (%) ?", a: 20, u: "%", tol: 0.3, e: "(1-20/25)*100", m: ["Il faut V × 25 ≥ V₀ × 20", "V ≥ 0,8 × V₀ : on peut perdre jusqu'à 20 %"], p: "Répondre 10 % : la marge unitaire monte de 25 %, pas de 10 %." },
     { q: "Élasticité prix maximum tolérée (en valeur absolue) ?", a: 2, u: "", tol: 0.05, e: "20/10", m: ["−20 % de volume ÷ +10 % de prix = −2"] }],
    "La hausse est rentable tant que la demande ne baisse pas de plus de 20 % (élasticité inférieure à 2 en valeur absolue). Pour un produit peu substituable, c'est probable.");

  K("X063", 13, "Équipement électrique", "Une hausse de prix, deux clientèles",
    "Un fabricant vend aux professionnels et aux particuliers. Il veut monter tous ses prix de 5 %.",
    "« Quel effet sur le CA ? »",
    [T("Segments", "", ["Segment", "CA (M€)", "Élasticité prix"], [["Professionnels", "60", "−0,5"], ["Particuliers", "40", "−2,0"]], "Élasticité −2 : +1 % de prix fait −2 % de volume.")],
    [{ q: "Variation du volume chez les particuliers (%) ?", o: ["Calculer l'effet segment par segment", "Utiliser une élasticité moyenne", "Appliquer +5 % au CA total", "Regarder les pros seulement"], ok: 0,
       a: -10, u: "%", tol: 0.2, e: "-2*5", m: ["−2 × 5 % = −10 %"] },
     { q: "Variation du CA des particuliers (%) ?", a: -5.5, u: "%", tol: 0.2, e: "(1.05*0.9-1)*100", m: ["1,05 × 0,9 = 0,945", "−5,5 %"] },
     { q: "Variation du CA total (M€) ?", a: -0.78, u: "M€", tol: 0.1, e: "60*(1.05*0.975-1)+40*(1.05*0.9-1)", m: ["Pros : volume −2,5 % ; 1,05 × 0,975 ≈ 1,024 ; +1,4 M€", "Particuliers : −5,5 % × 40 = −2,2 M€", "Total ≈ −0,8 M€"] }],
    "Une hausse uniforme fait perdre du CA. Il faut une hausse ciblée : +5 % chez les pros (+1,4 M€), prix stables chez les particuliers.");

  K("X064", 13, "Logiciels", "Vendre en lot ou séparément ?",
    "Un éditeur vend deux logiciels, A et B, à deux types de clients de même taille (1 000 clients chacun).",
    "« Faut-il vendre A et B en lot ? »",
    [T("Prix maximum que chaque client accepte de payer", "€ par an", ["", "Logiciel A", "Logiciel B"], [["Client type 1", "60", "20"], ["Client type 2", "40", "50"]])],
    [{ q: "Revenu maximum par paire de clients en vendant séparément (€) ?", o: ["Trouver le meilleur prix séparé de chaque produit, puis le meilleur prix du lot", "Additionner tous les prix maximum", "Prendre les prix les plus hauts", "Moyenne des prix"], ok: 0,
       a: 130, u: "€", tol: 0.5, e: "Math.max(2*40,60)+Math.max(2*20,50)", m: ["A : à 40 €, les deux achètent = 80 € ; à 60 €, un seul = 60 €. On garde 40 €.", "B : à 20 €, 40 € ; à 50 €, 50 €. On garde 50 €.", "Total : 80 + 50 = 130 €"] },
     { q: "Revenu maximum avec un lot A + B (€) ?", a: 160, u: "€", tol: 0.5, e: "Math.max(2*80,90)", m: ["Client 1 accepte 80 € pour le lot ; client 2, 90 €", "À 80 €, les deux achètent : 160 €"] },
     { q: "Gain du lot (%) ?", a: 23.1, u: "%", tol: 0.5, e: "(160-130)/130*100", m: ["30 ÷ 130 ≈ 23 %"] }],
    "Le lot rapporte 23 % de plus, parce que les préférences des clients sont inversées : le lot capte mieux ce qu'ils sont prêts à payer. Pour 1 000 paires, +30 k€ par an.");

  K("X065", 13, "Distribution", "La promotion a-t-elle payé ?",
    "Un distributeur a fait −20 % sur un produit dont la marge brute est de 40 %. Les ventes ont augmenté de 60 %.",
    "« La promotion a fait +60 % de volume. C'est un succès ? »",
    [T("Produit en promotion", "", ["Indicateur", "Valeur"], [["Prix normal", "100 €"], ["Marge brute", "40 %"], ["Remise", "−20 %"], ["Hausse des volumes pendant la promotion", "+60 %"]])],
    [{ q: "Marge unitaire pendant la promotion (€) ?", o: ["Comparer la marge totale avant et pendant la promotion", "Regarder la hausse des volumes", "Regarder le CA", "Comparer les prix"], ok: 0,
       a: 20, u: "€", tol: 0.1, e: "80-60", m: ["Coût : 60 €", "Prix promo : 80 €, marge 20 € (au lieu de 40)"] },
     { q: "Hausse de volume nécessaire pour garder la même marge (%) ?", a: 100, u: "%", tol: 0.5, e: "(40/20-1)*100", m: ["La marge unitaire est divisée par 2", "Il faut doubler les volumes : +100 %"] },
     { q: "Variation de la marge brute du produit (%) ?", a: -20, u: "%", tol: 0.5, e: "(1.6*20/40-1)*100", m: ["1,6 × 20 = 32 € pour 40 € avant", "−20 %"] }],
    "Non : malgré +60 % de volume, la marge du produit baisse de 20 %. La promotion n'est utile que si elle amène des clients qui achètent autre chose (panier) ou si elle écoule un stock.");

  // ================= 14. Rétention et churn =================
  K("X066", 14, "Application d'abonnement", "Où perd-on les clients ?",
    "Une application suit ses cohortes d'abonnés mois par mois.",
    "« Où faut-il agir en priorité pour garder les clients ? »",
    [L("Abonnés encore actifs (% de la cohorte de départ)", "%", ["M1", "M2", "M3", "M6", "M12"], [{ n: "Actifs", v: [100, 70, 55, 40, 30] }])],
    [{ q: "Quelle part des clients part entre le mois 1 et le mois 2 (%) ?", o: ["Calculer le taux de départ de chaque période sur les clients restants", "Lire seulement le chiffre à 12 mois", "Moyenne des points de la courbe", "Différence entre M1 et M12"], ok: 0,
       a: 30, u: "%", tol: 0.3, e: "(100-70)/100*100", m: ["100 → 70 : −30 %"] },
     { q: "Part des clients restants qui partent entre M2 et M3 (%) ?", a: 21.4, u: "%", tol: 0.5, e: "(70-55)/70*100", m: ["15 ÷ 70 ≈ 21 %"], p: "Répondre 15 % : il faut rapporter aux 70 encore là, pas aux 100 du départ." },
     { q: "Où agir en priorité ?", o: ["Le premier mois (accueil, première utilisation)", "Entre le 6ᵉ et le 12ᵉ mois", "Sur les clients de plus d'un an", "Partout de la même façon"], ok: 0,
       m: ["30 % partent dès le premier mois, puis le taux de départ baisse.", "Entre M6 et M12, il ne part que 25 % des restants en 6 mois."] }],
    "La moitié des pertes de l'année se fait dans les deux premiers mois. Priorité : l'accueil et la première expérience (activation), pas les offres de fidélité tardives.");

  K("X067", 14, "Télécoms", "La base d'abonnés va-t-elle continuer à croître ?",
    "Un fournisseur d'accès internet recrute 4 000 abonnés par mois et en perd 3 % par mois.",
    "« Jusqu'où peut monter notre base d'abonnés ? »",
    [T("Données mensuelles", "", ["Indicateur", "Valeur"], [["Base actuelle", "100 000"], ["Nouveaux abonnés par mois", "4 000"], ["Taux de départ mensuel", "3 %"]])],
    [{ q: "Base d'équilibre (milliers d'abonnés) ?", o: ["À l'équilibre, départs = arrivées : base = arrivées ÷ taux de départ", "Base × (1 + 4 %)", "Arrivées × 12", "Base + arrivées"], ok: 0,
       a: 133.3, u: "k", tol: 1, e: "4000/0.03/1000", m: ["Départs = 3 % × base = 4 000", "Base = 4 000 ÷ 3 % ≈ 133 k"] },
     { q: "Base dans un mois (milliers) ?", a: 101, u: "k", tol: 0.1, e: "(100000*0.97+4000)/1000", m: ["100 − 3 + 4 = 101 k"] },
     { q: "Base d'équilibre si le taux de départ tombe à 2 % (milliers) ?", a: 200, u: "k", tol: 1, e: "4000/0.02/1000", m: ["4 000 ÷ 2 % = 200 k"] }],
    "La base plafonnera à 133 k. Baisser le churn d'un point (3 → 2 %) la porte à 200 k : la rétention vaut plus que 50 % d'acquisition en plus.");

  K("X068", 14, "Assurance", "Le coût des résiliations",
    "Un assureur auto perd chaque année une part de ses contrats.",
    "« Combien nous coûtent les résiliations ? »",
    [T("Portefeuille", "", ["Indicateur", "Valeur"], [["Contrats", "500 000"], ["Taux de résiliation annuel", "12 %"], ["Prime moyenne", "400 € / an"], ["Coût d'acquisition d'un contrat", "200 €"]])],
    [{ q: "Contrats perdus par an (milliers) ?", o: ["Contrats perdus, puis coût pour les remplacer", "Contrats × prime", "Prime × 12 %", "Contrats ÷ 12"], ok: 0,
       a: 60, u: "k", tol: 0.5, e: "500*0.12", m: ["12 % × 500 k = 60 k"] },
     { q: "Coût annuel pour remplacer ces contrats (M€) ?", a: 12, u: "M€", tol: 0.1, e: "60000*200/1e6", m: ["60 k × 200 € = 12 M€"] },
     { q: "Durée de vie moyenne d'un contrat (ans) ?", a: 8.3, u: "ans", tol: 0.1, e: "1/0.12", m: ["1 ÷ 12 % ≈ 8,3 ans"] }],
    "Les résiliations coûtent 12 M€ par an rien qu'en acquisition. Baisser la résiliation de 2 points économise 2 M€ par an et allonge la vie d'un contrat à 10 ans.");

  K("X069", 14, "Logiciel par abonnement", "Rétention nette des revenus",
    "Un éditeur de logiciel B2B analyse l'évolution de ses revenus récurrents sur un an.",
    "« Nos clients existants nous font-ils grandir ? »",
    [T("Revenus récurrents annuels (ARR)", "M€", ["Élément", "Montant"], [["ARR début d'année", "10,0"], ["Hausses chez les clients existants", "+1,5"], ["Clients perdus", "−1,0"], ["Baisses chez les clients existants", "−0,5"], ["Nouveaux clients", "+3,0"]])],
    [{ q: "Rétention nette des revenus (%) ?", o: ["Revenu des clients existants en fin d'année ÷ revenu de début, sans les nouveaux", "Croissance totale de l'ARR", "1 − clients perdus", "Nouveaux ÷ début"], ok: 0,
       a: 100, u: "%", tol: 0.3, e: "(10+1.5-1-0.5)/10*100", m: ["10 + 1,5 − 1 − 0,5 = 10", "10 ÷ 10 = 100 %"], p: "Inclure les nouveaux clients : la rétention ne mesure que la base existante." },
     { q: "ARR de fin d'année (M€) ?", a: 13, u: "M€", tol: 0.05, e: "10+1.5-1-0.5+3", m: ["10 + 3 = 13 M€"] },
     { q: "Croissance de l'ARR (%) ?", a: 30, u: "%", tol: 0.3, e: "3/10*100", m: ["+3 ÷ 10 = 30 %"] }],
    "La base existante ne grandit pas (100 %) : toute la croissance de 30 % vient des nouveaux clients. Les bons logiciels B2B sont au-dessus de 110 % : il faut travailler les ventes additionnelles et les départs.");

  K("X070", 14, "Télécoms", "Qui part ?",
    "Un opérateur segmente sa base par ancienneté.",
    "« Où se concentre le churn ? »",
    [T("Base par ancienneté", "", ["Ancienneté", "Part de la base", "Churn annuel"], [["Moins d'un an", "30 %", "25 %"], ["1 à 3 ans", "40 %", "12 %"], ["Plus de 3 ans", "30 %", "5 %"]])],
    [{ q: "Churn moyen de la base (%) ?", o: ["Moyenne pondérée par la part de chaque segment", "Moyenne simple des trois churns", "Churn du plus gros segment", "Churn le plus élevé"], ok: 0,
       a: 13.8, u: "%", tol: 0.2, e: "0.3*25+0.4*12+0.3*5", m: ["7,5 + 4,8 + 1,5 = 13,8 %"], p: "Moyenne simple : (25 + 12 + 5) ÷ 3 = 14 % ; ici proche, mais faux dès que les poids diffèrent." },
     { q: "Part des départs venant des clients de moins d'un an (%) ?", a: 54.3, u: "%", tol: 0.5, e: "7.5/13.8*100", m: ["7,5 ÷ 13,8 ≈ 54 %"] }],
    "Plus de la moitié des départs vient des clients récents, qui ne sont que 30 % de la base. La première année est décisive : qualité de l'installation, premier contact avec le service client, fin des promotions d'entrée.");

  // ================= 15. Scénarios et espérance =================
  K("X071", 15, "Biens de consommation", "Lancer ou pas ?",
    "Une entreprise hésite à lancer un produit. Son équipe a estimé trois scénarios.",
    "« Faut-il lancer ? »",
    [T("Scénarios", "", ["Scénario", "Probabilité", "Résultat (M€)"], [["Succès", "30 %", "+50"], ["Moyen", "50 %", "+10"], ["Échec", "20 %", "−40"]])],
    [{ q: "Espérance de résultat (M€) ?", o: ["Somme des résultats pondérés par leur probabilité", "Moyenne simple des trois résultats", "Le scénario le plus probable", "Le meilleur scénario"], ok: 0,
       a: 12, u: "M€", tol: 0.2, e: "0.3*50+0.5*10+0.2*-40", m: ["15 + 5 − 8 = 12 M€"] },
     { q: "Espérance si l'échec passe à 40 % et le scénario moyen à 30 % (M€) ?", a: 2, u: "M€", tol: 0.2, e: "0.3*50+0.3*10+0.4*-40", m: ["15 + 3 − 16 = 2 M€"] }],
    "L'espérance est positive (12 M€) mais fragile : 20 points de plus en échec la ramènent à 2 M€. Avant de lancer, réduire le risque d'échec (test de marché, lancement progressif).");

  K("X072", 15, "Pharmacie", "Que vaut un médicament en essai ?",
    "Un laboratoire a un médicament en phase II. La phase III coûtera 200 M€, payés seulement si la phase II réussit.",
    "« Combien vaut ce projet aujourd'hui ? »",
    [T("Probabilités de succès", "", ["Étape", "Probabilité de succès"], [["Phase II", "40 %"], ["Phase III", "60 %"], ["Autorisation", "90 %"]], "Valeur du médicament s'il est commercialisé : 1 Md€ (actualisée).")],
    [{ q: "Probabilité d'arriver sur le marché (%) ?", o: ["Multiplier les probabilités des étapes", "Additionner les probabilités", "Prendre la plus faible", "Moyenne des probabilités"], ok: 0,
       a: 21.6, u: "%", tol: 0.2, e: "0.4*0.6*0.9*100", m: ["0,4 × 0,6 = 0,24", "× 0,9 = 0,216"] },
     { q: "Valeur espérée des revenus (M€) ?", a: 216, u: "M€", tol: 2, e: "0.216*1000", m: ["21,6 % × 1 000 = 216 M€"] },
     { q: "Valeur espérée nette du coût de la phase III (M€) ?", a: 136, u: "M€", tol: 2, e: "216-0.4*200", m: ["La phase III n'est payée que dans 40 % des cas : 0,4 × 200 = 80", "216 − 80 = 136 M€"], p: "Retirer 200 M€ en entier : on ne paie la phase III que si la phase II réussit." }],
    "Le projet vaut environ 136 M€. Le fait de pouvoir arrêter après la phase II (option) vaut 120 M€ par rapport à un engagement ferme.");

  K("X073", 15, "Événementiel", "Un stand de glaces dépendant de la météo",
    "Un glacier loue un stand pour un festival d'été. La location coûte 15 k€.",
    "« Le stand vaut-il le coup ? Et faut-il prendre l'assurance météo ? »",
    [T("Scénarios météo", "", ["Météo", "Probabilité", "CA du stand (k€)"], [["Chaud", "50 %", "30"], ["Normal", "30 %", "15"], ["Pluvieux", "20 %", "5"]], "Assurance météo : on paie 2 k€, on reçoit 10 k€ s'il pleut. On néglige le coût des glaces.")],
    [{ q: "CA espéré (k€) ?", o: ["Espérance du CA, puis du résultat après location", "CA du scénario chaud", "Moyenne simple des CA", "CA normal"], ok: 0,
       a: 20.5, u: "k€", tol: 0.2, e: "0.5*30+0.3*15+0.2*5", m: ["15 + 4,5 + 1 = 20,5 k€"] },
     { q: "Résultat espéré sans assurance (k€) ?", a: 5.5, u: "k€", tol: 0.1, e: "20.5-15", m: ["20,5 − 15 = 5,5 k€"] },
     { q: "Résultat espéré avec assurance (k€) ?", a: 5.5, u: "k€", tol: 0.1, e: "20.5-15-2+0.2*10", m: ["−2 + 20 % × 10 = 0 : l'assurance a une espérance nulle", "5,5 k€"] }],
    "Le stand rapporte 5,5 k€ en espérance. L'assurance ne change pas l'espérance, mais réduit la perte en cas de pluie : −2 k€ au lieu de −10 k€ (5 − 15 − 2 + 10). Si le glacier ne peut pas encaisser une perte de 10 k€, il faut la prendre.");

  K("X074", 15, "Industrie", "Transiger ou aller au procès ?",
    "Une entreprise est poursuivie. La partie adverse propose une transaction à 30 M€.",
    "« Faut-il accepter la transaction ? »",
    [T("Procès", "", ["Issue", "Probabilité", "Coût (M€)"], [["Gagner", "40 %", "0"], ["Perdre", "60 %", "50"]], "Frais d'avocats du procès : 5 M€ dans tous les cas.")],
    [{ q: "Coût espéré du procès (M€) ?", o: ["Coût espéré du procès, frais compris, à comparer à la transaction", "Comparer 50 et 30", "Comparer 0 et 30", "Moyenne de 0 et 50"], ok: 0,
       a: 35, u: "M€", tol: 0.2, e: "0.6*50+5", m: ["60 % × 50 = 30", "+ 5 de frais = 35 M€"], p: "Oublier les frais d'avocats, qu'on paie même en gagnant." },
     { q: "Probabilité de perdre à partir de laquelle la transaction devient intéressante (%) ?", a: 50, u: "%", tol: 0.5, e: "(30-5)/50*100", m: ["p × 50 + 5 = 30", "p = 25 ÷ 50 = 50 %"] }],
    "Il faut accepter : la transaction coûte 30 M€ contre 35 M€ espérés pour le procès. Le procès ne vaudrait le coup que si les avocats estimaient le risque de perdre sous 50 %.");

  K("X075", 15, "Pétrole", "Un champ pétrolier et le prix du baril",
    "Une compagnie étudie un champ qui produira 10 M de barils. Le coût d'extraction est de 55 $ par baril.",
    "« Quelle marge espérer, et que se passe-t-il dans le pire cas ? »",
    [T("Scénarios de prix", "", ["Prix du baril", "Probabilité"], [["60 $", "30 %"], ["80 $", "50 %"], ["100 $", "20 %"]])],
    [{ q: "Prix espéré du baril ($) ?", o: ["Prix espéré, puis marge = (prix − coût) × barils, et le pire cas", "Prix le plus probable seul", "Moyenne simple des prix", "Prix le plus bas seul"], ok: 0,
       a: 78, u: "$", tol: 0.3, e: "0.3*60+0.5*80+0.2*100", m: ["18 + 40 + 20 = 78 $"] },
     { q: "Marge espérée (M$) ?", a: 230, u: "M$", tol: 2, e: "(78-55)*10", m: ["(78 − 55) × 10 M = 230 M$"] },
     { q: "Marge dans le pire scénario (M$) ?", a: 50, u: "M$", tol: 1, e: "(60-55)*10", m: ["(60 − 55) × 10 = 50 M$"] }],
    "Marge espérée de 230 M$, et même à 60 $ le champ reste rentable (50 M$). Le projet est robuste au prix ; le vrai risque est le coût d'extraction (+5 $ suffit à annuler la marge à 60 $).");
})(EXDATA);
if (typeof module !== "undefined") module.exports = EXDATA;
