/* =====================================================================
   L'AMagie — Catalogue professionnel (Espace libraires)
   Source unique de la page /libraires  (V1 — option B : fichier autonome).

   COMMENT AJOUTER UN OUVRAGE
   1. Copier un bloc { ... } dans OEUVRES_LIBRAIRES, en changer les valeurs.
   2. L'ISBN papier (13 chiffres, sans tiret) sert d'identifiant ET d'ancre :
      https://www.l-amagie.art/libraires#<ISBN>
   3. Déposer la couverture dans lamagie/images/ et renseigner "couverture".
   4. Un champ inconnu reste à null : il n'est alors pas affiché.
   5. Ne mettre "verification.statut" à "confirme" qu'après confirmation
      écrite du référencement (Dilicom/Électre) et de la commande (SODIS).

   CATÉGORIES (filtres et ancres de campagne) :
   jeunesse · romans-albums · animaux-nature · poesie · anglais · nouveautes
   ===================================================================== */

window.CATALOGUE_LIBRAIRES = {

  /* Catalogue PDF : renseigner l'URL (ex. "/assets/catalogue-lamagie.pdf")
     pour faire apparaître le bouton de téléchargement. null = rien d'affiché. */
  cataloguePdf: null,

  derniereMiseAJour: "2026-12-17",

  oeuvres: [

    {
      id: "9791098116926",
      isbn: "9791098116926",
      titre: { fr: "Le serment de la lionne", en: "Le serment de la lionne" },
      sousTitre: { fr: "Valrêve, le refuge des animaux libres", en: "Valrêve, the sanctuary of free animals" },
      auteur: "Anouk Journo",
      illustrateur: null,
      collection: { fr: "Valrêve, le refuge des animaux libres", en: "Valrêve, the sanctuary of free animals" },
      tome: 1,
      resume: {
        fr: "En Normandie, le refuge de Valrêve accueille des animaux sauvages marqués par la souffrance et l'enfermement. Le vétérinaire Antoine Beaucaire s'y installe avec ses enfants, Izia et Jawau, dont le regard sur le monde va changer. Un roman inspiré de faits réels, sur la protection animale et la puissance du lien.",
        en: "In Normandy, the Valrêve sanctuary takes in wild animals scarred by suffering and captivity. Vet Antoine Beaucaire moves there with his children, Izia and Jawau, and their view of the world is about to change. A novel inspired by real events about animal protection and the power of bonds."
      },
      publicConseille: null,
      langue: "fr",
      pages: 332,
      format: "Couverture souple",
      prix: 16.90,
      couverture: "images/libraires/9791098116926.jpg",
      categories: ["jeunesse", "romans-albums", "animaux-nature"],
      fichePublique: "/collection-jeunesse",
      distribution: "BoD (réseau SODIS)",
      verification: { statut: "a-confirmer", date: null }
    },

    {
      id: "9791098116957",
      isbn: "9791098116957",
      titre: { fr: "Le rêve sauvage", en: "Le rêve sauvage" },
      sousTitre: { fr: "Valrêve, le refuge des animaux libres", en: "Valrêve, the sanctuary of free animals" },
      auteur: "Anouk Journo",
      illustrateur: null,
      collection: { fr: "Valrêve, le refuge des animaux libres", en: "Valrêve, the sanctuary of free animals" },
      tome: 2,
      resume: {
        fr: "Au cœur de Valrêve, un refuge où lions, éléphants et autres animaux sauvages vivent libres et protégés.",
        en: "At the heart of Valrêve, a sanctuary where lions, elephants and other wild animals live free and protected."
      },
      publicConseille: null,
      langue: "fr",
      pages: 330,
      format: null,
      prix: 16.90,
      couverture: "images/libraires/9791098116957.jpg",
      categories: ["jeunesse", "romans-albums", "animaux-nature"],
      fichePublique: "/collection-jeunesse",
      distribution: "BoD (réseau SODIS)",
      verification: { statut: "a-confirmer", date: null }
    },

    {
      id: "9782489653021",
      isbn: "9782489653021",
      titre: { fr: "Les Vers magiques", en: "Les Vers magiques" },
      sousTitre: null,
      auteur: "Anouk Journo",
      illustrateur: null,
      collection: { fr: "Orionis", en: "Orionis" },
      tome: null,
      resume: {
        fr: "La veille de l'opération du cœur de sa petite sœur, le beagle Truffe disparaît. Nino, 11 ans, part à sa recherche et découvre Orionis, un monde où les arbres bougent et où les chiens parlent. Sa seule arme : les mots.",
        en: "The day before his little sister's heart operation, Truffe the beagle disappears. Eleven-year-old Nino sets out to find him and discovers Orionis, a world where trees move and dogs talk. His only weapon: words."
      },
      publicConseille: { fr: "Dès 9 ans", en: "Ages 9 and up" },
      langue: "fr",
      pages: 118,
      format: null,
      prix: 12.00,
      couverture: "images/libraires/9782489653021.jpg",
      categories: ["jeunesse", "romans-albums", "animaux-nature"],
      fichePublique: "/collection-jeunesse",
      distribution: "BoD (réseau SODIS)",
      verification: { statut: "a-confirmer", date: null }
    },

    {
      id: "9782959874642",
      isbn: "9782959874642",
      titre: { fr: "Strass et Stress", en: "Strass et Stress" },
      sousTitre: { fr: "La mode, Londres et moi. Tome 1", en: "Fashion, London and me. Book 1" },
      auteur: "Anouk Journo",
      illustrateur: null,
      collection: { fr: "La mode, Londres et moi", en: "Fashion, London and me" },
      tome: 1,
      resume: {
        fr: "Passionnée de mode, Jade, 18 ans, intègre une prestigieuse école de stylisme à Londres. Elle s'installe avec son chat Didon, en colocation avec Cara, graphiste, et Sienna, mannequin. Engagée dans le mouvement « trashion » (la mode, mais pas à n'importe quel prix), elle crée et se démène, sans se douter de l'affreuse trahison qui l'attend. Tome 1 d'une trilogie inspirée de faits réels.",
        en: "Fashion-mad Jade, 18, joins a prestigious fashion school in London. She moves in with her cat Didon and flatmates Cara, a graphic designer, and Sienna, a model. Committed to the “trashion” movement (fashion, but not at any price), she creates and strives, never suspecting the dreadful betrayal awaiting her. Book 1 of a trilogy inspired by real events."
      },
      publicConseille: { fr: "Dès 13 ans", en: "Ages 13 and up" },
      langue: "fr",
      pages: 444,
      format: "Couverture souple",
      prix: 20.00,
      couverture: "images/libraires/9782959874642.jpg",
      categories: ["jeunesse", "romans-albums"],
      fichePublique: "/collection-jeunesse",
      distribution: "BoD (réseau SODIS)",
      verification: { statut: "a-confirmer", date: null }
    },

    {
      id: "9791098117039",
      isbn: "9791098117039",
      titre: { fr: "Le chat qui n'avait pas de nom", en: "Le chat qui n'avait pas de nom" },
      sousTitre: null,
      auteur: "Anouk Journo",
      illustrateur: "Meichelus",
      collection: { fr: "Amis-Mots", en: "Amis-Mots" },
      tome: 1,
      resume: {
        fr: "Une histoire vraie : un grand chat noir, seul dans un village, découvre ce que c'est qu'être aimé grâce à deux enfants.",
        en: "A true story: a big black cat, alone in a village, discovers what it means to be loved, thanks to two children."
      },
      publicConseille: null,
      langue: "fr",
      pages: 36,
      format: null,
      prix: 12.00,
      couverture: "images/libraires/9791098117039.jpg",
      categories: ["jeunesse", "romans-albums", "animaux-nature"],
      fichePublique: "/collection-jeunesse",
      distribution: "BoD (réseau SODIS)",
      verification: { statut: "a-confirmer", date: null }
    },

    {
      id: "9782959874635",
      isbn: "9782959874635",
      titre: { fr: "L'Âme en selle", en: "L'Âme en selle" },
      sousTitre: null,
      auteur: "Anouk Journo & Meichelus",
      illustrateur: null,
      collection: { fr: "De la Lune à la Plume", en: "From the Moon to the Quill" },
      tome: 1,
      resume: {
        fr: "Poèmes et illustrations nés de voyages en caravane avec un chien et un chat : une ode à la nature et aux petites choses simples.",
        en: "Poems and illustrations born of caravan journeys with a dog and a cat: an ode to nature and to life's small, simple things."
      },
      publicConseille: null,
      langue: "fr",
      pages: 78,
      format: null,
      prix: 12.00,
      couverture: "images/libraires/9782959874635.jpg",
      categories: ["poesie", "animaux-nature"],
      fichePublique: "/poesie",
      distribution: "BoD (réseau SODIS)",
      verification: { statut: "a-confirmer", date: null }
    },

    {
      id: "9782959874673",
      isbn: "9782959874673",
      titre: { fr: "Où es passé l'Ô d'Hautpoul ?", en: "Où es passé l'Ô d'Hautpoul ?" },
      sousTitre: null,
      auteur: "Anouk Journo & Meichelus",
      illustrateur: null,
      collection: { fr: "De la Lune à la Plume", en: "From the Moon to the Quill" },
      tome: 3,
      resume: {
        fr: "Recueil de poésie entre enquête douce, fable rurale et chronique tendre : Hautpoul est devenu Félines-Minervois, et une lettre manquante, l'Ô, devient le fil rouge d'un territoire en quête de sens. Bêtes rescapées, personnages attachants, enfants qui observent et questionnent.",
        en: "A poetry collection halfway between a gentle investigation, a rural fable and a tender chronicle: Hautpoul has become Félines-Minervois, and a missing letter, the Ô, becomes the common thread of a territory searching for meaning. Rescued animals, endearing characters, and children who observe and question."
      },
      publicConseille: null,
      langue: "fr",
      pages: 82,
      format: null,
      prix: 17.00,
      couverture: "images/libraires/9782959874673.jpg",
      categories: ["poesie"],
      fichePublique: "/poesie",
      distribution: "BoD (réseau SODIS)",
      verification: { statut: "a-confirmer", date: null }
    },

    {
      id: "9782959874659",
      isbn: "9782959874659",
      titre: { fr: "Riding Soul", en: "Riding Soul" },
      sousTitre: null,
      auteur: "Anouk Journo & Meichelus",
      illustrateur: null,
      collection: { fr: "De la Lune à la Plume", en: "From the Moon to the Quill" },
      tome: 4,
      resume: {
        fr: "Poésie illustrée en anglais, nourrie des voyages en caravane avec un chien et un chat : une ode à la nature et aux rencontres simples.",
        en: "Illustrated poetry in English, drawn from caravan journeys with a dog and a cat: an ode to nature and to simple encounters."
      },
      publicConseille: null,
      langue: "en",
      pages: 78,
      format: null,
      prix: 17.00,
      couverture: "images/libraires/9782959874659.jpg",
      categories: ["poesie", "animaux-nature", "anglais"],
      fichePublique: "/poesie",
      distribution: "BoD (réseau SODIS)",
      verification: { statut: "a-confirmer", date: null }
    },

    {
      id: "9782959874666",
      isbn: "9782959874666",
      titre: { fr: "Mots en aparté", en: "Mots en aparté" },
      sousTitre: null,
      auteur: "Michel Bonnin",
      illustrateur: null,
      collection: { fr: "De la Lune à la Plume", en: "From the Moon to the Quill" },
      tome: 5,
      resume: {
        fr: "Un regard sensible sur le monde qui nous entoure : dans le vent d’automne, la valse d’une feuille tourmente le ciel. Poésie et peinture avancent dans un même souffle, au rythme de la nature et de la mémoire.",
        en: "A sensitive look at the world around us: in the autumn wind, the waltz of a leaf stirs the sky. Poetry and painting move in a single breath, to the rhythm of nature and memory."
      },
      publicConseille: null,
      langue: "fr",
      pages: 62,
      format: "Couverture souple",
      prix: 17.00,
      couverture: "images/libraires/9782959874666.jpg",
      categories: ["poesie"],
      fichePublique: "/poesie",
      distribution: "BoD (réseau SODIS)",
      verification: { statut: "a-confirmer", date: null }
    },

    {
      id: "9782959874697",
      isbn: "9782959874697",
      titre: { fr: "Abécédaire des étoiles", en: "Abécédaire des étoiles" },
      sousTitre: null,
      auteur: "Anouk Journo & Meichelus",
      illustrateur: null,
      collection: { fr: "De la Lune à la Plume", en: "From the Moon to the Quill" },
      tome: 6,
      resume: {
        fr: "Poésie illustrée à quatre mains, un « chant d'élévation intime » pour se dépasser et gagner en conscience.",
        en: "Illustrated poetry written by two hands, an \u201cintimate song of elevation\u201d about going beyond oneself and gaining awareness."
      },
      publicConseille: null,
      langue: "fr",
      pages: 102,
      format: null,
      prix: 17.00,
      couverture: "images/libraires/9782959874697.jpg",
      categories: ["poesie"],
      fichePublique: "/poesie",
      distribution: "BoD (réseau SODIS)",
      verification: { statut: "a-confirmer", date: null }
    },

    {
      id: "9791098116988",
      isbn: "9791098116988",
      titre: { fr: "Lucide", en: "Lucide" },
      sousTitre: null,
      auteur: "Meichelus & Anouk Journo",
      illustrateur: null,
      collection: { fr: "De la Lune à la Plume", en: "From the Moon to the Quill" },
      tome: 7,
      resume: {
        fr: "Une traversée des grandes traditions (catharisme, gnose, bouddhisme, kabbale) pour interroger ce que signifie rester lucide sans se durcir, résister sans juger, puis des textes plus intimes : le désir, l'amour, la rupture. Des poèmes tournés vers le vivant, avec les illustrations de Meichelus (graphite, aquarelle, encre).",
        en: "A crossing of the great traditions (Catharism, Gnosticism, Buddhism, Kabbalah) asking what it means to stay lucid without hardening and to resist without judging, followed by more intimate texts on desire, love and separation. Poems turned towards the living world, with illustrations by Meichelus (graphite, watercolour, ink)."
      },
      publicConseille: null,
      langue: "fr",
      pages: 116,
      format: "21 × 21 cm",
      prix: 17.00,
      couverture: "images/libraires/9791098116988.jpg",
      categories: ["poesie"],
      fichePublique: "/poesie",
      distribution: "BoD (réseau SODIS)",
      verification: { statut: "a-confirmer", date: null }
    },

    {
      id: "9782489653014",
      isbn: "9782489653014",
      titre: { fr: "Roseaux", en: "Roseaux" },
      sousTitre: null,
      auteur: "Anouk Journo & Meichelus",
      illustrateur: null,
      collection: { fr: "De la Lune à la Plume", en: "From the Moon to the Quill" },
      tome: 8,
      resume: {
        fr: "Poésie illustrée sur la nature et les animaux, avec un carnet de voyage poétique au Yukon.",
        en: "Illustrated poetry about nature and animals, including a poetic travel journal from the Yukon."
      },
      publicConseille: null,
      langue: "fr",
      pages: 124,
      format: null,
      prix: 15.00,
      couverture: "images/libraires/9782489653014.jpg",
      categories: ["poesie", "nouveautes"],
      fichePublique: "/poesie",
      distribution: "BoD (réseau SODIS)",
      verification: { statut: "a-confirmer", date: null }
    },

    {
      id: "9782959874680",
      isbn: "9782959874680",
      titre: { fr: "Mort en prison", en: "Mort en prison" },
      sousTitre: null,
      auteur: "Jean-Pierre Montaron",
      illustrateur: null,
      collection: { fr: "Immersion", en: "Immersion" },
      tome: 1,
      resume: {
        fr: "Jour de rentrée à la prison de Fleury-Mérogis : le narrateur prépare de jeunes détenus au brevet des collèges. Peu à peu, il sent que quelque chose ne tourne pas rond, jusqu’au jour où un collègue est retrouvé mort dans sa classe. Un roman inspiré en partie de faits réels.",
        en: "First day of term at Fleury-Mérogis prison: the narrator is preparing young inmates for their school-leaving exam. Little by little he senses that something is wrong, until a colleague is found dead in his classroom. A novel partly inspired by real events."
      },
      publicConseille: null,
      langue: "fr",
      pages: 102,
      format: "Couverture souple",
      prix: 12.00,
      couverture: "images/libraires/9782959874680.jpg",
      categories: ["temoignages"],
      fichePublique: "/collection-immersion",
      distribution: "BoD (réseau SODIS)",
      verification: { statut: "a-confirmer", date: null }
    },

    {
      id: "9791098117091",
      isbn: "9791098117091",
      titre: { fr: "La Baraka", en: "La Baraka" },
      sousTitre: null,
      auteur: "Olivier Julien",
      illustrateur: null,
      collection: { fr: "Raconter le monde", en: "Telling the world" },
      tome: 3,
      resume: {
        fr: "Mars 2020 : Olivier Julien apprend qu’il est atteint d’un cancer du rein de stade IV. Six années de combat, de rechutes et d’espoirs, portées par l’amour des siens et des rencontres extraordinaires. Un témoignage lumineux sur la maladie, et surtout sur la vie.",
        en: "March 2020: Olivier Julien learns he has stage IV kidney cancer. Six years of struggle, relapses and hope, carried by the love of his family and by extraordinary encounters. A luminous testimony about illness, and above all about life."
      },
      publicConseille: null,
      langue: "fr",
      pages: 134,
      format: "Couverture souple",
      prix: 14.90,
      couverture: "images/libraires/9791098117091.jpg",
      categories: ["temoignages", "nouveautes"],
      fichePublique: "/collection-raconter-le-monde",
      distribution: "BoD (réseau SODIS)",
      verification: { statut: "a-confirmer", date: null }
    }

  ]
};
