/* ==========================================================
   ✏️  TON FICHIER À MODIFIER
   Tout le contenu du site est ici. Tu n'as pas besoin de
   toucher aux autres fichiers pour mettre à jour ton portfolio.
   Garde bien les guillemets "" et les virgules , à la fin des lignes.
   Une rubrique sans aucun élément (items: []) disparaît du site.
   ========================================================== */

const CONTENU = {

  /* ---------- 1. TON PROFIL (haut de page) ---------- */
  nom: "Jade Cayzac",
  initiales: "JC",                                 // logo en haut à gauche (tes initiales)
  accroche: "Diplômée de Master Relations Internationales",        // petite phrase sous ton nom
  dateline: "PARIS, France",                      // ville affichée au-dessus de ton nom, façon magazine
  legendePhoto: "",                                // petite légende sous ta photo (facultatif)
  motsCles: ["Presse écrite", "Vidéo web", "Reportage", "Podcast", "Recherche"],  // bandeau défilant
  poste: "Assistante Rédacteurs en Chef",                            // ton poste actuel
  structure: "France 24",              // où tu travailles (laisse "" si inutile)

  // Bandeau jaune facultatif en haut de page (ex : "Je recherche une alternance en Master 2"). "" = pas de bandeau
  annonce: "En recherche de stage pour Mars 2027",

  // Bouton « Télécharger mon CV » : mets ton PDF dans le dossier du site et écris son nom ici (ex : "cv.pdf"). "" = pas de bouton
  cv: "images/cv.pdf",

  // Ta photo : mets ton fichier dans le dossier "images" et indique son nom ici
  photo: "images/jade.jpg",
  photoDescription: "Portrait de Jade Cayzac",      // texte alternatif (accessibilité)

  /* ---------- 2. PRÉSENTATION ---------- */
  apropos: {
    titre: "Un peu de moi",
    resume: [
      // Un élément = un paragraphe. Tu peux en ajouter ou en supprimer.
      "Diplômée en 2026 d’un Master en Relations internationales à l’Université Jean-Moulin Lyon 3, je me suis progressivement orientée vers le journalisme et la réalisation audiovisuelle. Après une première expérience de rédaction au sein de la revue universitaire La Balise diplomatique et du podcast Diplo'docus, j’ai rejoint Centre Presse Aveyron pour un stage de deux mois en tant que journaliste reporter.",
"Aujourd’hui assistante des rédacteurs en chef à France 24, je souhaite poursuivre mon parcours dans la production audiovisuelle avec une attention particulière portée au travail de terrain, à l’image et au récit."
    ]
  },

  /* ---------- 3. Cursus ----------
     Un bloc { ... } par étape (formation, stage, emploi). Mets le plus récent en premier. */
  parcours: {
    titre: "Cursus",
    items: [
      { periode: "Septembre 2026 - Mars 2027", poste: "Stage - Assistante des Rédacteurs en Chef ", lieu: "France 24, Issy-les-Moulineaux", description: "Coordination et gestion des directs, des intervenants, des correspondants et des invités, veille de l’actualité en temps réel, transmission des informations éditoriales et rédaction des bandeaux antenne." },
  { periode: "Septembre 2026 - Février 2027", poste: "Cours d'adultes de Paris - Réalisation de documentaire", lieu: "EPSAA, Ivry-sur-Seine", description: "Formation aux fondamentaux de la réalisation documentaire : écriture et préparation d’un projet, histoire et langage cinématographiques, techniques de prise de vue, cadrage, éclairage et prise de son." },
      { periode: "Juillet - Août 2026", poste: "Stage - Journaliste reporter", lieu: "Centre Presse Aveyron, Rodez", description: "Réalisation de reportages et d’interviews sur l’actualité locale, rédaction d’articles et d’enquêtes, production de sujets vidéo et création de contenus visuels adaptés aux supports numériques." },
  { periode: "2024 - 2026", poste: "Master Relations Internationales", lieu: "Université Jean-Moulin, Lyon 3", description: "Mémoire de recherche : « Médiatiser une crise politique étrangère : Le correspondant français lors de l’Assaut du Capitole du 6 janvier 2021 »" },
  { periode: "2023 - 2024", poste: "Année d'échange au College of William & Mary", lieu: "Williamsburg, VA, États-Unis", description: "" },
  { periode: "2022 - 2023", poste: "DU : « Préparation aux concours d'entrée IEP et Écoles de journalisme »", lieu: "Université Paul-Valéry, Montpellier III", description: "" },
  { periode: "2021 - 2024", poste: "Licence de Langues Étrangères Appliquées", lieu: "Université Paul-Valéry, Montpellier III", description: "" },

    ]
  },

  /* ---------- 4. LES RUBRIQUES DE PRODUCTIONS ----------
     Pour chaque production : titre, date ("AAAA-MM-JJ", ou "" si inconnue), media, description (facultative),
     lien (adresse complète) et abonnes (true si réservé aux abonnés).
     image : la photo affichée à côté de la production. Mets ton fichier dans le dossier "images/articles/"
             et écris son chemin, ex : "images/articles/aligot.jpg". Laisse "" pour une vignette colorée par défaut.
     Le site les trie tout seul de la plus récente à la plus ancienne ; sans date = à la fin.
     affichageInitial = nombre de cartes visibles avant le bouton « Voir tout ». */

  /* --- Production écrite · Centre Presse Aveyron --- */
  ecrit: {
    titre: "Production écrite · Centre Presse Aveyron",
    menu: "Presse écrite",
    intro: "Reportages, faits divers, séries d'été : mes articles publiés dans Centre Presse Aveyron.",
    affichageInitial: 6,
    items: [
      {
        titre: "France-Maroc : Fabien Jora, un DJ aveyronnais pour animer la fan zone de Toulouse devant 18 000 personnes lors du quart de finale de la Coupe du monde",
        date: "2026-07-08",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-07-08.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/07/08/france-maroc-fabien-jora-un-dj-aveyronnais-pour-animer-la-fan-zone-de-toulouse-devant-18-000-personnes-lors-du-quart-de-finale-de-la-coupe-du-monde-13457097.php",
        abonnes: false
      },
      {
        titre: "« Il y avait un besoin d'être à la hauteur de leurs espérances » : mis au défi par ses petits-enfants, à 81 ans, Daniel est le doyen des candidats de l'Aveyron",
        date: "2026-07-10",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-07-10.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/07/10/il-y-avait-un-besoin-detre-a-la-hauteur-de-leurs-esperances-mis-au-defi-par-ses-petit-enfants-a-81-ans-daniel-le-doyen-des-candidats-de-laveyron-13462047.php",
        abonnes: false
      },
      {
        titre: "« C'est assez rare dans ce genre d'affaires qu'ils coopèrent » : trois condamnations en Aveyron, deux cousins et leur revendeur pour un trafic de cocaïne",
        date: "2026-07-16",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-07-16.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/07/16/cest-assez-rare-dans-ce-genre-daffaires-quils-cooperent-trois-condamnations-en-aveyron-deux-cousins-et-leur-revendeur-pour-un-trafic-de-cocaine-13469191.php",
        abonnes: false
      },
      {
        titre: "Festivada 2026 : « C'est intéressant de voir comment ça se passe de l'autre côté », bien avant les artistes, les 110 bénévoles sont déjà en scène",
        date: "2026-07-16",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-07-162.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/07/16/festivada-2026-cest-interessant-de-voir-comment-ca-se-passe-de-lautre-cote-bien-avant-les-artistes-les-110-benevoles-sont-deja-en-scene-pour-trois-13470032.php",
        abonnes: false
      },
      {
        titre: "« Ce métier raconte une histoire » : dans les coulisses de la restauration du clocher de la cathédrale Notre-Dame de Rodez",
        date: "2026-07-22",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-07-22.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/07/22/ce-metier-raconte-une-histoire-dans-les-coulisses-de-la-restauration-du-clocher-de-la-cathedrale-notre-dame-de-rodez-13477253.php",
        abonnes: false
      },
      {
        titre: "Suivez le guide et les sentiers (2/7) : de la terre au verre, entre forêts, vignobles et prairies, partez randonner à la découverte du Fel",
        date: "2026-07-25",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-07-25.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/07/25/suivez-le-guide-et-les-sentiers-27-de-la-terre-au-verre-entre-forets-vignobles-et-prairies-partez-randonner-a-la-decouverte-du-fel-13478978.php",
        abonnes: false
      },
      {
        titre: "« Je me suis fâchée » : un an de prison pour l'agresseuse de la conductrice de bus de Rodez",
        date: "2026-07-28",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-07-28.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/07/28/je-me-suis-fachee-un-an-de-prison-pour-lagresseuse-de-la-conductrice-de-bus-de-rodez-13482493.php",
        abonnes: false
      },
      {
        titre: "Un événement, un sportif (4/7) : « On espère toujours gagner le plus de manches possibles », alors qu'elle vient de décrocher son troisième titre de championne…",
        date: "2026-07-29",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-07-29.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/07/29/un-evenement-un-sportif-47-on-espere-toujours-gagner-le-plus-de-manches-possibles-alors-quelle-vient-de-decrocher-son-troisieme-titre-de-championne-de-13487532.php",
        abonnes: false
      },
      {
        titre: "Violences conjugales : il nie avoir frappé son épouse mais reconnaît les échanges verbaux chargés d'insultes, le mari récidiviste condamné à de la prison",
        date: "2026-07-30",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-07-30.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/07/30/violences-conjugales-il-nie-avoir-frappe-son-epouse-mais-reconnait-les-echanges-verbaux-charges-dinsultes-le-mari-recidiviste-condamne-a-de-la-prison-13490648.php",
        abonnes: false
      },
      {
        titre: "Jouer avec les atouts du passé : comment cette commune de l'Aveyron a réussi à faire perdurer la foire à la brocante depuis cinquante ans",
        date: "2026-07-31",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-07-31.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/07/31/jouer-avec-les-atouts-du-passe-comment-cette-commune-de-laveyron-a-reussi-a-faire-perdurer-la-foire-a-la-brocante-depuis-cinquante-ans-13491210.php",
        abonnes: false
      },
      {
        titre: "« Je ne me souviens pas les avoir insultés » : un homme écope de 6 mois de prison ferme pour outrage à agent lors de la fête de Laguiole",
        date: "2026-08-13",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-08-13.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/08/13/je-ne-me-souviens-pas-les-avoir-insultes-un-homme-ecope-de-6-mois-de-prison-ferme-pour-outrage-a-agent-los-de-la-fete-de-laguiole-13504816.php",
        abonnes: false
      },
      {
        titre: "Le réchauffement des cours d'eau a un impact direct sur le métabolisme des poissons : les pêcheurs sur tous les fronts face à la canicule",
        date: "2026-08-14",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-08-14.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/08/14/le-rechauffement-des-cours-deau-a-un-impact-direct-sur-le-metabolisme-des-poissons-les-pecheurs-sur-tous-les-fronts-face-a-la-canicule-13508206.php",
        abonnes: false
      },
      {
        titre: "Ils font battre le cœur culturel de l'Aveyron (5/7) : « Si cela fonctionne, c'est grâce à une sérieuse base de respect, de bienveillance et d'écoute », Christian…",
        date: "2026-08-16",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-08-16.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/08/16/ils-font-battre-le-coeur-culturel-de-laveyron-57-si-cela-fonctionne-cest-grace-a-une-serieuse-base-de-respect-de-bienveillance-et-decoute-christian-13510339.php",
        abonnes: false
      },
      {
        titre: "Les églises et chapelles cachées (6/7) : « On allait à la messe une fois par semaine », grisée par le temps et laissée à l'abandon, l'énigmatique église du Brézou",
        date: "2026-08-17",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-08-17.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/08/17/les-eglises-et-chapelles-cachees-67-on-allait-a-la-messe-une-fois-par-semaine-grisee-par-le-temps-et-laissee-a-labandon-lenigmatique-eglise-du-brezou-13510904.php",
        abonnes: false
      },
      {
        titre: "Ville et métiers d'art : Conques propose une dernière soirée pour mettre en lumière le savoir-faire local",
        date: "2026-08-18",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-08-18.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/08/18/ville-et-metiers-dart-conques-propose-une-derniere-soiree-pour-mettre-en-lumiere-le-savoir-faire-local-13503387.php",
        abonnes: false
      },
      {
        titre: "« Le but, c'est que les gens qui viennent profiter de la plage puissent tout trouver sur place » : le lac de Pareloup surfe sur les activités nautiques et…",
        date: "2026-08-19",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-08-19.png",
        lien: "https://www.centrepresseaveyron.fr/2026/08/19/le-but-cest-que-les-gens-qui-viennent-profiter-de-la-plage-puissent-tout-trouver-sur-place-le-lac-de-pareloup-surfe-sur-les-activites-nautiques-et-13508837.php",
        abonnes: false
      },
      {
        titre: "Glissement de terrain à Rodez : le centre des finances publiques attend des réponses pour le mois de septembre",
        date: "2026-08-21",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-08-21.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/08/21/glissement-de-terrain-a-rodez-le-centre-des-finances-publiques-attend-des-reponses-pour-le-mois-de-septembre-13513424.php",
        abonnes: false
      },
      {
        titre: "« Le vin avec un haut degré d'alcool ne se vend plus » : les vendanges ont démarré dans le sud Aveyron, une récolte précoce qui survient trois semaines plus tôt",
        date: "2026-08-22",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-08-22.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/08/22/le-vin-avec-un-haut-degre-dalcool-ne-se-vend-plus-les-vendanges-ont-demarre-dans-le-sud-aveyron-une-recolte-precoce-qui-survient-trois-semaines-plus-13514753.php",
        abonnes: false
      },
      {
        titre: "Grands sites d'Occitanie : Conques-en-Rouergue, un véritable trésor niché sur le chemin de Saint-Jacques-de-Compostelle",
        date: "2026-08-22",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-08-222.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/08/22/grands-sites-doccitanie-conques-en-rouergue-un-veritable-tresor-niche-sur-le-chemin-de-saint-jacques-de-compostelle-13513333.php",
        abonnes: false
      },
      {
        titre: "« Les gens restent 3 heures en moyenne » : les Aveyronnais se sont jetés à l'eau en louant leurs piscines",
        date: "2026-08-24",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-08-24.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/08/24/les-gens-restent-3-heures-en-moyenne-les-aveyronnais-se-sont-jetes-a-leau-en-louant-leurs-piscines-13512125.php",
        abonnes: false
      },
      {
        titre: "« C'est fou d'en arriver là » : le conflit de voisinage entre agriculteurs se termine devant le tribunal en Aveyron",
        date: "2026-08-25",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-08-25.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/08/25/cest-fou-den-arriver-la-le-conflit-de-voisinage-entre-agriculteurs-se-termine-devant-le-tribunal-en-aveyron-13521373.php",
        abonnes: false
      },
      {
        titre: "« On constate surtout un changement dans la manière de consommer la culture » : au musée Soulages, un bilan de l'été en demi-teinte",
        date: "2026-08-29",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-08-29.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/08/29/on-constate-surtout-un-changement-dans-la-maniere-de-consommer-la-culture-au-musee-soulages-un-bilan-de-lete-en-demi-teinte-13524173.php",
        abonnes: false
      },
      {
        titre: "Les coulisses des mets aveyronnais (7/7) : le farçou, ou lard de ne pas en perdre une miette",
        date: "2026-08-29",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-08-292.png",
        lien: "https://www.centrepresseaveyron.fr/2026/08/29/les-coulisses-des-mets-aveyronnais-77-le-farcou-ou-lard-de-ne-pas-en-perdre-une-miette-13522207.php",
        abonnes: false
      },
      {
        titre: "Ils font battre le cœur culturel de l'Aveyron (7/7) : « C'est une grande fête », Alice Tabart donne sa définition du théâtre à Sévérac-d'Aveyron…",
        date: "2026-08-30",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-08-30.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/08/30/ils-font-battre-le-coeur-culturel-de-laveyron-77-cest-une-grande-fete-alice-tabart-donne-sa-definition-du-theatre-a-severac-daveyron-alors-que-13520794.php",
        abonnes: false
      },
      {
        titre: "« C'est une bonne mesure au niveau pédagogique qui impose un timing très serré » : en Aveyron, les lycées font face au défi de l'interdiction du téléphone",
        date: "2026-08-31",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/2026-08-31.jpg",
        lien: "https://www.centrepresseaveyron.fr/2026/08/31/cest-une-bonne-mesure-au-niveau-pedagogique-qui-impose-un-timing-tres-serre-en-aveyron-les-lycees-font-face-au-defi-de-linterdiction-du-telephone-13522611.php",
        abonnes: false
      }
    ]
  },

  /* --- Vidéo web --- */
  video: {
    titre: "Vidéo web",
    menu: "Vidéo web",
    intro: "Reportages et formats courts pour le web et les réseaux sociaux.",
    affichageInitial: 6,
    items: [
      {
        titre: "Les spécialités d'ici (3/7) : « C'est un plat emblématique de l'Aubrac », on vous révèle les secrets de fabrication de l'aligot",
        date: "2026-08-01",
        media: "Centre Presse Aveyron",
        description: "",
        image: "images/articles/aligot.png",
        lien: "https://www.facebook.com/reel/2787780914936380",
        abonnes: false
      },
      {
        titre: "Les spécialités d'ici (7/7) : le farçou, ou « lard de ne pas en perdre une miette »",
        date: "2026-08-29",
        media: "Centre Presse Aveyron",
        description: "Reel à retrouver sur Facebook.",
        image: "images/articles/farcou.png",
        lien: "https://www.facebook.com/reel/1579400853625798",
        abonnes: false
      },
      {
        titre: "« Le but c'est que les gens qui viennent profiter de la plage puissent tout trouver sur place » : le lac de Pareloup surfe sur les activités nautiques et fait le plein de vacanciers",
        date: "2026-08-19",
        media: "Centre Presse Aveyron",
        description: "Reel à retrouver sur Facebook.",
        image: "images/articles/tourisme.png",
        lien: "https://www.facebook.com/reel/1332919638914226",
        abonnes: false
      },
      {
        titre: "Les spécialités d’ici (4/7). « On s’adapte aux demandes des clients mais toujours en gardant nos traditions et nos recettes » : en Aveyron, la Maison Conquet, une institution depuis 1950",
        date: "2026-08-08",
        media: "Centre Presse Aveyron",
        description: "Reel à retrouver sur Facebook.",
        image: "images/articles/sociss.png",
        lien: "https://www.facebook.com/reel/1082938080921982",
        abonnes: false
      },
      {
        titre: "« Dans les coulisses » du spectacle « Hier un Village »",
        date: "2026-08-06",
        media: "Centre Presse Aveyron",
        description: "Reel à retrouver sur Facebook.",
        image: "images/articles/huv.png",
        lien: "https://www.facebook.com/reel/28275872742007830",
        abonnes: false
      }, 
{
        titre: "Spectacle : à la rencontre des bénévoles de  « Hier un Village »",
        date: "2026-07-28",
        media: "Centre Presse Aveyron",
        description: "Reel à retrouver sur Facebook.",
        image: "images/articles/huv2.png",
        lien: "https://www.facebook.com/reel/1067949762555882",
        abonnes: false
      },
      {
        titre: "Les spécialités d’ici (2/7). C’est sûrement cette recette qui m’a donné l’envie d’être boulanger : on vous dit tout sur les secrets de fabrication de la fouace inspirée de Mamie Huguette",
        date: "2026-07-25",
        media: "Centre Presse Aveyron",
        description: "Reel à retrouver sur Facebook.",
        image: "images/articles/fouace.png",
        lien: "https://www.facebook.com/reel/1363946122543396",
        abonnes: false
      }
    ]
  },


  /* --- Articles de revue universitaire --- */
  universitaire: {
    titre: "Articles universitaires",
    menu: "Articles universitaires",
    intro: "Mes décryptages de l'actualité géopolitique.",
    affichageInitial: 6,
    items: [
      {
           titre: "Procès Lafarge : financer l'épée de Damoclès",
        date: "2025-12-01",
        media: "Université Jean-Moulin Lyon 3 / La Balise diplomatique n°43",
        description: "En décembre 2025, le procès Lafarge met en lumière les arrangements financiers conclus par l’entreprise avec des groupes armés, dont l’État islamique, pour maintenir son activité en Syrie, soulevant des questions majeures sur la responsabilité de ses dirigeants et le rôle des autorités françaises face aux liens entre intérêts économiques, sécurité et financement du terrorisme.",
        image: "images/articles/amri.jpeg",
        lien: "https://media.licdn.com/dms/document/media/v2/D4D1FAQEvYrrlGZkA3A/feedshare-document-sanitized-pdf/B4DZwPS3iUHYA8-/0/1769783133767?e=1797163200&v=beta&t=8xjMqdRc548DtJtikZX3dW1bkSbeT1jnwwoTPRCmLWc",
        abonnes: false
      },

  {
        titre: "« Pour que cette guerre ne devienne pas une guerre civile » : la fin du Rojava",
        date: "2026-01-01",
        media: "Université Jean-Moulin Lyon 3 / La Balise diplomatique n°44",
        description: "En janvier 2026, la reprise en main du territoire kurde par le gouvernement syrien et l’accord d’intégration des Forces démocratiques syriennes marquent la fin du projet autonome du Rojava, révélant l’abandon des Kurdes par leurs alliés occidentaux et les limites des promesses d’inclusion du nouveau régime, au profit d’une Syrie centralisée où persistent les tensions communautaires et les risques de nouvelles violences.",
        image: "images/articles/amri.jpeg",
        lien: "https://media.licdn.com/dms/document/media/v2/D4D1FAQEkLqLORKtIQQ/feedshare-document-sanitized-pdf/B4DZxMMt3zJEA8-/0/1770804931351?e=1797163200&v=beta&t=rHtp_RrUYRANXgMBvupo6PFp6EDEemL-YICRWjVaDzw",
        abonnes: false
      },
  {
        titre: "Irak 2025 : changement de main ?",
        date: "2025-11-01",
        media: "Université Jean-Moulin Lyon 3 / La Balise diplomatique n°42",
        description: "En novembre 2025, les élections législatives irakiennes de 2025, marquées par une forte hausse de la participation mais aussi par la défiance envers la classe politique, ouvrent une période d’incertitude gouvernementale et de recomposition des influences régionales, offrant aux États-Unis une occasion de renforcer leur présence face à l’affaiblissement de l’Iran.",
        image: "images/articles/amri.jpeg",
        lien: "https://media.licdn.com/dms/document/media/v2/D561FAQGv8ob98eixLg/feedshare-document-sanitized-pdf/B56ZsN718yG4A8-/0/1765465354120?e=1797159600&v=beta&t=BujLFNXss5Ttf8z6OCW93o61I86Rn0uHvqVANt3004A",
        abonnes: false
      },
  {
        titre: "Syrie post-Assad : tourner la page grâce aux premières législatives ?",
        date: "2025-10-01",
        media: "Université Jean-Moulin Lyon 3 / La Balise diplomatique n°41",
        description: "En octobre 2025, les premières élections législatives de la Syrie post-Assad marquent une rupture symbolique avec l’ancien régime, mais leur caractère indirect, la concentration du pouvoir présidentiel et la faible représentation des femmes et des minorités révèlent les fragilités d’une transition démocratique encore incertaine.",
        image: "images/articles/amri.jpeg",
        lien: "https://media.licdn.com/dms/document/media/v2/D4E1FAQF4_mtuoAGyvA/feedshare-document-url-metadata-scrapper-pdf/B4EZqcPgXmIUA0-/0/1763557940146?e=1797159600&v=beta&t=hKvwKo5Hkq_A1JHccTPMb8NUBPDKUks7aCsyWHamzgE",
        abonnes: false
      },
  {
        titre: "Sparte ou la diplomatie : quelles avancées dans la reconnaissance de l'État palestinien",
        date: "2025-09-01",
        media: "Université Jean-Moulin Lyon 3 / La Balise diplomatique n°40",
        description: "En septembre 2025, face à l’enlisement du conflit israélo-palestinien, l’article analyse les limites de la diplomatie internationale, les avancées dans la reconnaissance de l’État palestinien et les difficultés à transformer ces initiatives symboliques en actions concrètes pour parvenir à une paix durable.",
        image: "images/articles/amri.jpeg",
        lien: "https://media.licdn.com/dms/document/media/v2/D4E1FAQFHbuL_plPN2g/feedshare-document-sanitized-pdf/B4EZnm3su1HcA8-/0/1760515007353?e=1797159600&v=beta&t=Vn7qv2Mv47jedyJ0y2d16VW4X-FA0TQut_FsRgOjATI",
        abonnes: false
      },
  {
        titre: "Paix internationale, guerre intérieure : les défis du Liban",
        date: "2025-07-01",
        media: "Université Jean-Moulin Lyon 3 / La Balise diplomatique n°39",
        description: "La prolongation du mandat de la FINUL et le projet de désarmement du Hezbollah illustrent la volonté du gouvernement libanais de reprendre le contrôle de la sécurité nationale, mais suscitent de fortes tensions internes et des oppositions étrangères qui fragilisent davantage la stabilité du pays et font craindre un risque de conflit civil.",
        image: "images/articles/amri.jpeg",
        lien: "https://media.licdn.com/dms/document/media/v2/D4E1FAQGzNRlMRL249w/feedshare-document-sanitized-pdf/B4EZlxRh6uHIA8-/0/1758542049793?e=1797159600&v=beta&t=sFt2JY4ZrwHHuQ2L702iyemaA34JV0TljNY_af6ZkeY",
        abonnes: false
      },
  {
        titre: "La levée progressive des sanctions de l'ère d'Assad",
        date: "2025-05-01",
        media: "Université Jean-Moulin Lyon 3 / La Balise diplomatique n°37",
        description: "En mai 2025, la levée des sanctions économiques contre la Syrie après la chute du régime de Bachar el-Assad ouvre des perspectives de reconstruction et d’investissements internationaux, mais reste confrontée à l’instabilité politique, aux enjeux sécuritaires et à la fragilité des nouvelles autorités.",
        image: "images/articles/amri.jpeg",
        lien: "https://media.licdn.com/dms/document/media/v2/D4E1FAQHOwUCVxrMfsw/feedshare-document-sanitized-pdf/B4EZerMj6nGcA8-/0/1750923963218?e=1797159600&v=beta&t=JoQ32msIYAgT_hJgzAHuZkMiw_t9Z-ViltshAALA1hc",
        abonnes: false
      },
  {
        titre: "Istanbul. État de santé de la démocratie turque",
        date: "2025-04-01",
        media: "Université Jean-Moulin Lyon 3 / La Balise diplomatique n°36",
        description: "En avril 2025, l’emprisonnement du maire d’Istanbul Ekrem İmamoğlu et la répression des manifestations illustrent les dérives autoritaires d’Erdoğan, qui cherche à écarter son principal opposant politique et à préserver son pouvoir face à la contestation démocratique.",
        image: "images/articles/amri.jpeg",
        lien: "https://media.licdn.com/dms/document/media/v2/D4E1FAQGeQGbFOI8kAA/feedshare-document-sanitized-pdf/B4EZcdsQ5jHQAE-/0/1753265528021?e=1797159600&v=beta&t=RQ5txh_1DbBSu6dfBGxjIyqVz1ZS1tG1GGqHb7ZgXWM",
        abonnes: false
      },
  {
        titre: "Le prix de l'information : être reporter à Gaza",
        date: "2025-03-01",
        media: "Université Jean-Moulin Lyon 3 / La Balise diplomatique n°35",
        description: "En mars 2025, la mort du journaliste palestinien Hossam Shabat illustre les dangers auxquels sont exposés les reporters à Gaza, où les attaques contre la presse menacent la liberté d’informer et la transmission de la vérité sur le conflit.",
        image: "images/articles/amri.jpeg",
        lien: "https://media.licdn.com/dms/document/media/v2/D4E1FAQGm58In_qCRaQ/feedshare-document-url-metadata-scrapper-pdf/B4EZYzpfU6GgA0-/0/1744623247820?e=1797156000&v=beta&t=Asog_NS5hVw4IvaRVjT35ihYEc2W5xmK92-3fbozDuY",
        abonnes: false
      },
  {
        titre: "Hostages, humanitarian aid and the stalled peace process in Gaza",
        date: "2025-02-01",
        media: "Université Jean-Moulin Lyon 3 / La Balise diplomatique n°34",
        description: "Édition en anglais. En février 2025, malgré l’accord de cessez-le-feu entre Israël et le Hamas, la libération des otages et des prisonniers palestiniens progresse difficilement, tandis que la crise humanitaire à Gaza et les tensions persistantes fragilisent les perspectives d’une paix durable.",
        image: "images/articles/amri.jpeg",
        lien: "https://media.licdn.com/dms/document/media/v2/D4E1FAQGN_DiUlrd8tA/feedshare-document-url-metadata-scrapper-pdf/B4EZX2uFQOH0A0-/0/1743601054987?e=1797156000&v=beta&t=yXPzNom5H8WdbRUfms-Z9B0NW7_zLhtDg4YSdAfTvuM",
        abonnes: false
      },
  {
        titre: "Le Groenland : un bien négociable ?",
        date: "Janvier 2025",
        media: "Université Jean-Moulin Lyon 3 / La Balise diplomatique n°33",
        description: "En janvier 2025, les ambitions de Donald Trump sur le Groenland s’expliquent par ses richesses naturelles et sa position stratégique dans l’Arctique, provoquant des tensions diplomatiques avec le Danemark et soulevant des enjeux de souveraineté et de sécurité pour l’Europe.",
        image: "images/articles/amri.jpeg",
        lien: "https://media.licdn.com/dms/document/media/v2/D4E1FAQGosYEDp13ROQ/feedshare-document-sanitized-pdf/B4EZg4XGHYHgAI-/0/1753292235651?e=1797098400&v=beta&t=Q22Rm4ia40I3kfeRgRkxpmnFM5yofasqIpCDdXFQ5zk",
        abonnes: false
      },
  {
        titre: "Le nucléaire iranien, effet de séisme",
        date: "Octobre 2024",
        media: "Université Jean-Moulin Lyon 3 / La Balise diplomatique n°32",
        description: "En octobre 2024, face aux tensions croissantes avec Israël et aux menaces pesant sur sa sécurité, l’Iran cherche à renforcer ses capacités nucléaires, faisant craindre une escalade militaire et un bouleversement des équilibres géopolitiques au Moyen-Orient.",
        image: "images/articles/amri.jpeg",
        lien: "https://media.licdn.com/dms/document/media/v2/D4E1FAQEJG_PdPChBOg/feedshare-document-url-metadata-scrapper-pdf/feedshare-document-url-metadata-scrapper-pdf/0/1731446554089?e=1797094800&v=beta&t=rYHbRiucSueYpkeJWfkrdN_9As0cQxQZyS-Eu9R76EQ",
        abonnes: false
      }
    ]
  },

  /* --- Épisodes de podcast --- */
  podcast: {
    titre: "Épisodes de podcast",
    menu: "Podcasts",
    intro: "Les épisodes que j'ai écrits, animés ou réalisés.",
    affichageInitial: 6,
    items: [
      {
        titre: "Le focus balisé - épisode 3",
        date: "2026-05-08",
        media: "Diplo'docus",
       description: "Le cinéma est le reflet de notre société et du monde qui nous entoure. Selon le point de vue, la représentation diffère et le réalisme de l’évènement représenté peut se perdre. À travers l’exemple d’œuvres cinématographiques autant américaines que vietnamiennes, cet épisode retrace la représentation que ces deux pays ont fait de la guerre du Vietnam entre instrumentalisation politique et ouverture mémorielle.",
        image: "images/articles/diplo.webp",
        lien: "https://open.spotify.com/episode/5GXoTBMhEkQktJtxSFbXwC?si=ikq8cHuzS5Wzgs624PyRbw",
        abonnes: false
      },
  {
        titre: "Le focus balisé - épisode 2",
        date: "2025-12-15",
        media: "Diplo'docus",
       description: "Au cours de l’histoire des Jeux olympiques, le boycott s’est imposé comme une arme politique privilégiée pour exprimer des revendications et ostraciser symboliquement une nation. Cet épisode retrace ses succès et ses échecs, de la première édition en Grèce en 1896 à l’édition en Chine en 2022, en passant par les éditions de 1936 en Allemagne nazie, de 1976 à Montréal et de 2014 en Russie.",
        image: "images/articles/diplo.webp",
        lien: "https://open.spotify.com/episode/31lAd2VQgFlAW8m3aVE6NU?si=xCTW-vlGRtqwDgdvScuUNQ",
        abonnes: false
      },
{
        titre: "Le focus balisé - épisode 1",
        date: "2025-03-25",
        media: "Diplo'docus",
        description: "Au cœur du trafic international de cocaïne, un trafiquant commence un long périple, depuis les plantations de coca en Colombie jusqu’aux côtes européennes, en passant par les routes sinueuses de l’Afrique de l’Ouest.",
        image: "images/articles/diplo.webp",
        lien: "https://open.spotify.com/episode/1stmB8uyjDaWkZMAMhhnEv?si=ZJ7ZtokhSG2zfqoD07DQsg",
        abonnes: false
      }
    ]
  },
  /* --- Vidéos documentaires · projets personnels --- */
  documentaire: {
    titre: "Récits et documentaire",
    menu: "Projets personnels",
    intro: "Mes projets personnels : des histoires singulières, des expériences humaines et des récits racontés en images.",
    affichageInitial: 6,
    items: [
      {
        titre: "Mamie Geneviève, par ceux qui l'aiment",
        date: "2025-10-13",
        media: "Projet personnel",
        description: "À l'occasion des 80 ans de ma grand-mère, j'ai souhaité pousser le projet du classique diaporama photo plus loin : plus que montrer le passé, il fallait le raconter. Sans aucune expérience du format, simplement le besoin de partager, créer une capsule temporelle et, à notre façon, se dire  « Je t'aime ». ",
        image: "images/articles/mamie.jpg.png",
        lien: "https://youtu.be/W2N0jOpmiEA?si=bgH6gF01qlsGVPTl",
        abonnes: false
      },
{
        titre: "Al-Quds",
        date: "2024-07-16",
        media: "Projet personnel",
        description: "The Reves Center's Micro-storytelling Workshops are for W&M students who have a story to tell about traveling internationally and who want to learn to tell their non-fiction story creatively and succinctly (~500 words). Storytellers receive coaching from Reves Center staff and the Studio for Teaching and Learning Innovation",
        image: "images/articles/wm.png",
        lien: "https://youtu.be/VrELAFA8scM?si=pA5w4JEfNZxbcemX",
        abonnes: false
      }
    ]
  },
  /* ---------- 5. CONTACTS (pied de page) ---------- */
  contact: {
    titre: "Vous aimez mon profil ?",
    texte: "Parlons de votre prochain sujet, ou de mon arrivée dans votre rédaction.",
    telephone: "06 40 46 41 11",
    email: "jade.czac@gmail.com",
    linkedin: "www.linkedin.com/in/jade-cayzac-08b426267"
  },

  /* ---------- 6. RÉFÉRENCEMENT (aperçu quand tu partages le lien) ---------- */
  siteTitre: "Prénom Nom · Journaliste",
  siteDescription: "Portfolio de Prénom Nom, journaliste : articles, vidéos web, articles de revue universitaires et podcasts."
};