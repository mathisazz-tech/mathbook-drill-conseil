/* MathDrill — mini-cases sur exhibits (5) : familles 21 à 25, ajoutées après l'inventaire des gestes de lecture.
   Exhibits originaux : aucune donnée, aucun libellé ni contexte repris d'un cas réel. */
var EXDATA = EXDATA || { cases: [], fam: {} };
(function (X) {
  "use strict";
  function T(t, u, h, r, n) { return { k: "t", t: t, u: u, h: h, r: r, n: n }; }
  function B(t, u, x, s, n, o) { o = o || {}; return { k: "b", t: t, u: u, x: x, s: s, n: n, stack: !!o.stack, pct: !!o.pct, dec: o.dec, hz: !!o.hz, cap: o.cap, capn: o.capn }; }
  // Bulles : pts = [{ n, x, y, s }] ; ax = [axe x, axe y, taille]
  function U(t, ax, pts, n) { return { k: "u", t: t, ax: ax, pts: pts, n: n }; }
  function W(t, u, p, n, open) { return { k: "w", t: t, u: u, p: p, n: n, open: !!open }; }
  function K(id, f, sec, t, c, ask, x, st, so) { X.cases.push({ id: id, f: f, sec: sec, t: t, c: c, ask: ask, x: x, st: st, so: so }); }
  Object.assign(X.fam, { 21: "Prioriser segments et initiatives", 22: "Du P&L au cash, réconcilier", 23: "Capacité contrainte", 24: "Cohortes et entonnoir", 25: "Réponse concurrentielle" });

  // ================= 21. Prioriser =================
  K("X101", 21, "Équipement médical", "Quel segment attaquer en premier ?",
    "Un fabricant de matériel médical peut se lancer dans un seul nouveau segment cette année. Il vise la même part de marché partout.",
    "« Lequel de ces quatre segments attaquer en premier ? »",
    [U("Segments possibles", ["Croissance annuelle (%)", "Marge du segment (%)", "Taille (M€)"], [{ n: "A", x: 2, y: 10, s: 200 }, { n: "B", x: 15, y: 25, s: 80 }, { n: "C", x: 5, y: 20, s: 120 }, { n: "D", x: 20, y: 30, s: 40 }], "Taille de la bulle = taille du segment aujourd'hui. Repères : 1,05³ ≈ 1,16 ; 1,15³ ≈ 1,52.")],
    [{ q: "Profit total du segment C aujourd'hui (M€) ?", o: ["Taille × marge pour chaque segment, puis projeter avec la croissance", "Choisir la plus grosse bulle", "Choisir la croissance la plus forte", "Choisir la marge la plus haute"], ok: 0,
       a: 24, u: "M€", tol: 0.3, e: "120*0.2", m: ["120 × 20 % = 24 M€", "A : 20 ; B : 20 ; D : 12"], p: "Prendre la plus grosse bulle (A) : c'est le plus gros CA, pas le plus gros profit." },
     { q: "Profit du segment B dans 3 ans (M€) ?", h: "Taille dans 3 ans = taille × 1,15³, puis × marge.", a: 30.4, u: "M€", tol: 0.8, e: "80*Math.pow(1.15,3)*0.25", m: ["80 × 1,52 ≈ 122 M€", "× 25 % ≈ 30 M€"] },
     { q: "Profit du segment C dans 3 ans (M€) ?", a: 27.8, u: "M€", tol: 0.8, e: "120*Math.pow(1.05,3)*0.2", m: ["120 × 1,16 ≈ 139 M€", "× 20 % ≈ 28 M€"] },
     { q: "Quel segment attaquer en premier ?", o: ["B : le plus gros profit dans 3 ans et une forte croissance", "A : le plus gros segment", "C : le plus gros profit aujourd'hui", "D : la croissance et la marge les plus hautes"], ok: 0,
       m: ["Aujourd'hui C devance B (24 contre 20), mais B le dépasse en 3 ans (30 contre 28) et continue de croître trois fois plus vite.", "D est attractif mais trop petit : 12 M€ de profit."] }],
    "B : profit comparable à C aujourd'hui, mais il le dépasse dans 3 ans et croît trois fois plus vite. Il faut comparer des profits (taille × marge), puis les projeter, et pas choisir la plus grosse bulle.");

  K("X102", 21, "Industrie", "Quelles initiatives financer ?",
    "Une usine a identifié cinq projets de réduction de coûts. Le budget d'investissement est de 9 M€ cette année.",
    "« Quels projets lancer avec 9 M€ ? »",
    [T("Projets", "M€", ["Projet", "Économie annuelle", "Investissement"], [["A", "4", "2"], ["B", "3", "6"], ["C", "2", "0,5"], ["D", "5", "10"], ["E", "1,5", "1,5"]])],
    [{ q: "Économie par euro investi du projet C ?", o: ["Économie ÷ investissement pour chaque projet, puis remplir le budget", "Prendre la plus grosse économie d'abord", "Prendre le plus petit investissement d'abord", "Économie − investissement"], ok: 0,
       a: 4, u: "€ par €", tol: 0.05, e: "2/0.5", m: ["2 ÷ 0,5 = 4", "A : 2 ; E : 1 ; B : 0,5 ; D : 0,5"] },
     { q: "En prenant les projets par ratio décroissant (C, A, E) puis en s'arrêtant, quelle économie annuelle (M€) ?", a: 7.5, u: "M€", tol: 0.05, e: "2+4+1.5", m: ["C + A + E = 2 + 4 + 1,5 = 7,5 M€", "Investi : 0,5 + 2 + 1,5 = 4 M€ ; il reste 5 M€, pas assez pour B (6) ni D (10)"] },
     { q: "Meilleure économie possible avec 9 M€ (M€) ?", h: "Essaie de remplacer E par B : le budget le permet-il ?", a: 9, u: "M€", tol: 0.05, e: "4+3+2", m: ["A + B + C : investi 2 + 6 + 0,5 = 8,5 M€", "Économie 4 + 3 + 2 = 9 M€, mieux que 7,5"], p: "S'arrêter au classement par ratio : il faut aussi utiliser le budget restant." }],
    "Lancer A, B et C : 9 M€ d'économies par an pour 8,5 M€ investis. Le ratio sert à classer, mais il faut ensuite remplir l'enveloppe au mieux.");

  K("X103", 21, "Distribution B2B", "Faut-il arrêter les petits clients ?",
    "Un grossiste sert trois types de clients. Le directeur commercial veut arrêter les très petites entreprises (TPE), qu'il juge non rentables.",
    "« Arrêter les TPE améliore-t-il le résultat ? »",
    [T("Rentabilité par type de client", "M€", ["Segment", "CA", "Marge brute", "Coût pour servir"], [["Grands comptes", "50", "20 %", "4"], ["PME", "30", "35 %", "6"], ["TPE", "20", "40 %", "9"]], "40 % du coût pour servir les TPE est fixe (entrepôt, systèmes) et resterait si on les arrête.")],
    [{ q: "Contribution des TPE (M€) ?", o: ["Marge brute − coût pour servir, par segment", "Comparer les CA", "Comparer les taux de marge brute", "CA − coût pour servir"], ok: 0,
       a: -1, u: "M€", tol: 0.05, e: "20*0.4-9", m: ["20 × 40 % = 8 M€ de marge brute", "8 − 9 = −1 M€"] },
     { q: "Contribution des PME en % de leur CA ?", a: 15, u: "%", tol: 0.2, e: "(30*0.35-6)/30*100", m: ["30 × 35 % = 10,5 ; − 6 = 4,5 M€", "4,5 ÷ 30 = 15 %"] },
     { q: "Variation du résultat si l'on arrête les TPE (M€) ?", a: -2.6, u: "M€", tol: 0.05, e: "-20*0.4+9*0.6", m: ["On perd 8 M€ de marge brute", "On n'économise que 60 % de 9 = 5,4 M€", "8 − 5,4 : le résultat baisse de 2,6 M€"], p: "Dire +1 M€ : une partie des coûts reste quand on arrête un segment." }],
    "Non : les TPE semblent perdre 1 M€, mais les arrêter ferait perdre 2,6 M€, car 40 % de leurs coûts resteraient. Mieux vaut réduire leur coût de service (commande en ligne, minimum de commande).");

  K("X104", 21, "Services aux entreprises", "Dans quel pays s'implanter d'abord ?",
    "Une société française de services veut ouvrir un premier pays étranger. Marge opérationnelle visée : 15 % du CA partout.",
    "« Quel pays ouvrir en premier ? »",
    [T("Pays candidats", "", ["Pays", "Marché (M€)", "Part visée", "Coût d'entrée (M€)"], [["Allemagne", "500", "2 %", "6"], ["Espagne", "200", "5 %", "3"], ["Italie", "300", "3 %", "4"]])],
    [{ q: "Profit annuel visé en Allemagne (M€) ?", o: ["Marché × part × marge, puis délai de récupération du coût d'entrée", "Choisir le plus gros marché", "Choisir le coût d'entrée le plus bas", "Marché × part seulement"], ok: 0,
       a: 1.5, u: "M€", tol: 0.03, e: "500*0.02*0.15", m: ["500 × 2 % = 10 M€ de CA", "× 15 % = 1,5 M€"] },
     { q: "Délai de récupération en Espagne (ans) ?", a: 2, u: "ans", tol: 0.05, e: "3/(200*0.05*0.15)", m: ["200 × 5 % × 15 % = 1,5 M€ par an", "3 ÷ 1,5 = 2 ans", "Allemagne : 6 ÷ 1,5 = 4 ans ; Italie : 4 ÷ 1,35 ≈ 3 ans"] },
     { q: "Quel pays d'abord ?", o: ["L'Espagne : même profit que l'Allemagne pour deux fois moins d'investissement", "L'Allemagne : le plus gros marché", "L'Italie : le compromis", "Les trois en même temps"], ok: 0,
       m: ["Allemagne et Espagne rapportent 1,5 M€ chacune, mais l'Espagne coûte 3 M€ au lieu de 6.", "Si la part de 5 % en Espagne est réaliste : c'est l'hypothèse à tester."] }],
    "L'Espagne d'abord : payback de 2 ans contre 4 pour l'Allemagne. Le plus gros marché n'est pas la meilleure porte d'entrée ; la part de 5 % visée en Espagne est l'hypothèse à vérifier.");

  K("X105", 21, "Électroménager", "Quel produit pousser ?",
    "Un fabricant vend trois gammes pour 200 M€ de CA. Le mix s'est dégradé en un an.",
    "« Que vaut un rééquilibrage du mix vers la gamme A ? »",
    [B("Mix des ventes", "% du CA", ["N−1", "N"], [{ n: "A (marge 40 %)", v: [30, 20] }, { n: "B (marge 25 %)", v: [40, 40] }, { n: "C (marge 10 %)", v: [30, 40] }], "CA : 200 M€ les deux années.", { stack: true, pct: true })],
    [{ q: "Taux de marge moyen en N (%) ?", o: ["Moyenne des marges pondérée par le mix", "Moyenne simple des trois marges", "Marge de la plus grosse gamme", "Marge de A"], ok: 0,
       a: 22, u: "%", tol: 0.1, e: "0.2*40+0.4*25+0.4*10", m: ["0,2 × 40 + 0,4 × 25 + 0,4 × 10 = 8 + 10 + 4 = 22 %", "N−1 : 12 + 10 + 3 = 25 %"] },
     { q: "Gain de marge si 10 points du CA passent de C à A (M€) ?", a: 6, u: "M€", tol: 0.1, e: "0.1*(40-10)/100*200", m: ["Chaque euro passé de C à A gagne 40 − 10 = 30 centimes", "10 % × 200 M€ = 20 M€ × 30 % = 6 M€"] }],
    "Le mix a coûté 3 points de marge (6 M€). Faire revenir 10 points de CA de C vers A les récupère entièrement. Priorité : comprendre pourquoi A a reculé (prix, distribution, offre).");

  // ================= 22. Du P&L au cash, réconcilier =================
  K("X106", 22, "Restauration", "Reconstruire le P&L d'une chaîne",
    "Une chaîne de 50 restaurants veut connaître la rentabilité d'un restaurant, puis du groupe.",
    "« Combien gagne un restaurant, et combien gagne le groupe ? »",
    [T("Un restaurant moyen", "", ["Poste", "Valeur"], [["CA annuel", "1,2 M€"], ["Matières (coût des repas)", "30 % du CA"], ["Personnel du restaurant", "35 % du CA"], ["Loyer", "120 k€ / an"], ["Nombre de restaurants", "50"], ["Frais de siège (groupe)", "6 M€ / an"]])],
    [{ q: "Contribution d'un restaurant, avant frais de siège (k€) ?", o: ["Résultat d'un restaurant (CA − ses coûts), puis × restaurants − siège", "CA × marge", "CA du groupe − frais de siège", "CA − matières"], ok: 0,
       a: 300, u: "k€", tol: 2, e: "1200*(1-0.3-0.35)-120", m: ["1 200 × 35 % = 420 k€", "− 120 de loyer = 300 k€"], p: "On appelle souvent cette contribution « four-wall » (les quatre murs du restaurant)." },
     { q: "EBITDA du groupe (M€) ?", a: 9, u: "M€", tol: 0.05, e: "50*0.3-6", m: ["50 × 0,3 = 15 M€", "− 6 M€ de siège = 9 M€"] },
     { q: "Marge d'EBITDA du groupe (%) ?", a: 15, u: "%", tol: 0.2, e: "9/60*100", m: ["CA : 50 × 1,2 = 60 M€", "9 ÷ 60 = 15 %"] }],
    "Un restaurant contribue 300 k€ (25 % de son CA) ; le siège coûte 120 k€ par restaurant. Ouvrir des restaurants dilue le siège : à 60 restaurants, l'EBITDA passerait à 12 M€.");

  K("X107", 22, "Industrie", "Le total ne tombe pas juste",
    "La direction présente le CA par région. Tu dois calculer le poids de chaque région.",
    "« Quelle part du CA fait la région Nord ? »",
    [T("CA par région", "M€", ["Région", "CA"], [["Nord", "120"], ["Sud", "80"], ["Est", "60"], ["Ouest", "40"], ["Total groupe", "330"]])],
    [{ q: "Somme des régions (M€) ?", o: ["Vérifier que les régions font le total avant de calculer des parts", "Prendre 120 ÷ 330 directement", "Prendre 120 ÷ 300 directement", "Ignorer le total"], ok: 0,
       a: 300, u: "M€", tol: 0.5, e: "120+80+60+40", m: ["120 + 80 + 60 + 40 = 300 M€"] },
     { q: "Écart avec le total annoncé (% du total) ?", a: 9.1, u: "%", tol: 0.2, e: "30/330*100", m: ["330 − 300 = 30 M€", "30 ÷ 330 ≈ 9 %"] },
     { q: "Que faire de cet écart ?", o: ["Demander ce qu'il contient (export, activité non répartie, éliminations) avant de conclure", "L'ignorer", "Le répartir au prorata", "Corriger le total à 300"], ok: 0, m: ["9 % ne s'ignore pas : la part du Nord vaut 36 % du groupe, ou 40 % des régions.", "En entretien, dis-le tout de suite : « les régions font 300 sur 330, qu'y a-t-il dans les 30 ? »"] }],
    "Les régions ne font que 300 sur 330 M€. Le Nord pèse 36 % du groupe et 40 % des régions. Toujours réconcilier les totaux avant de calculer des parts, et poser la question à voix haute.");

  K("X108", 22, "Services", "Pourquoi l'EBITDA bouge plus que le CA",
    "Une société de services suit son P&L sur deux ans.",
    "« Le CA monte de 10 % et l'EBITDA de 30 %. Et si le CA baisse l'an prochain ? »",
    [T("P&L", "M€", ["", "N−1", "N"], [["CA", "100", "110"], ["Coûts variables", "60", "66"], ["Coûts fixes", "30", "31"], ["EBITDA", "10", "13"]])],
    [{ q: "Croissance de l'EBITDA (%) ?", o: ["Séparer coûts fixes et variables, puis tester une baisse du CA", "Supposer que l'EBITDA suit le CA", "Regarder la marge seulement", "Comparer les coûts fixes"], ok: 0,
       a: 30, u: "%", tol: 0.3, e: "(13-10)/10*100", m: ["3 ÷ 10 = 30 %"] },
     { q: "Effet de levier (croissance EBITDA ÷ croissance CA) ?", a: 3, u: "×", tol: 0.05, e: "30/10", m: ["30 % ÷ 10 % = 3"] },
     { q: "EBITDA si le CA retombe à 99 M€, coûts fixes à 31 (M€) ?", h: "Les coûts variables font 60 % du CA.", a: 8.6, u: "M€", tol: 0.1, e: "99*0.4-31", m: ["Marge sur coûts variables : 40 % × 99 = 39,6", "− 31 = 8,6 M€ (−34 %)"] }],
    "Les coûts fixes ne suivent pas le CA : l'EBITDA amplifie le CA par trois, dans les deux sens. −10 % de CA ferait −34 % d'EBITDA. Il faut rendre variable une partie des coûts fixes (sous-traitance, intérimaires).");

  K("X109", 22, "Logistique", "Quand le projet devient-il autofinancé ?",
    "Une entreprise ouvre une nouvelle plateforme. L'EBITDA monte vite mais les investissements arrivent d'abord.",
    "« De combien de financement avons-nous besoin, et quand serons-nous autofinancés ? »",
    [T("Plan sur 3 ans", "M€", ["", "Année 1", "Année 2", "Année 3"], [["EBITDA", "20", "24", "28"], ["Investissements", "30", "10", "5"], ["Hausse du BFR", "2", "2", "2"], ["Impôts", "3", "4", "5"]])],
    [{ q: "Cash généré l'année 1 (M€) ?", o: ["Cash = EBITDA − investissements − BFR − impôts, puis cumuler", "EBITDA seulement", "EBITDA − investissements seulement", "Additionner les EBITDA"], ok: 0,
       a: -15, u: "M€", tol: 0.1, e: "20-30-2-3", m: ["20 − 30 − 2 − 3 = −15 M€"] },
     { q: "Cash cumulé fin d'année 2 (M€) ?", a: -7, u: "M€", tol: 0.1, e: "-15+(24-10-2-4)", m: ["Année 2 : 24 − 10 − 2 − 4 = +8", "−15 + 8 = −7"] },
     { q: "Cash cumulé fin d'année 3 (M€) ?", a: 9, u: "M€", tol: 0.1, e: "-7+(28-5-2-5)", m: ["Année 3 : 28 − 5 − 2 − 5 = +16", "−7 + 16 = +9"] }],
    "Il faut financer 15 M€ (point bas fin d'année 1). Le projet redevient positif en cumulé pendant l'année 3. L'EBITDA est positif dès l'an 1 : ce sont les investissements qui créent le besoin.");

  K("X110", 22, "Agroalimentaire", "Le pont ne boucle pas",
    "Un directeur financier présente le pont de résultat opérationnel (EBIT) entre deux années.",
    "« Le résultat passe de 50 à 62. Tu valides cette explication ? »",
    [W("Pont d'EBIT présenté", "M€", [["EBIT N−1", 50, "t"], ["Volume", 12], ["Prix", 5], ["Coûts", -8], ["EBIT N", 62, "t"]], "Tel que présenté par le client.", true)],
    [{ q: "EBIT obtenu en additionnant les barres (M€) ?", o: ["Refaire la somme du pont avant de commenter", "Commenter la plus grande barre", "Prendre 62 comme acquis", "Calculer 62 ÷ 50"], ok: 0,
       a: 59, u: "M€", tol: 0.1, e: "50+12+5-8", m: ["50 + 12 + 5 − 8 = 59"] },
     { q: "Montant non expliqué (M€) ?", a: 3, u: "M€", tol: 0.1, e: "62-59", m: ["62 − 59 = 3 M€"] },
     { q: "Que dire au client ?", o: ["Il manque 3 M€ : demander s'il y a un effet change, périmètre ou un élément exceptionnel", "Le pont est juste", "Les coûts sont faux", "Supprimer la barre prix"], ok: 0, m: ["3 M€ = un quart de la hausse affichée (12) : ce n'est pas un arrondi.", "Souvent : change, acquisition, élément non récurrent."] }],
    "Le pont n'explique que 9 des 12 M€ de hausse. Avant d'analyser les leviers, il faut trouver les 3 M€ manquants, qui peuvent être non récurrents.");

  // ================= 23. Capacité contrainte =================
  K("X111", 23, "Mécanique", "Quels produits faire passer sur la machine ?",
    "Un atelier fabrique deux pièces sur la même machine, disponible 4 000 heures par an. Il ne peut pas tout produire.",
    "« Quel plan de production maximise la marge ? »",
    [T("Pièces", "", ["", "P1", "P2"], [["Prix", "50 €", "80 €"], ["Coût variable", "30 €", "40 €"], ["Temps machine par pièce", "0,5 h", "2 h"], ["Demande annuelle", "3 000", "2 000"]], "Capacité machine : 4 000 h par an.")],
    [{ q: "Marge par heure machine de P1 (€) ?", o: ["Marge par heure de la ressource rare, puis remplir la machine dans cet ordre", "Marge par pièce", "Prix le plus élevé d'abord", "Produire la moitié de chaque"], ok: 0,
       a: 40, u: "€/h", tol: 0.1, e: "(50-30)/0.5", m: ["20 € ÷ 0,5 h = 40 €/h", "P2 : 40 € ÷ 2 h = 20 €/h"], p: "P2 a la meilleure marge par pièce (40 €), mais la plus faible par heure de machine." },
     { q: "Combien de P2 peut-on produire après avoir servi toute la demande de P1 ?", a: 1250, u: "pièces", tol: 1, e: "(4000-3000*0.5)/2", m: ["P1 : 3 000 × 0,5 = 1 500 h", "Il reste 2 500 h ÷ 2 = 1 250 P2"] },
     { q: "Marge totale de ce plan (k€) ?", a: 110, u: "k€", tol: 0.5, e: "(3000*20+1250*40)/1000", m: ["3 000 × 20 = 60 k€", "1 250 × 40 = 50 k€", "Total 110 k€, contre 80 k€ si l'on fait d'abord P2"] }],
    "Quand une ressource est rare, on classe les produits par marge par unité de cette ressource. Ici P1 d'abord : 110 k€ contre 80 k€. Une heure de machine en plus vaut 20 € : c'est le prix maximum d'une sous-traitance.");

  K("X112", 23, "Jardinage", "Une demande saisonnière au-dessus de la capacité",
    "Une usine de matériel de jardin a une capacité fixe par trimestre. La demande culmine au printemps et en été.",
    "« Allons-nous perdre des ventes ? Faut-il investir en capacité ? »",
    [B("Demande par trimestre", "milliers d'unités", ["T1", "T2", "T3", "T4"], [{ n: "Demande", v: [80, 100, 140, 120] }], "Les produits se stockent sans problème.", { cap: 110, capn: "Capacité 110" })],
    [{ q: "Ventes perdues sans stock d'avance (milliers) ?", o: ["Comparer chaque trimestre à la capacité, puis voir si le stock peut lisser", "Comparer la demande annuelle à la capacité annuelle seulement", "Regarder le pic seulement", "Moyenne des trimestres"], ok: 0,
       a: 40, u: "k", tol: 0.1, e: "(140-110)+(120-110)", m: ["T3 : 140 − 110 = 30", "T4 : 120 − 110 = 10", "Total : 40 k"] },
     { q: "Capacité inutilisée avant le T3 (milliers) ?", a: 40, u: "k", tol: 0.1, e: "(110-80)+(110-100)", m: ["T1 : 30 ; T2 : 10", "Total : 40 k"] },
     { q: "Faut-il investir en capacité ?", o: ["Non : produire d'avance au T1 et T2 couvre exactement le pic", "Oui : la demande dépasse la capacité au T3", "Oui, de 30 k par trimestre", "Fermer au T1"], ok: 0, m: ["Demande annuelle 440 = capacité annuelle 440", "Le stock d'avance (40 k) coûte bien moins qu'une extension, mais il ne laisse aucune marge si la demande monte."] }],
    "Pas d'investissement pour l'instant : en produisant 40 k d'avance au premier semestre, on couvre le pic. Mais l'usine est à 100 % sur l'année : toute croissance future demandera de la capacité.");

  K("X113", 23, "Supermarché", "Combien de caisses ouvrir ?",
    "Un supermarché garde 10 caisses ouvertes toute la journée. Une caisse sert 30 clients par heure.",
    "« Peut-on réduire le coût des caisses sans créer d'attente ? »",
    [B("Clients en caisse par heure", "clients/h", ["9 h", "12 h", "15 h", "18 h"], [{ n: "Clients", v: [60, 240, 90, 300] }], "On regarde 4 créneaux d'une heure.")],
    [{ q: "Caisses nécessaires à 18 h ?", o: ["Caisses nécessaires par créneau = clients ÷ 30, puis comparer à 10 partout", "Moyenne des clients ÷ 30", "Clients du pic ÷ 10", "Total des clients ÷ 30"], ok: 0,
       a: 10, u: "caisses", tol: 0, e: "300/30", m: ["300 ÷ 30 = 10"] },
     { q: "Heures-caisse nécessaires sur les 4 créneaux si l'on suit la demande ?", a: 23, u: "h", tol: 0, e: "60/30+240/30+90/30+300/30", m: ["2 + 8 + 3 + 10 = 23"] },
     { q: "Économie par rapport à 10 caisses fixes (%) ?", a: 42.5, u: "%", tol: 0.5, e: "(40-23)/40*100", m: ["10 × 4 = 40 heures-caisse", "40 − 23 = 17", "17 ÷ 40 ≈ 42 %"] }],
    "Adapter les caisses ouvertes à l'affluence économise plus de 40 % des heures-caisse sur ces créneaux, sans attente. Il faut un planning par heure (temps partiel, polyvalence en rayon).");

  K("X114", 23, "Électronique", "Où ajouter une machine ?",
    "Une ligne d'assemblage a trois postes en série. Chaque poste a plusieurs machines identiques.",
    "« On a le budget pour une machine de plus. Où la mettre, et que gagne-t-on ? »",
    [T("Postes de la ligne", "", ["Poste", "Machines", "Cadence par machine (pièces/h)"], [["A : placement", "2", "50"], ["B : soudure", "3", "30"], ["C : test", "1", "120"]])],
    [{ q: "Capacité de la ligne (pièces/h) ?", o: ["Capacité par poste = machines × cadence ; la ligne va au rythme du plus lent", "Somme des capacités", "Cadence la plus basse d'une machine", "Moyenne des postes"], ok: 0,
       a: 90, u: "pièces/h", tol: 0, e: "Math.min(2*50,3*30,1*120)", m: ["A : 100 ; B : 90 ; C : 120", "Goulot : B, 90 pièces/h"] },
     { q: "Capacité de la ligne avec une 4ᵉ machine au poste B ?", a: 100, u: "pièces/h", tol: 0, e: "Math.min(2*50,4*30,1*120)", m: ["B passe à 120", "Le goulot devient A : 100 pièces/h"] },
     { q: "Gain de capacité (%) ?", a: 11.1, u: "%", tol: 0.3, e: "10/90*100", m: ["+10 ÷ 90 ≈ 11 %"], p: "Penser gagner +33 % (30 ÷ 90) : le goulot se déplace vers A." }],
    "La machine va au poste B, mais ne rapporte que +11 % car A devient le nouveau goulot. Pour aller plus loin, il faut aussi renforcer A : toujours regarder le goulot suivant.");

  K("X115", 23, "Location de voitures", "Moins de voitures, plus de CA ?",
    "Un loueur a 500 voitures. Il pense qu'il en a trop.",
    "« Peut-on réduire la flotte sans perdre de CA ? »",
    [T("Flotte", "", ["Indicateur", "Valeur"], [["Voitures", "500"], ["Taux d'utilisation (jours loués ÷ jours disponibles)", "70 %"], ["Prix moyen par jour de location", "50 €"]], "L'agence est ouverte 365 jours par an.")],
    [{ q: "Jours loués par an (milliers) ?", o: ["Voitures × jours × utilisation, puis × prix", "Voitures × 365", "Voitures × prix", "Voitures × 70 %"], ok: 0,
       a: 127.75, u: "k jours", tol: 0.3, e: "500*365*0.7/1000", m: ["500 × 365 = 182 500 jours disponibles", "× 70 % ≈ 127 750 jours"] },
     { q: "CA annuel (M€) ?", a: 6.39, u: "M€", tol: 0.03, e: "500*365*0.7*50/1e6", m: ["127 750 × 50 € ≈ 6,4 M€"] },
     { q: "Jours loués avec 450 voitures à 80 % d'utilisation (milliers) ?", a: 131.4, u: "k jours", tol: 0.3, e: "450*365*0.8/1000", m: ["450 × 365 = 164 250", "× 80 % = 131 400 jours", "Plus qu'aujourd'hui, avec 50 voitures de moins"] }],
    "Oui, si l'on monte l'utilisation à 80 % (meilleure répartition entre agences, prix dynamiques) : 450 voitures louent plus de jours que 500 aujourd'hui. Le risque est de manquer de voitures les jours de pointe.");

  // ================= 24. Cohortes et entonnoir =================
  K("X116", 24, "Application mobile", "Les nouvelles cohortes sont-elles meilleures ?",
    "Une application d'abonnement a changé son parcours d'inscription au printemps. Elle suit chaque cohorte d'abonnés.",
    "« Le nouveau parcours a-t-il amélioré la rétention ? »",
    [T("Abonnés encore actifs (% de la cohorte)", "%", ["Cohorte", "Mois 1", "Mois 3", "Mois 6"], [["Janvier", "60", "45", "35"], ["Avril", "65", "50", "–"], ["Juillet", "75", "–", "–"]], "Le nouveau parcours est en place depuis juillet. « – » : pas encore observé.")],
    [{ q: "Gain de rétention à 1 mois entre janvier et juillet (points) ?", o: ["Comparer les cohortes au même âge", "Comparer la dernière valeur de chaque ligne", "Faire la moyenne de chaque colonne", "Comparer juillet mois 1 à janvier mois 6"], ok: 0,
       a: 15, u: "points", tol: 0.1, e: "75-60", m: ["75 − 60 = 15 points"], p: "Comparer 75 (juillet, mois 1) à 35 (janvier, mois 6) : les âges sont différents." },
     { q: "Si juillet perd ensuite comme janvier, rétention à 6 mois (%) ?", h: "Janvier garde 35 ÷ 60 de ses abonnés du mois 1 au mois 6.", a: 43.8, u: "%", tol: 0.8, e: "75*35/60", m: ["35 ÷ 60 ≈ 0,58", "75 × 0,58 ≈ 44 %"] }],
    "Le nouveau parcours gagne 15 points au premier mois. Si la suite se comporte comme avant, cela donne environ 44 % à 6 mois contre 35 %. À confirmer : l'effet peut aussi venir de la saison.");

  K("X117", 24, "Abonnement presse", "Croître avec la même acquisition",
    "Un journal en ligne recrute le même nombre d'abonnés chaque année.",
    "« Notre base a crû de 10 %. Ce rythme va-t-il durer ? »",
    [W("Base d'abonnés sur l'année", "milliers", [["Début d'année", 100, "t"], ["Nouveaux abonnés", 30], ["Départs", -20], ["Fin d'année", 110, "t"]])],
    [{ q: "Taux de départ annuel, sur la base de début (%) ?", o: ["Départs ÷ base de début, puis projeter l'an prochain", "Départs ÷ nouveaux", "Nouveaux ÷ base", "Croissance de la base"], ok: 0,
       a: 20, u: "%", tol: 0.1, e: "20/100*100", m: ["20 ÷ 100 = 20 %"] },
     { q: "Base fin de l'an prochain, avec 30 k nouveaux et 20 % de départs (milliers) ?", a: 118, u: "k", tol: 0.2, e: "110+30-0.2*110", m: ["Départs : 20 % × 110 = 22", "110 + 30 − 22 = 118 k"] },
     { q: "Croissance de l'an prochain (%) ?", a: 7.3, u: "%", tol: 0.2, e: "8/110*100", m: ["8 ÷ 110 ≈ 7 %"] }],
    "Non : à acquisition constante, la croissance ralentit (10 %, puis 7 %) car les départs grossissent avec la base. La base plafonnera à 150 k (30 ÷ 20 %). Il faut réduire le churn.");

  K("X118", 24, "E-commerce", "Quel étage de l'entonnoir améliorer ?",
    "Un site de vente en ligne reçoit 1 million de visites par mois. Panier moyen : 60 €.",
    "« On a deux projets : refaire la page produit ou simplifier le paiement. Lequel ? »",
    [B("Entonnoir de conversion", "% de l'étape précédente", ["Visite → page produit", "Page produit → panier", "Panier → achat"], [{ n: "Passage", v: [40, 10, 50] }], "Projet 1 : passage page produit → panier de 10 % à 15 %. Projet 2 : panier → achat de 50 % à 60 %.", { hz: true })],
    [{ q: "Commandes par mois (milliers) ?", o: ["Multiplier les taux de passage, puis tester chaque projet", "Additionner les taux", "Prendre le taux le plus bas", "Visites × 50 %"], ok: 0,
       a: 20, u: "k", tol: 0.1, e: "1000*0.4*0.1*0.5", m: ["1 000 k × 40 % = 400 k", "× 10 % = 40 k paniers", "× 50 % = 20 k commandes"] },
     { q: "Commandes avec le projet 1 (milliers) ?", a: 30, u: "k", tol: 0.1, e: "1000*0.4*0.15*0.5", m: ["10 → 15 % : × 1,5", "20 × 1,5 = 30 k"] },
     { q: "CA mensuel supplémentaire du projet 2 (k€) ?", a: 240, u: "k€", tol: 2, e: "(1000*0.4*0.1*0.6-20)*60", m: ["50 → 60 % : × 1,2 → 24 k commandes", "+4 k × 60 € = 240 k€", "Projet 1 : +10 k × 60 = 600 k€"] }],
    "Le projet 1 rapporte 2,5 fois plus (+50 % de commandes contre +20 %). Comparer les gains relatifs de chaque étage, pas les taux affichés : 10 % semble bas mais c'est là que le levier est le plus fort.");

  K("X119", 24, "Abonnement de box", "Quel canal d'acquisition garder ?",
    "Une box par abonnement recrute par deux canaux. Chaque mois actif rapporte 5 € de marge.",
    "« Le réseau social coûte moins cher par client. On y met tout le budget ? »",
    [T("Canaux d'acquisition", "", ["Canal", "Coût d'acquisition par client", "Mois actifs la 1ʳᵉ année"], [["Moteur de recherche", "40 €", "8"], ["Réseau social", "25 €", "4"]])],
    [{ q: "Marge de la 1ʳᵉ année d'un client recruté par moteur de recherche (€) ?", o: ["Marge sur un an ÷ coût d'acquisition, canal par canal", "Comparer les coûts d'acquisition", "Comparer les mois actifs", "Coût × mois"], ok: 0,
       a: 40, u: "€", tol: 0.1, e: "8*5", m: ["8 × 5 = 40 €"] },
     { q: "Marge ÷ coût d'acquisition pour le réseau social ?", a: 0.8, u: "×", tol: 0.02, e: "4*5/25", m: ["4 × 5 = 20 €", "20 ÷ 25 = 0,8"] }],
    "Non : un client du réseau social coûte moins cher mais part deux fois plus vite. Il ne se rembourse pas en un an (0,8) alors que le moteur de recherche se rembourse (1,0). Il faut juger un canal sur la valeur du client, pas sur son coût.");

  K("X120", 24, "Chauffage", "Le marché du remplacement des chaudières",
    "Un fabricant de chaudières veut estimer le marché du remplacement. Une chaudière posée coûte 4 000 € en moyenne.",
    "« Combien de chaudières seront remplacées cette année ? »",
    [T("Parc installé par âge", "", ["Âge de la chaudière", "Parc (M)", "Taux de remplacement annuel"], [["0 à 5 ans", "3", "1 %"], ["6 à 10 ans", "4", "4 %"], ["11 à 15 ans", "3", "10 %"], ["Plus de 15 ans", "2", "25 %"]])],
    [{ q: "Remplacements dans les chaudières de plus de 15 ans (milliers) ?", o: ["Parc × taux pour chaque tranche d'âge, puis additionner", "Parc total × taux moyen", "Parc total ÷ durée de vie", "Prendre la plus grosse tranche"], ok: 0,
       a: 500, u: "k", tol: 2, e: "2000*0.25", m: ["2 M × 25 % = 500 k"] },
     { q: "Remplacements au total (milliers) ?", a: 990, u: "k", tol: 3, e: "3000*0.01+4000*0.04+3000*0.1+2000*0.25", m: ["30 + 160 + 300 + 500 = 990 k"], p: "Prendre le taux moyen simple (10 %) × 12 M = 1,2 M : on surpondère les jeunes chaudières." },
     { q: "Marché du remplacement (Md€) ?", a: 3.96, u: "Md€", tol: 0.04, e: "990*4000/1e6", m: ["990 k × 4 000 € ≈ 4 Md€"] }],
    "Environ 1 M de chaudières par an (4 Md€), dont la moitié dans le parc de plus de 15 ans, qui ne fait que 17 % du parc. C'est là qu'il faut cibler les installateurs et les messages.");

  // ================= 25. Réponse concurrentielle =================
  K("X121", 25, "Biens de consommation", "Suivre la baisse de prix du concurrent ?",
    "Le principal concurrent baisse son prix de 10 %. Le client vend 10 000 unités à 100 €, pour un coût variable de 60 €.",
    "« Faut-il s'aligner ? »",
    [T("Deux options", "", ["Option", "Prix", "Volume"], [["Ne pas réagir", "100 €", "−30 %"], ["S'aligner", "90 €", "inchangé"]], "Coût variable : 60 € ; volume actuel : 10 000.")],
    [{ q: "Marge si l'on ne réagit pas (k€) ?", o: ["Marge totale de chaque option = (prix − coût) × volume", "Comparer les prix", "Comparer les volumes", "Comparer les CA"], ok: 0,
       a: 280, u: "k€", tol: 1, e: "7000*(100-60)/1000", m: ["7 000 × 40 € = 280 k€"] },
     { q: "Marge si l'on s'aligne (k€) ?", a: 300, u: "k€", tol: 1, e: "10000*(90-60)/1000", m: ["10 000 × 30 € = 300 k€"] },
     { q: "Perte de volume au-delà de laquelle il vaut mieux s'aligner (%) ?", a: 25, u: "%", tol: 0.3, e: "(1-300/400)*100", m: ["Sans réaction : 40 € × V ≥ 300 k€ ⇒ V ≥ 7 500", "Perte maximum : 25 %"] }],
    "S'aligner rapporte un peu plus (300 contre 280 k€), car on perdrait 30 % de volume, au-delà du seuil de 25 %. Mais attention : s'aligner peut déclencher une guerre des prix. Une réponse ciblée (clients à risque) peut être meilleure.");

  K("X122", 25, "Cosmétique", "Une marque moins chère va-t-elle cannibaliser ?",
    "Un client vend un soin à 100 € (marge 40 €). Il veut lancer une version simplifiée à 60 € (marge 20 €).",
    "« Le lancement crée-t-il de la valeur ? »",
    [T("Prévision la 1ʳᵉ année", "", ["Indicateur", "Valeur"], [["Ventes du nouveau produit", "10 000"], ["Part venant d'anciens clients du produit à 100 €", "40 %"], ["Marge du produit à 100 €", "40 €"], ["Marge du nouveau produit", "20 €"]])],
    [{ q: "Marge apportée par le nouveau produit (k€) ?", o: ["Marge nouvelle − marge perdue sur les clients qui basculent", "Marge nouvelle seulement", "CA du nouveau produit", "Comparer les prix"], ok: 0,
       a: 200, u: "k€", tol: 1, e: "10000*20/1000", m: ["10 000 × 20 € = 200 k€"] },
     { q: "Marge perdue sur l'ancien produit (k€) ?", a: 160, u: "k€", tol: 1, e: "10000*0.4*40/1000", m: ["4 000 clients basculent × 40 € = 160 k€"] },
     { q: "Taux de cannibalisation à partir duquel le lancement détruit de la valeur (%) ?", a: 50, u: "%", tol: 0.3, e: "20/40*100", m: ["Chaque vente gagne 20 € et, si elle cannibalise, en coûte 40", "20 = 40 × t ⇒ t = 50 %"] }],
    "Gain net de 40 k€ seulement, et il s'annule si plus d'un client sur deux vient de l'ancien produit. Le lancement n'a de sens que si la version simplifiée vise vraiment de nouveaux clients (autre canal, autre segment).");

  K("X123", 25, "Transport", "Le dilemme de la guerre des prix",
    "Deux autocaristes se partagent une ligne. Chacun peut garder son prix ou le baisser. Le tableau donne le profit annuel de chacun.",
    "« Que va-t-il se passer, et que conseilles-tu ? »",
    [T("Profit annuel (M€) : client / concurrent", "", ["", "Concurrent garde son prix", "Concurrent baisse"], [["Client garde son prix", "50 / 50", "20 / 60"], ["Client baisse", "60 / 20", "30 / 30"]])],
    [{ q: "Si le concurrent baisse, quel profit fait le client en baissant aussi (M€) ?", o: ["Pour chaque choix du concurrent, trouver la meilleure réponse du client", "Regarder la case la plus haute", "Faire la moyenne des cases", "Regarder seulement « garder / garder »"], ok: 0,
       a: 30, u: "M€", tol: 0, e: "30", m: ["Concurrent baisse : client garde → 20, client baisse → 30. Baisser est mieux.", "Concurrent garde : client garde → 50, client baisse → 60. Baisser est encore mieux."] },
     { q: "Perte de profit si les deux baissent, par rapport au statu quo (%) ?", a: 40, u: "%", tol: 0.3, e: "(50-30)/50*100", m: ["50 → 30 : −20 ÷ 50 = −40 %"] },
     { q: "Que conseiller ?", o: ["Éviter la baisse : se différencier (service, horaires) et signaler qu'on suivra toute baisse", "Baisser le premier", "Ne rien faire et attendre", "Doubler la capacité"], ok: 0,
       m: ["Chacun a intérêt à baisser, mais si les deux le font, chacun perd 40 % : c'est un dilemme du prisonnier.", "On sort du piège en changeant le jeu (différenciation) plutôt qu'en jouant le prix."] }],
    "Chacun est tenté de baisser, mais les deux finissent à 30 au lieu de 50. Il faut éviter de lancer la guerre, se différencier et rendre crédible une riposte.");

  K("X124", 25, "Électroménager", "Riposter ou tenir le prix ?",
    "Un concurrent baisse son prix de 10 %. Le client vend 1 000 machines à 100 € (coût variable 70 €). Ses études donnent deux effets.",
    "« Faut-il baisser notre prix de 5 % pour limiter la casse ? »",
    [T("Effets estimés sur le volume du client", "", ["Effet", "Valeur"], [["Baisse de 10 % du prix du concurrent", "−15 % de volume"], ["Notre élasticité prix", "−2 (−1 % de prix → +2 % de volume)"]])],
    [{ q: "Marge si l'on ne réagit pas (k€) ?", o: ["Marge de chaque option en combinant les deux effets sur le volume", "Comparer les prix", "Appliquer seulement notre élasticité", "Appliquer seulement l'effet concurrent"], ok: 0,
       a: 25.5, u: "k€", tol: 0.1, e: "1000*0.85*30/1000", m: ["850 machines × 30 € = 25,5 k€"] },
     { q: "Marge si l'on baisse de 5 % (k€) ?", a: 23.75, u: "k€", tol: 0.1, e: "1000*(1-0.15+0.1)*25/1000", m: ["Volume : −15 % + 2 × 5 % = −5 % → 950", "Marge unitaire : 95 − 70 = 25 €", "950 × 25 = 23,75 k€"] }],
    "Tenir le prix : 25,5 k€ contre 23,75 k€. La baisse récupère du volume mais coûte 5 € sur chaque machine. Avec une marge unitaire faible (30 %), riposter par le prix est rarement rentable.");

  K("X125", 25, "Industrie chimique", "Le client clé veut une remise",
    "Le premier client d'un chimiste (10 M€ de CA sur 50) demande 8 % de remise, sinon il part chez un concurrent. La marge sur coûts variables est de 25 %.",
    "« Faut-il accepter la remise ? »",
    [T("Client clé", "", ["Indicateur", "Valeur"], [["CA du client", "10 M€"], ["Marge sur coûts variables", "25 %"], ["Remise demandée", "8 %"]])],
    [{ q: "Marge perdue si le client part (M€) ?", o: ["Comparer le coût de la remise à la marge perdue, pondérée par le risque de départ", "Comparer 8 % et 25 %", "Refuser par principe", "Comparer au CA total"], ok: 0,
       a: 2.5, u: "M€", tol: 0.02, e: "10*0.25", m: ["10 × 25 % = 2,5 M€"] },
     { q: "Coût de la remise (M€) ?", a: 0.8, u: "M€", tol: 0.02, e: "10*0.08", m: ["8 % × 10 = 0,8 M€ (marge du client : 2,5 → 1,7)"] },
     { q: "Probabilité de départ au-dessus de laquelle il faut accepter (%) ?", a: 32, u: "%", tol: 0.5, e: "0.8/2.5*100", m: ["p × 2,5 > 0,8", "p > 0,8 ÷ 2,5 = 32 %"] }],
    "Accepter si l'on pense que le client part avec plus d'une chance sur trois. Mais négocier une contrepartie (volume, durée d'engagement), sinon les autres clients demanderont la même chose.");
})(EXDATA);
if (typeof module !== "undefined") module.exports = EXDATA;
