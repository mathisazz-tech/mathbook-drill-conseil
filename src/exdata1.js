/* MathDrill — mini-cases sur exhibits (1/4) : familles 1 à 5.
   Exhibits originaux, inspirés des types d'exhibits des REX et casebooks (aucun exhibit recopié). */
var EXDATA = EXDATA || { cases: [], fam: {} };
(function (X) {
  "use strict";
  function T(t, u, h, r, n) { return { k: "t", t: t, u: u, h: h, r: r, n: n }; }
  function B(t, u, x, s, n, o) { return { k: "b", t: t, u: u, x: x, s: s, n: n, stack: !!(o && o.stack), dec: o && o.dec }; }
  function L(t, u, x, s, n) { return { k: "l", t: t, u: u, x: x, s: s, n: n }; }
  function K(id, f, sec, t, c, ask, x, st, so) { X.cases.push({ id: id, f: f, sec: sec, t: t, c: c, ask: ask, x: x, st: st, so: so }); }
  Object.assign(X.fam, {
    1: "P&L : où la marge se perd", 2: "Prix, volume, mix", 3: "Contribution à la croissance", 4: "Parts de marché", 5: "Économie client (CAC, LTV)"
  });

  // ================= 1. P&L : où la marge se perd =================
  K("X001", 1, "Distribution d'articles de sport", "L'EBITDA a disparu",
    "Ton client est une chaîne de 80 magasins d'articles de sport. Le CA a progressé de 10 % en deux ans, mais l'EBITDA est tombé à zéro.",
    "« Voici le P&L simplifié. Dis-moi ce qui s'est passé. »",
    [T("P&L simplifié", "M€", ["", "2023", "2025"], [["Chiffre d'affaires", 400, 440], ["Coût des ventes", 240, 286], ["Personnel", 60, 66], ["Loyers", 40, 44], ["Marketing", 20, 22], ["Autres frais", 20, 22], ["EBITDA", 20, 0]])],
    [{ q: "Quel est le taux de marge brute en 2025 ?", o: ["Passer chaque poste en % du CA, sur les deux années", "Calculer la hausse de chaque poste en M€", "Faire la moyenne des postes de coûts", "Calculer l'EBITDA par magasin"], ok: 0,
       h: "Marge brute = (CA − coût des ventes) ÷ CA.", a: 35, u: "%", tol: 0.5, e: "(440-286)/440*100",
       m: ["2023 : (400 − 240) ÷ 400 = 160 ÷ 400 = 40 %", "2025 : (440 − 286) ÷ 440 = 154 ÷ 440 = 35 %", "Astuce : 154 ÷ 440 = 14 ÷ 40 = 0,35"],
       p: "Comparer les postes en M€ : tout augmente avec le CA, on ne voit rien. En % du CA, seul le coût des ventes bouge." },
     { q: "Les autres frais pèsent combien du CA en 2025, et en 2023 ?", h: "Additionne personnel, loyers, marketing et autres, puis divise par le CA.", a: 35, u: "%", tol: 0.5, e: "(66+44+22+22)/440*100",
       m: ["2025 : 66 + 44 + 22 + 22 = 154 ; 154 ÷ 440 = 35 %", "2023 : 60 + 40 + 20 + 20 = 140 ; 140 ÷ 400 = 35 %", "Les frais suivent exactement le CA : ce n'est pas eux le problème."],
       p: "Conclure trop vite que « les coûts ont explosé » : +14 M€ de frais, mais pour +40 M€ de CA." },
     { q: "Quel EBITDA aurait-on en 2025 si la marge brute était restée à 40 % ?", h: "Marge brute à 40 % du CA 2025, moins les frais 2025.", a: 22, u: "M€", tol: 0.5, e: "440*0.40-(66+44+22+22)",
       m: ["40 % × 440 = 176", "176 − 154 = 22 M€", "Écart : 5 points de marge × 440 M€ = 22 M€ perdus"],
       p: "Oublier que les 5 points se multiplient par le CA de 2025, pas de 2023." }],
    "Tout le problème vient de la marge brute (−5 points, soit 22 M€). Les frais sont stables à 35 % du CA. Il faut creuser trois pistes : les promotions (prix), le mix produit, les coûts d'achat.");

  K("X002", 1, "Restauration rapide", "Centre-ville ou périphérie",
    "Une chaîne de restaurants veut ouvrir 10 nouveaux points de vente. Elle hésite entre deux formats. Elle a les comptes types d'un restaurant de chaque format.",
    "« Le centre-ville fait plus de chiffre. On part là-dessus ? »",
    [T("Compte type d'un restaurant", "k€ et % du CA", ["", "Centre-ville", "Périphérie"], [["CA annuel (k€)", "1 200", "900"], ["Matières", "30 %", "32 %"], ["Personnel", "35 %", "30 %"], ["Loyer", "15 %", "8 %"], ["Autres", "10 %", "10 %"], ["Investissement d'ouverture (k€)", "900", "1 200"]])],
    [{ q: "Quel EBITDA dégage un restaurant de périphérie (k€ par an) ?", o: ["Calculer la marge EBITDA en %, puis la multiplier par le CA de chaque format", "Comparer seulement les CA", "Comparer seulement les loyers", "Comparer les investissements"], ok: 0,
       h: "Marge = 100 % − somme des coûts en % ; EBITDA = marge × CA.", a: 180, u: "k€", tol: 2, e: "900*(1-0.32-0.30-0.08-0.10)",
       m: ["Coûts : 32 + 30 + 8 + 10 = 80 %, donc marge 20 %", "20 % × 900 = 180 k€", "Centre-ville : 30 + 35 + 15 + 10 = 90 %, marge 10 %, soit 120 k€"],
       p: "S'arrêter au CA : le centre-ville vend 33 % de plus mais gagne 33 % de moins." },
     { q: "Combien d'EBITDA par an gagne-t-on en ouvrant les 10 restaurants en périphérie plutôt qu'en centre-ville (k€) ?", h: "Écart d'EBITDA par restaurant × 10.", a: 600, u: "k€", tol: 5, e: "10*(180-120)",
       m: ["180 − 120 = 60 k€ par restaurant", "× 10 = 600 k€ par an"] },
     { q: "En combien d'années un restaurant de périphérie rembourse-t-il son investissement ?", h: "Payback = investissement ÷ EBITDA annuel.", a: 6.7, u: "ans", tol: 0.1, e: "1200/180",
       m: ["1 200 ÷ 180 = 120 ÷ 18 = 20 ÷ 3 ≈ 6,7 ans", "Centre-ville : 900 ÷ 120 = 7,5 ans"],
       p: "Oublier l'investissement : la périphérie coûte plus cher à ouvrir, il faut vérifier qu'elle reste meilleure." }],
    "La périphérie gagne sur les deux critères : 180 k€ d'EBITDA contre 120, et un payback de 6,7 ans contre 7,5. Le loyer fait toute la différence. Recommandation : périphérie, à condition de vérifier que les 900 k€ de CA sont tenables partout.");

  K("X003", 1, "Hôtellerie", "Le prix moyen monte, l'hôtel remplit moins",
    "Un hôtel de 500 chambres a augmenté ses prix. Son taux d'occupation a baissé. Chaque nuit occupée coûte 30 € (ménage, linge, énergie).",
    "« Le directeur se félicite de la hausse du prix moyen. A-t-il raison ? »",
    [T("Indicateurs de l'hôtel", "", ["", "2024", "2025"], [["Chambres", "500", "500"], ["Taux d'occupation", "80 %", "70 %"], ["Prix moyen par nuit vendue (ADR)", "150 €", "180 €"], ["Coût variable par nuit occupée", "30 €", "30 €"]])],
    [{ q: "Quel est le revenu par chambre disponible (RevPAR) en 2025 ?", o: ["Taux d'occupation × prix moyen", "Prix moyen seul", "Prix moyen ÷ taux d'occupation", "Nombre de chambres × prix moyen"], ok: 0,
       h: "RevPAR = occupation × ADR : c'est ce que rapporte une chambre, vendue ou non.", a: 126, u: "€", tol: 1, e: "0.70*180",
       m: ["2024 : 0,8 × 150 = 120 €", "2025 : 0,7 × 180 = 126 €", "+5 %"],
       p: "Juger sur le prix moyen seul : il ne dit rien des chambres vides." },
     { q: "Quelle marge après coûts variables fait une chambre disponible, par nuit, en 2025 ?", h: "Occupation × (prix − coût variable).", a: 105, u: "€", tol: 1, e: "0.70*(180-30)",
       m: ["2025 : 0,7 × (180 − 30) = 0,7 × 150 = 105 €", "2024 : 0,8 × (150 − 30) = 0,8 × 120 = 96 €", "+9 %, plus que le RevPAR (+5 %)"],
       p: "Oublier que moins de nuits occupées, c'est aussi moins de coûts variables." },
     { q: "Combien la marge annuelle a-t-elle progressé pour tout l'hôtel (k€) ?", h: "Écart par chambre et par nuit × 500 chambres × 365 nuits.", a: 1643, u: "k€", tol: "r2", e: "(105-96)*500*365/1000",
       m: ["105 − 96 = 9 € par chambre et par nuit", "9 × 500 = 4 500 € par nuit", "× 365 ≈ 1 640 k€ (4 500 × 365 = 1 642 500)"] }],
    "Oui, pour l'instant : le RevPAR monte de 5 % et la marge par chambre de 9 %, soit environ 1,6 M€ de plus par an. À vérifier : la baisse d'occupation vient-elle de clients perdus durablement (fidèles, entreprises) qui feront baisser les prix plus tard ?");

  K("X004", 1, "Télécoms", "Plus d'abonnés, moins de chiffre",
    "Un opérateur mobile gagne des abonnés chaque année, mais son chiffre d'affaires baisse.",
    "« Le marketing est content : +1 million d'abonnés. Pourtant le CFO s'inquiète. Pourquoi ? »",
    [B("Abonnés et revenu mensuel moyen par abonné (ARPU)", "", ["2022", "2023", "2024"], [{ n: "Abonnés (M)", v: [10, 10.5, 11] }, { n: "ARPU mensuel (€)", v: [30, 28, 26] }], "Le CA de l'opérateur vient uniquement des abonnements.")],
    [{ q: "Quel est le CA annuel 2024 (Md€) ?", o: ["Abonnés × ARPU × 12", "Abonnés × ARPU", "Abonnés + ARPU", "ARPU × 12"], ok: 0,
       h: "L'ARPU est mensuel : il faut le multiplier par 12.", a: 3.43, u: "Md€", tol: 0.05, e: "11*26*12/1000",
       m: ["11 M × 26 € = 286 M€ par mois", "× 12 = 3 432 M€ ≈ 3,43 Md€", "Astuce : 286 × 12 = 286 × 10 + 286 × 2 = 2 860 + 572"],
       p: "Oublier le × 12 : un ARPU est presque toujours mensuel." },
     { q: "Et le CA 2022 (Md€) ?", a: 3.6, u: "Md€", tol: 0.05, e: "10*30*12/1000", m: ["10 × 30 × 12 = 3 600 M€ = 3,6 Md€", "Baisse de 168 M€ soit −4,7 %"] },
     { q: "Combien d'abonnés faudrait-il en 2024 pour garder le CA de 2022, avec un ARPU à 26 € (M) ?", h: "CA cible ÷ (ARPU × 12).", a: 11.5, u: "M", tol: 0.15, e: "3600/(26*12)",
       m: ["26 × 12 = 312 € par abonné et par an", "3 600 ÷ 312 ≈ 11,5 M", "Astuce : 312 × 11 = 3 432 ; il reste 168, soit 168 ÷ 312 ≈ 0,5"] }],
    "L'ARPU baisse de 13 % pendant que les abonnés montent de 10 % : la croissance est achetée par des baisses de prix. Il faudrait 500 000 abonnés de plus pour compenser. Piste : comprendre si l'ARPU baisse par guerre des prix ou par mix (offres d'entrée de gamme).");

  K("X005", 1, "Fabrication de vélos", "Arrêter la gamme qui perd de l'argent ?",
    "Un fabricant de vélos a trois gammes. Les frais fixes de l'usine sont répartis entre les gammes au prorata des m² d'atelier.",
    "« La gamme Entrée perd de l'argent. Le DG veut l'arrêter. Qu'en penses-tu ? »",
    [T("Résultat par gamme", "", ["", "Entrée", "Milieu", "Haut"], [["Unités vendues (k)", "50", "30", "20"], ["Prix de vente (€)", "400", "800", "1 500"], ["Coût variable unitaire (€)", "320", "560", "900"], ["Frais fixes alloués (M€)", "5", "6", "8"]], "Frais fixes = loyer de l'usine, encadrement, maintenance : ils ne disparaissent pas si une gamme s'arrête.")],
    [{ q: "Quelle marge sur coûts variables dégage la gamme Entrée (M€) ?", o: ["(Prix − coût variable) × unités, avant frais fixes", "CA de la gamme − frais fixes alloués", "Prix × unités", "Marge unitaire seule"], ok: 0,
       h: "Ce qui disparaît si on arrête la gamme : son CA et ses coûts variables.", a: 4, u: "M€", tol: 0.05, e: "50*(400-320)/1000",
       m: ["400 − 320 = 80 € par vélo", "80 × 50 000 = 4 M€", "Après les 5 M€ de fixes alloués : −1 M€, d'où la « perte »"],
       p: "Prendre le résultat après fixes alloués comme la vraie perte de la gamme." },
     { q: "Si on arrête la gamme Entrée et que ses frais fixes restent, comment évolue le résultat total (M€) ?", h: "On perd la marge sur coûts variables, on garde les fixes.", a: -4, u: "M€", tol: 0.05, e: "-4",
       m: ["On perd les 4 M€ de marge", "Les 5 M€ de fixes sont réalloués aux deux autres gammes", "Résultat total : −4 M€"],
       p: "Croire qu'on gagne 1 M€ en supprimant une gamme « déficitaire »." }],
    "Il ne faut pas arrêter la gamme : elle couvre 4 M€ de frais fixes. L'arrêter ne serait utile que si plus de 4 M€ de fixes disparaissaient vraiment, ou si l'atelier libéré servait à produire plus de vélos Milieu ou Haut.");

  // ================= 2. Prix, volume, mix =================
  K("X006", 2, "Spiritueux", "Décomposer la croissance du CA",
    "Une marque de spiritueux vend moins de bouteilles mais plus cher.",
    "« Le CA progresse. Est-ce grâce au prix ou au volume ? Chiffre-moi les deux effets. »",
    [T("Ventes", "", ["", "2024", "2025"], [["Bouteilles vendues (M)", "20", "19"], ["Prix moyen par bouteille (€)", "25", "27"]])],
    [{ q: "Quelle est la croissance du CA (%) ?", o: ["CA = volume × prix pour chaque année, puis la variation", "Additionner la variation du prix et celle du volume", "Variation du prix seule", "Moyenne des deux variations"], ok: 0,
       h: "CA 2024 = 20 × 25 ; CA 2025 = 19 × 27.", a: 2.6, u: "%", tol: 0.2, e: "(19*27-20*25)/(20*25)*100",
       m: ["2024 : 20 × 25 = 500 M€", "2025 : 19 × 27 = 513 M€ (20 × 27 − 27)", "+13 M€ soit 13 ÷ 500 = 2,6 %"],
       p: "Additionner +8 % (prix) et −5 % (volume) = +3 % : il manque le terme croisé." },
     { q: "Quel est l'effet prix (M€), calculé sur les volumes 2025 ?", h: "Hausse de prix × volumes 2025.", a: 38, u: "M€", tol: 0.5, e: "19*(27-25)", m: ["+2 € × 19 M = 38 M€"] },
     { q: "Et l'effet volume (M€), au prix 2024 ?", h: "Variation de volume × prix 2024.", a: -25, u: "M€", tol: 0.5, e: "(19-20)*25",
       m: ["−1 M bouteilles × 25 € = −25 M€", "Contrôle : 38 − 25 = 13 M€, la variation totale"], p: "Calculer les deux effets sur la même base : on compte deux fois ou on oublie le terme croisé." }],
    "La croissance est uniquement due au prix (+38 M€) ; le volume recule (−25 M€). La marque monte en gamme. À surveiller : jusqu'où les consommateurs suivent la hausse de prix.");

  K("X007", 2, "Cafés", "Ticket et fréquentation",
    "Une chaîne de cafés a monté ses prix il y a deux ans.",
    "« Le CA par café a-t-il progressé, et grâce à quoi ? »",
    [B("Un café moyen, par jour", "", ["2023", "2025"], [{ n: "Clients par jour", v: [400, 360] }, { n: "Ticket moyen (€)", v: [6, 7] }])],
    [{ q: "Quelle est la variation du CA par jour (%) ?", o: ["Clients × ticket pour chaque année, puis comparer", "Variation du ticket moins variation des clients", "Variation du ticket seule", "Variation des clients seule"], ok: 0,
       h: "CA = clients × ticket.", a: 5, u: "%", tol: 0.3, e: "(360*7-400*6)/(400*6)*100",
       m: ["2023 : 400 × 6 = 2 400 €", "2025 : 360 × 7 = 2 520 €", "+120 €, soit 120 ÷ 2 400 = 5 %"] },
     { q: "De combien le ticket moyen a-t-il augmenté (%) ?", a: 16.7, u: "%", tol: 0.5, e: "(7-6)/6*100", m: ["1 ÷ 6 ≈ 16,7 %", "Les clients baissent de 10 %"] },
     { q: "Si la fréquentation était restée à 400 clients, quel CA par jour aurait-on (€) ?", a: 2800, u: "€", tol: 10, e: "400*7",
       m: ["400 × 7 = 2 800 €", "La hausse de prix a coûté 280 € par jour de clients perdus"], p: "Ne pas chiffrer le manque à gagner : c'est lui qui dit si la hausse de prix était trop forte." }],
    "Le CA progresse de 5 %, mais la hausse de 17 % du prix a fait fuir 10 % des clients. Prochaine étape : savoir où sont partis ces clients (concurrents, consommation à la maison) et tester un prix intermédiaire.");

  K("X008", 2, "Distribution automobile", "Le prix moyen baisse : brade-t-on ?",
    "Un groupe de concessions vend des voitures neuves et d'occasion.",
    "« Le prix moyen par voiture vendue a baissé. Le DG pense que les vendeurs bradent. »",
    [T("Ventes", "", ["", "2024", "2025"], [["Neuf : unités", "1 000", "800"], ["Neuf : prix moyen (k€)", "30", "31"], ["Occasion : unités", "1 000", "1 400"], ["Occasion : prix moyen (k€)", "15", "15"]])],
    [{ q: "Quel est le prix moyen 2025, tous véhicules (k€) ?", o: ["CA total ÷ unités totales", "Moyenne simple des deux prix", "Prix du neuf seul", "Prix de l'occasion seul"], ok: 0,
       h: "CA 2025 = 800 × 31 + 1 400 × 15.", a: 20.8, u: "k€", tol: 0.1, e: "(800*31+1400*15)/(800+1400)",
       m: ["800 × 31 = 24,8 M€ ; 1 400 × 15 = 21 M€", "45,8 M€ ÷ 2 200 voitures ≈ 20,8 k€", "2024 : 45 M€ ÷ 2 000 = 22,5 k€"] },
     { q: "Quel serait le prix moyen 2025 avec le mix de 2024 (50 % neuf, 50 % occasion) (k€) ?", h: "Moyenne des prix 2025 pondérée 50/50.", a: 23, u: "k€", tol: 0.1, e: "(31+15)/2",
       m: ["(31 + 15) ÷ 2 = 23 k€", "Plus haut que 22,5 : à mix constant, les prix montent"], p: "Conclure à une baisse de prix quand c'est le mix qui change." },
     { q: "Quel est le CA total 2025 (M€) ?", a: 45.8, u: "M€", tol: 0.2, e: "800*31/1000+1400*15/1000", m: ["24,8 + 21 = 45,8 M€, contre 45 M€ en 2024"] }],
    "Personne ne brade : les prix montent dans les deux segments. Le prix moyen baisse parce que l'occasion pèse plus lourd (64 % des ventes contre 50 %). La vraie question est la marge : l'occasion rapporte-t-elle plus ou moins par voiture ?");

  K("X009", 2, "Grande distribution", "Belle année… grâce aux ouvertures",
    "Une enseigne de supermarchés a ouvert 10 magasins en 2025, en plus de ses 80 magasins existants.",
    "« Le CA progresse de 5,5 %. Le management parle d'une belle année. Tu es d'accord ? »",
    [T("Chiffre d'affaires", "M€", ["", "2024", "2025"], [["80 magasins existants", "800", "784"], ["10 magasins ouverts en 2025", "–", "60"], ["Total", "800", "844"]])],
    [{ q: "Quelle est la croissance à périmètre constant (%) ?", o: ["Comparer les seuls magasins ouverts les deux années", "Comparer les totaux", "Diviser le CA par le nombre de magasins", "Comparer les nouveaux magasins aux anciens"], ok: 0,
       h: "Périmètre constant (like-for-like) : mêmes magasins sur les deux années.", a: -2, u: "%", tol: 0.2, e: "(784-800)/800*100",
       m: ["784 − 800 = −16 M€", "−16 ÷ 800 = −2 %"], p: "Prendre la croissance totale : elle mélange l'activité et les ouvertures." },
     { q: "Quel CA moyen fait un magasin existant en 2025 (M€) ?", a: 9.8, u: "M€", tol: 0.05, e: "784/80", m: ["784 ÷ 80 = 9,8 M€", "Un nouveau magasin : 60 ÷ 10 = 6 M€ (première année, souvent incomplète)"] }],
    "Non : à périmètre constant les ventes baissent de 2 %. Toute la croissance vient des ouvertures. Il faut comprendre la baisse des magasins existants (fréquentation, panier, concurrence) avant de continuer à ouvrir.");

  K("X010", 2, "Chimie de spécialité", "Croissance : quelle région, quel levier ?",
    "Un chimiste vend un même produit en Europe et en Asie.",
    "« Le CA a monté. D'où ça vient exactement ? »",
    [T("Ventes par région", "", ["", "2024", "2025"], [["Europe : volume (kt)", "100", "95"], ["Europe : prix (€/t)", "1 000", "1 050"], ["Asie : volume (kt)", "50", "60"], ["Asie : prix (€/t)", "800", "760"]])],
    [{ q: "Quelle est la croissance totale du CA (%) ?", o: ["Volume × prix par région et par année, puis total", "Moyenne des variations de prix", "Variation des volumes totaux", "Additionner les variations en %"], ok: 0,
       h: "1 kt × 1 000 €/t = 1 M€.", a: 3.8, u: "%", tol: 0.2, e: "(95*1.05+60*0.76-(100*1+50*0.8))/(100*1+50*0.8)*100",
       m: ["2024 : Europe 100 M€ + Asie 40 M€ = 140 M€", "2025 : Europe 95 × 1,05 = 99,75 ; Asie 60 × 0,76 = 45,6 ; total 145,35 M€", "+5,35 ÷ 140 ≈ 3,8 %"] },
     { q: "Effet volume en Asie, au prix 2024 (M€) ?", a: 8, u: "M€", tol: 0.1, e: "(60-50)*0.8", m: ["+10 kt × 800 €/t = 8 M€"] },
     { q: "Effet prix en Asie, sur les volumes 2025 (M€) ?", a: -2.4, u: "M€", tol: 0.1, e: "60*(0.76-0.8)", m: ["−40 €/t × 60 kt = −2,4 M€", "L'Asie gagne +5,6 M€ net ; l'Europe −0,25 M€"] }],
    "La croissance vient des volumes asiatiques (+8 M€), en partie achetés par des baisses de prix (−2,4 M€). En Europe, la hausse de prix compense juste la perte de volume. Question suivante : la marge asiatique tient-elle à 760 €/t ?");

  // ================= 3. Contribution à la croissance =================
  K("X011", 3, "Médias", "D'où vient la croissance du groupe ?",
    "Un groupe média a quatre activités.",
    "« Le groupe a crû de 5 %. Qui a porté la croissance ? »",
    [B("CA par activité", "M€", ["2024", "2025"], [{ n: "TV", v: [600, 570] }, { n: "Streaming", v: [200, 260] }, { n: "Radio", v: [100, 100] }, { n: "Événements", v: [100, 120] }], "", { stack: true })],
    [{ q: "Quelle est la contribution du streaming à la croissance du groupe (en points) ?", o: ["Variation du streaming ÷ CA total de départ", "Croissance du streaming en %", "Part du streaming dans le CA 2025", "Variation du streaming ÷ variation totale"], ok: 0,
       h: "Contribution = variation de l'activité ÷ CA total de l'année de départ.", a: 6, u: "points", tol: 0.2, e: "(260-200)/1000*100",
       m: ["+60 M€ ÷ 1 000 M€ = 6 points", "Le streaming croît de 30 %, mais il ne pèse que 20 % du groupe"], p: "Confondre la croissance du streaming (+30 %) avec sa contribution (+6 points)." },
     { q: "Contribution de la TV (points) ?", a: -3, u: "points", tol: 0.2, e: "(570-600)/1000*100", m: ["−30 ÷ 1 000 = −3 points", "Contrôle : +6 − 3 + 0 + 2 = +5 points"] },
     { q: "Part du streaming dans le CA 2025 (%) ?", a: 24.8, u: "%", tol: 0.3, e: "260/1050*100", m: ["260 ÷ 1 050 ≈ 24,8 %"] }],
    "Le streaming apporte +6 points, les événements +2, la TV retire 3 points. Le groupe dépend de plus en plus du streaming, qui compense le déclin de la TV.");

  K("X012", 3, "Banque de détail", "Le PNB et ses moteurs",
    "Une banque de détail voit sa marge d'intérêts baisser.",
    "« Le PNB tient. Qu'est-ce qui le porte ? »",
    [T("Produit net bancaire", "M€", ["", "2023", "2025"], [["Marge d'intérêts", "1 200", "1 080"], ["Commissions", "600", "720"], ["Activités de marché", "200", "240"], ["PNB total", "2 000", "2 040"]])],
    [{ q: "Contribution des commissions à la croissance du PNB (points) ?", o: ["Variation des commissions ÷ PNB 2023", "Croissance des commissions en %", "Commissions ÷ PNB 2025", "Variation des commissions ÷ variation du PNB"], ok: 0,
       a: 6, u: "points", tol: 0.2, e: "(720-600)/2000*100", m: ["+120 ÷ 2 000 = 6 points", "Marge d'intérêts : −120 ÷ 2 000 = −6 points ; marchés : +2 points"] },
     { q: "Part des commissions dans le PNB 2025 (%) ?", a: 35.3, u: "%", tol: 0.5, e: "720/2040*100", m: ["720 ÷ 2 040 ≈ 35,3 % (contre 30 % en 2023)"] }],
    "Les commissions compensent exactement la baisse de la marge d'intérêts (+6 / −6 points). La croissance de 2 % vient des marchés, activité volatile. Le modèle se déplace vers les commissions.");

  K("X013", 3, "Pharmacie", "Chiffre stable… mais un brevet expire",
    "Un laboratoire prévoit un CA stable à 3,5 Md€ d'ici 2027. Le brevet de son produit phare A expire en 2025.",
    "« Le CA est stable sur 3 ans. Le board est rassuré. Tu l'es ? »",
    [B("CA par produit", "M€", ["2024", "2027e"], [{ n: "Produit A", v: [2000, 800] }, { n: "Produit B", v: [1000, 1400] }, { n: "Produit C", v: [500, 900] }, { n: "Nouveaux produits", v: [0, 400] }], "", { stack: true })],
    [{ q: "Contribution du produit A à la variation du CA (points) ?", o: ["Variation de A ÷ CA total 2024", "Variation de A en %", "Part de A en 2027", "Variation de A ÷ CA 2027"], ok: 0,
       a: -34.3, u: "points", tol: 0.5, e: "(800-2000)/3500*100", m: ["−1 200 ÷ 3 500 ≈ −34,3 points", "Astuce : 12 ÷ 35 ≈ 0,343"] },
     { q: "Quelle part du CA 2027 vient de produits autres que A (%) ?", a: 77.1, u: "%", tol: 0.5, e: "2700/3500*100", m: ["1 400 + 900 + 400 = 2 700", "2 700 ÷ 3 500 ≈ 77 % (contre 43 % en 2024)"] },
     { q: "Quel taux de croissance annuel (CAGR) le plan suppose-t-il pour C sur 3 ans (%) ?", h: "Ratio 900 ÷ 500 = 1,8, puis repères (1 + g)³.", a: 21.6, u: "%", tol: 1, e: "(Math.pow(900/500,1/3)-1)*100",
       m: ["Ratio = 1,8", "Repères : 1,2³ ≈ 1,73 ; 1,25³ ≈ 1,95", "1,8 est un peu au-dessus de 1,73 : environ 21 à 22 %"], p: "Diviser +80 % par 3 = 27 % : trop haut, la croissance se compose." }],
    "Non : le plan suppose que B, C et les nouveaux produits remplacent 1,2 Md€ perdus sur A, avec plus de 20 % de croissance par an pour C. Il faut tester la robustesse de ces hypothèses et le risque sur le pipeline.");

  K("X014", 3, "Prêt-à-porter", "Le web : croissance ou contribution ?",
    "Une enseigne de mode vend en magasin et sur internet.",
    "« Le web a crû de 80 %. C'est lui qui porte l'enseigne ? »",
    [B("CA par canal", "M€", ["2024", "2025"], [{ n: "Magasins", v: [900, 870] }, { n: "Web", v: [100, 180] }])],
    [{ q: "Contribution du web à la croissance totale (points) ?", o: ["Variation du web ÷ CA total 2024", "Croissance du web en %", "Part du web en 2025", "Croissance du web × part du web 2025"], ok: 0,
       a: 8, u: "points", tol: 0.2, e: "(180-100)/1000*100", m: ["+80 ÷ 1 000 = 8 points", "Magasins : −30 ÷ 1 000 = −3 points ; total +5 %"], p: "Répondre « 80 % » : c'est la croissance du canal, pas sa contribution." },
     { q: "Part du web dans le CA 2025 (%) ?", a: 17.1, u: "%", tol: 0.3, e: "180/1050*100", m: ["180 ÷ 1 050 ≈ 17,1 %"] }],
    "Oui, le web porte la croissance (+8 points), mais il ne fait encore que 17 % du CA. La vraie question : les ventes web sont-elles prises aux magasins (cannibalisation) ou nouvelles ?");

  K("X015", 3, "Restauration en franchise", "Ouvertures ou performance ?",
    "Un réseau de restaurants est présent en France et en Espagne.",
    "« Décompose la croissance du réseau. »",
    [T("Réseau", "", ["", "2024", "2025"], [["France : restaurants", "400", "420"], ["France : CA moyen (M€)", "2,0", "1,9"], ["Espagne : restaurants", "100", "150"], ["Espagne : CA moyen (M€)", "1,5", "1,5"]])],
    [{ q: "Croissance totale du réseau (%) ?", o: ["Restaurants × CA moyen par pays et par année, puis total", "Variation du nombre de restaurants", "Variation du CA moyen", "Moyenne des croissances par pays"], ok: 0,
       a: 7.7, u: "%", tol: 0.2, e: "(420*1.9+150*1.5-(400*2+100*1.5))/(400*2+100*1.5)*100",
       m: ["2024 : 800 + 150 = 950 M€", "2025 : 420 × 1,9 = 798 ; 150 × 1,5 = 225 ; total 1 023 M€", "+73 ÷ 950 ≈ 7,7 %"] },
     { q: "Contribution de l'Espagne (points) ?", a: 7.9, u: "points", tol: 0.2, e: "(225-150)/950*100", m: ["+75 ÷ 950 ≈ 7,9 points", "La France retire 0,2 point"] },
     { q: "En France, quel est l'effet de la baisse du CA moyen, à 420 restaurants (M€) ?", h: "Variation du CA moyen × nombre de restaurants 2025.", a: -42, u: "M€", tol: 0.5, e: "420*(1.9-2.0)",
       m: ["−0,1 M€ × 420 = −42 M€", "Effet des 20 ouvertures : 20 × 2,0 = +40 M€", "Les ouvertures masquent la baisse des restaurants existants"] }],
    "Toute la croissance vient de l'Espagne. En France, les 20 ouvertures (+40 M€) ne compensent même pas la baisse du CA par restaurant (−42 M€). Il faut traiter la performance des restaurants français avant d'ouvrir.");

  // ================= 4. Parts de marché =================
  K("X016", 4, "Glaces", "Le client grandit… moins vite que son marché",
    "Un fabricant de glaces affiche +7 % de ventes en deux ans.",
    "« Le client est content de ses +7 %. Tu partages son enthousiasme ? »",
    [B("Marché et ventes du client", "M€", ["2023", "2025"], [{ n: "Marché", v: [2000, 2300] }, { n: "Client", v: [300, 322] }])],
    [{ q: "De combien le marché a-t-il crû (%) ?", o: ["Comparer la croissance du client à celle du marché", "Regarder seulement la croissance du client", "Comparer le client au leader", "Calculer le CA par produit"], ok: 0,
       a: 15, u: "%", tol: 0.2, e: "(2300-2000)/2000*100", m: ["+300 ÷ 2 000 = 15 %"] },
     { q: "Part de marché du client en 2025 (%) ?", a: 14, u: "%", tol: 0.2, e: "322/2300*100", m: ["322 ÷ 2 300 = 14 %", "2023 : 300 ÷ 2 000 = 15 %"] },
     { q: "Combien de CA manque-t-il en 2025 pour avoir gardé 15 % de part (M€) ?", a: 23, u: "M€", tol: 0.5, e: "0.15*2300-322", m: ["15 % × 2 300 = 345", "345 − 322 = 23 M€"] }],
    "Non : le marché croît deux fois plus vite. Le client perd 1 point de part, soit 23 M€ de ventes. Il faut trouver qui gagne (concurrent, marques de distributeur) et sur quels segments.");

  K("X017", 4, "Matériaux de construction", "Où se situe le client ?",
    "Un marché de 1,5 Md€ est partagé entre quatre acteurs et une myriade de petits.",
    "« Le client envisage de racheter D. Qu'est-ce que ça change ? »",
    [B("Parts de marché", "%", ["A (leader)", "B (client)", "C", "D", "Autres"], [{ n: "Part de marché", v: [30, 20, 15, 10, 25] }], "Marché total : 1,5 Md€.")],
    [{ q: "Quelle est la part de marché relative du client (par rapport au leader) ?", o: ["Part du client ÷ part du leader", "Part du leader − part du client", "Part du client ÷ 100", "Part du client ÷ part du n°3"], ok: 0,
       a: 0.67, u: "×", tol: 0.02, e: "20/30", m: ["20 ÷ 30 ≈ 0,67", "Pour le leader, on divise par le n°2 : 30 ÷ 20 = 1,5"] },
     { q: "CA du client (M€) ?", a: 300, u: "M€", tol: 2, e: "0.20*1500", m: ["20 % × 1 500 = 300 M€"] },
     { q: "Part de marché relative du client après rachat de D ?", a: 1, u: "×", tol: 0.02, e: "(20+10)/30", m: ["20 + 10 = 30 %", "30 ÷ 30 = 1 : égalité avec le leader"] }],
    "Le rachat met le client à égalité avec le leader (30 %), ce qui change son poids face aux distributeurs et ses coûts d'achat. À vérifier : le risque de concurrence (autorité) et les synergies réelles.");

  K("X018", 4, "Bière", "Part en volume, part en valeur",
    "Une brasserie mesure sa part de marché en litres et en euros.",
    "« Pourquoi notre part en valeur est-elle plus faible que notre part en volume ? »",
    [T("Marché de la bière", "", ["", "Marché", "Client"], [["Volume (M litres)", "1 000", "250"], ["Valeur (M€)", "2 000", "400"]])],
    [{ q: "Quel est le prix moyen du client (€ par litre) ?", o: ["Valeur ÷ volume, pour le client et pour le marché", "Volume ÷ valeur", "Part en valeur − part en volume", "Valeur du client ÷ volume du marché"], ok: 0,
       a: 1.6, u: "€/L", tol: 0.02, e: "400/250", m: ["400 ÷ 250 = 1,6 €/L", "Marché : 2 000 ÷ 1 000 = 2 €/L"] },
     { q: "Indice de prix du client (marché = 100) ?", a: 80, u: "", tol: 0.5, e: "1.6/2*100", m: ["1,6 ÷ 2 = 0,8, indice 80", "Part volume 25 % ; part valeur 20 % ; 20 ÷ 25 = 0,8 aussi"] }],
    "Le client vend 20 % moins cher que le marché : il est positionné sur l'entrée de gamme ou très promotionnel. Piste : monter en gamme (bières premium) plutôt que gagner encore du volume.");

  K("X019", 4, "Transport aérien", "Part de marché : sur quel marché ?",
    "Une compagnie aérienne opère la liaison Paris–Nice, aussi desservie par une low-cost et par le train.",
    "« Quelle est notre part de marché sur Paris–Nice ? »",
    [B("Voyageurs par an sur Paris–Nice", "M", ["Client", "Low-cost", "Train"], [{ n: "Voyageurs", v: [1.2, 1.5, 2.3] }], "", { dec: 1 })],
    [{ q: "Part de marché du client sur l'aérien seul (%) ?", o: ["Définir le marché d'abord : aérien seul, ou air + train", "Prendre le seul concurrent aérien", "Prendre tous les modes sans le dire", "Comparer au train seulement"], ok: 0,
       a: 44.4, u: "%", tol: 0.5, e: "1.2/(1.2+1.5)*100", m: ["1,2 ÷ 2,7 ≈ 44 %"] },
     { q: "Part de marché sur l'ensemble air + train (%) ?", a: 24, u: "%", tol: 0.3, e: "1.2/5*100", m: ["1,2 ÷ 5 = 24 %"] },
     { q: "Si le train gagne 20 % de voyageurs, pris pour moitié au client, combien de voyageurs reste-t-il au client (M) ?", a: 0.97, u: "M", tol: 0.02, e: "1.2-2.3*0.2/2", m: ["+20 % × 2,3 = +0,46 M au train", "La moitié vient du client : −0,23", "1,2 − 0,23 = 0,97 M"] }],
    "Tout dépend du marché retenu : 44 % de l'aérien, mais 24 % du trajet Paris–Nice. Le vrai concurrent est le train ; toute amélioration du train touche directement le client.");

  K("X020", 4, "Smartphones", "Un objectif de 20 % de part",
    "Un fabricant de smartphones, n°3 du marché, vise 20 % de part de marché en 2027. Le marché croît de 5 % par an.",
    "« Qu'est-ce que cet objectif implique pour nos ventes ? »",
    [B("Ventes 2024 par marque", "M unités", ["A", "B", "Client", "Autres"], [{ n: "Unités", v: [60, 50, 30, 60] }])],
    [{ q: "Quelle est la part de marché actuelle du client (%) ?", o: ["Ventes du client ÷ total du marché", "Ventes du client ÷ ventes du leader", "Ventes du client ÷ ventes de B", "Ventes du client ÷ 100"], ok: 0,
       a: 15, u: "%", tol: 0.2, e: "30/200*100", m: ["Marché : 60 + 50 + 30 + 60 = 200 M", "30 ÷ 200 = 15 %"] },
     { q: "Taille du marché en 2027 (M unités) ?", a: 231.5, u: "M", tol: 2, e: "200*Math.pow(1.05,3)", m: ["1,05³ : 1,05 → 1,1025 → 1,158", "200 × 1,158 ≈ 232 M"] },
     { q: "Quelles ventes vise le client en 2027 (M unités) ?", a: 46.3, u: "M", tol: 0.6, e: "0.2*200*Math.pow(1.05,3)", m: ["20 % × 232 ≈ 46 M"] },
     { q: "Quelle croissance annuelle des ventes du client cela suppose-t-il (%) ?", h: "Ratio 46 ÷ 30 ≈ 1,54 sur 3 ans, puis repères.", a: 15.6, u: "%", tol: 1, e: "(Math.pow(46.3/30,1/3)-1)*100",
       m: ["Ratio ≈ 1,54", "Repère : 1,15³ ≈ 1,52", "Environ 15 à 16 % par an, trois fois la croissance du marché"] }],
    "L'objectif suppose +15 % par an, trois fois le marché, soit 16 M d'unités prises aux concurrents. Il faut un levier clair (prix, distribution, nouveau segment) ; sinon l'objectif n'est pas crédible.");

  // ================= 5. Économie client =================
  K("X021", 5, "Paniers repas par abonnement", "Un client rapporte-t-il plus qu'il ne coûte ?",
    "Une start-up livre des paniers repas sur abonnement. Elle dépense beaucoup en publicité pour recruter.",
    "« Est-ce que chaque client nous rapporte plus qu'il ne nous coûte ? »",
    [T("Économie d'un client", "", ["Indicateur", "Valeur"], [["Coût d'acquisition (CAC)", "60 €"], ["Panier moyen par livraison", "50 €"], ["Marge brute", "30 %"], ["Livraisons par mois", "2"], ["Durée de vie moyenne d'un client", "5 mois"]])],
    [{ q: "Quelle marge brute rapporte un client par mois (€) ?", o: ["Marge par mois × durée de vie, à comparer au CAC", "Panier × durée de vie", "CAC ÷ panier", "Panier × marge"], ok: 0,
       a: 30, u: "€", tol: 0.5, e: "50*0.3*2", m: ["50 × 30 % = 15 € par livraison", "× 2 livraisons = 30 € par mois"] },
     { q: "Valeur d'un client sur sa durée de vie (LTV, en marge) (€) ?", a: 150, u: "€", tol: 1, e: "30*5", m: ["30 × 5 mois = 150 €"], p: "Calculer la LTV en CA (500 €) au lieu de la marge." },
     { q: "Ratio LTV / CAC ?", a: 2.5, u: "×", tol: 0.05, e: "150/60", m: ["150 ÷ 60 = 2,5"] }],
    "Oui, mais de peu : 2,5 € de marge pour 1 € de publicité, sous le repère de 3. Le levier le plus fort est la durée de vie : 1 mois de plus donne +30 € de LTV.");

  K("X022", 5, "Salles de sport", "Que vaut un abonné ?",
    "Une chaîne de salles de sport à bas prix.",
    "« Combien vaut un abonné, et en combien de temps rembourse-t-il son acquisition ? »",
    [T("Abonné type", "", ["Indicateur", "Valeur"], [["Abonnement", "30 € / mois"], ["Coût variable par abonné", "5 € / mois"], ["Taux de résiliation (churn)", "4 % par mois"], ["Coût d'acquisition", "120 €"]])],
    [{ q: "Durée de vie moyenne d'un abonné (mois) ?", o: ["1 ÷ churn mensuel", "Churn × 12", "100 − churn", "CAC ÷ abonnement"], ok: 0,
       a: 25, u: "mois", tol: 0.2, e: "1/0.04", m: ["1 ÷ 4 % = 25 mois"] },
     { q: "LTV en marge (€) ?", a: 625, u: "€", tol: 3, e: "(30-5)*25", m: ["30 − 5 = 25 € par mois", "× 25 mois = 625 €"] },
     { q: "En combien de mois le CAC est-il remboursé ?", a: 4.8, u: "mois", tol: 0.1, e: "120/25", m: ["120 ÷ 25 = 4,8 mois"] }],
    "Un abonné vaut 625 € de marge pour 120 € de coût d'acquisition (LTV/CAC ≈ 5) et rembourse en moins de 5 mois. La chaîne peut investir plus en acquisition.");

  K("X023", 5, "Place de marché en ligne", "La plateforme gagne-t-elle de l'argent ?",
    "Une place de marché met en relation vendeurs et acheteurs et prend une commission.",
    "« Avec 500 M€ de volume d'affaires, on doit bien gagner de l'argent ? »",
    [T("Données annuelles", "", ["Indicateur", "Valeur"], [["Volume d'affaires (GMV)", "500 M€"], ["Commission (take rate)", "12 %"], ["Coûts de paiement", "2 % du GMV"], ["Logistique prise en charge", "4 % du GMV"], ["Marketing", "30 M€"]])],
    [{ q: "Quel est le revenu de la plateforme (M€) ?", o: ["GMV × commission", "Le GMV", "GMV − commission", "GMV × (commission − coûts)"], ok: 0,
       a: 60, u: "M€", tol: 0.5, e: "500*0.12", m: ["12 % × 500 = 60 M€"], p: "Prendre le GMV pour le CA : la plateforme ne garde que sa commission." },
     { q: "Marge après coûts variables (M€) ?", a: 30, u: "M€", tol: 0.5, e: "500*(0.12-0.02-0.04)", m: ["Paiement 10 + logistique 20 = 30 M€", "60 − 30 = 30 M€"] },
     { q: "Résultat après marketing (M€) ?", a: 0, u: "M€", tol: 0.5, e: "500*(0.12-0.02-0.04)-30", m: ["30 − 30 = 0"] }],
    "La plateforme est à l'équilibre : sur 12 % de commission, 6 points partent en coûts variables et 6 en marketing. Leviers : hausser la commission ou réduire la logistique prise en charge.");

  K("X024", 5, "Banque", "Une carte bancaire premium",
    "Une banque veut savoir si sa carte premium est rentable par client.",
    "« Combien nous rapporte un porteur de carte premium sur toute sa durée ? »",
    [T("Porteur type", "", ["Indicateur", "Valeur"], [["Cotisation annuelle", "40 €"], ["Dépenses payées par carte", "10 000 € / an"], ["Commission d'interchange", "0,2 % des dépenses"], ["Coût de service", "25 € / an"], ["Coût d'acquisition", "90 €"], ["Durée de détention", "6 ans"]])],
    [{ q: "Marge annuelle par porteur (€) ?", o: ["Cotisation + interchange − coût de service", "Cotisation seule", "Dépenses × 0,2 %", "Cotisation − coût d'acquisition"], ok: 0,
       a: 35, u: "€", tol: 0.5, e: "40+10000*0.002-25", m: ["Interchange : 0,2 % × 10 000 = 20 €", "40 + 20 − 25 = 35 €"] },
     { q: "Valeur nette d'un porteur sur 6 ans, après acquisition (€) ?", a: 120, u: "€", tol: 1, e: "35*6-90", m: ["35 × 6 = 210 €", "210 − 90 = 120 €"] }],
    "Un porteur rapporte 120 € net sur 6 ans. Le levier principal est l'usage : chaque 1 000 € de dépenses en plus par an rapporte 2 € par an.");

  K("X025", 5, "E-commerce", "Où mettre le budget marketing ?",
    "Un e-commerçant répartit son budget entre trois canaux.",
    "« On a 450 k€ de budget. Où faut-il le réallouer ? »",
    [T("Performance par canal", "", ["Canal", "Dépense (k€)", "Nouveaux clients", "Marge sur la vie d'un client (€)"], [["Moteur de recherche", "200", "4 000", "150"], ["Réseaux sociaux", "150", "5 000", "60"], ["Affiliation", "100", "1 000", "240"]])],
    [{ q: "Coût d'acquisition des réseaux sociaux (€ par client) ?", o: ["Dépense ÷ nouveaux clients, puis comparer à la marge de chaque client", "Comparer seulement les dépenses", "Comparer seulement les nouveaux clients", "Marge × nouveaux clients"], ok: 0,
       a: 30, u: "€", tol: 0.5, e: "150000/5000", m: ["150 000 ÷ 5 000 = 30 €", "Recherche : 50 € ; affiliation : 100 €"] },
     { q: "Ratio LTV / CAC du moteur de recherche ?", a: 3, u: "×", tol: 0.05, e: "150/(200000/4000)", m: ["CAC = 50 €", "150 ÷ 50 = 3"] },
     { q: "Ratio LTV / CAC de l'affiliation ?", a: 2.4, u: "×", tol: 0.05, e: "240/(100000/1000)", m: ["CAC = 100 €", "240 ÷ 100 = 2,4", "Réseaux sociaux : 60 ÷ 30 = 2"] }],
    "Le moteur de recherche est le plus rentable (3,0), puis l'affiliation (2,4) et les réseaux sociaux (2,0), qui recrutent beaucoup mais des clients peu fidèles. Réallouer vers la recherche, tant que son coût par client ne monte pas.");
})(EXDATA);
if (typeof module !== "undefined") module.exports = EXDATA;
