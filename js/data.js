/* =========================================================
   DONNÉES DU PORTFOLIO — AYMERICK ALGUACIL
   Modifiez ce fichier pour mettre à jour vos projets,
   photos ou expériences, puis faites `git push`.
   ========================================================= */

const PORTFOLIO_DATA = {
  filters: [
    { id: "all", label: "Tous" },
    { id: "STM32 & Embarqué", label: "STM32 & Embarqué" },
    { id: "KiCad & Hardware", label: "KiCad & Hardware" },
    { id: "Concevoir", label: "Concevoir" },
    { id: "Vérifier", label: "Vérifier" },
    { id: "Projets Persos", label: "Projets Persos" }
  ],

  projects: [
    {
      id: "carte-bus-can",
      bgTheme: "electronics",
      title: "Carte de Commande Moteur DC pilotée par Bus CAN",
      semester: "SAÉ S3 · BUT 2",
      status: "En cours",
      statusType: "wip",
      summary: "Conception d'un shield matériel pour STM32 NUCLEO-F303RE intégrant driver moteur, Bus CAN 2.0A (125 kb/s), protections, mesure I/V et firmware C.",
      context: "Projet phare de deuxième année (SAÉ S3) visant à concevoir, fabriquer et valider une carte de commande de moteur à courant continu pilotée par un bus de terrain industriel CAN 2.0A.",
      highlights: [
        "Architecture matérielle & CAO sous KiCad : shield pour STM32 NUCLEO-F303RE (6,8–12,6 V ; 3 A crête) et génération du dossier de fabrication.",
        "Intégration d'un driver moteur PWM, d'un transceiver Bus CAN 2.0A (125 kb/s), des protections électriques, de la mesure courant/tension et d'une interface codeur incrémental.",
        "Assemblage par soudure CMS et traversante, suivi d'une procédure complète de validation matérielle (tests de courts-circuits, blocs fonctionnels, trames CAN, limitation courant).",
        "Développement embarqué en langage C avec interface de supervision UART / USB-CDC sur terminal VT100."
      ],
      tools: ["STM32 NUCLEO-F303RE", "KiCad", "Bus CAN 2.0A", "Langage C", "STM32CubeIDE", "Soudure CMS", "UART / VT100", "Oscilloscope"],
      categories: ["STM32 & Embarqué", "KiCad & Hardware", "Concevoir"],
      butMacro: "Concevoir",
      referentiel: {
        competence: "Compétence 1 — Concevoir : Concevoir la partie GEII d'un système",
        note: "SAÉ S3 en cours de réalisation (alignement sur les attendus de conception matérielle et dossiers de fabrication).",
        acs: [
          { code: "AC11.01", label: "Produire une analyse fonctionnelle d'un système simple." },
          { code: "AC11.02", label: "Réaliser un prototype pour des solutions techniques matérielles et/ou logicielles." },
          { code: "AC11.03", label: "Rédiger un dossier de fabrication à partir d'un dossier de conception." }
        ]
      },
      images: [
        { src: "assets/projets/shield-moteur-pcb.jpg", caption: "Rendu 3D KiCad du shield moteur DC avec composants CMS et traversants" }
      ]
    },
    {
      id: "voiture-rc-4x4",
      bgTheme: "electronics",
      title: "Voiture RC 4 Roues Motrices Connectée",
      semester: "Projet Tutoré S3 · BUT 2",
      status: "En cours",
      statusType: "wip",
      summary: "Responsable de la partie électronique d'un véhicule RC 4×4 (équipe de 4) : architecture double STM32, puissance PWM, Bluetooth/RF et châssis aluminium.",
      context: "Projet tutoré collectif (équipe de 4 étudiants) portant sur la conception d'une voiture radiocommandée 4 roues motrices sur châssis aluminium. Je pilote intégralement la chaîne électronique et matérielle.",
      highlights: [
        "Définition de l'architecture fonctionnelle et schématique complète (répartition de l'énergie, protections, découplage).",
        "Intégration de deux microcontrôleurs STM32 pour séparer la commande moteurs (PWM / drivers de puissance) et la télémétrie/connectivité.",
        "Mise en place des liaisons de commande sans fil (Bluetooth et manette radiofréquence) via les bus UART et SPI.",
        "Coordination étroite entre les contraintes mécaniques du châssis aluminium et l'intégration des cartes électroniques."
      ],
      tools: ["STM32", "Driver Moteur (PWM)", "Bluetooth", "Radiofréquence (RF)", "UART / SPI", "Schématique", "Électronique de puissance"],
      categories: ["STM32 & Embarqué", "KiCad & Hardware", "Concevoir"],
      butMacro: "Concevoir",
      referentiel: {
        competence: "Compétence 1 — Concevoir : Concevoir la partie GEII d'un système",
        note: "Projet tutoré S3 en cours : conception globale de l'architecture matérielle et embarquée.",
        acs: [
          { code: "AC11.01", label: "Produire une analyse fonctionnelle d'un système simple." },
          { code: "AC11.02", label: "Réaliser un prototype pour des solutions techniques matérielles et/ou logicielles." }
        ]
      },
      images: [
        { src: "assets/projets/voiture-rc-schema.svg", caption: "Synoptique de l'architecture électronique 4×4 (double STM32 & liaisons sans fil)" }
      ]
    },
    {
      id: "capteur-pt100",
      bgTheme: "electronics",
      title: "Capteur de Température PT100 & Carte Fille Jipada",
      semester: "Projet Tutoré S2 · BUT 1",
      status: "Validé",
      statusType: "done",
      summary: "Conception d'une carte fille de conditionnement analogique sous KiCad pour sonde PT100, interfacée sur carte Jipada (STM32) avec affichage LED.",
      context: "Réalisé en binôme : concevoir, router et fabriquer une carte fille permettant d'adapter la faible variation de tension d'une sonde de température PT100 en un signal exploitable par l'ADC d'un microcontrôleur STM32.",
      highlights: [
        "Étude et saisie de schéma sous KiCad : étage différentiel à amplificateurs opérationnels, filtrage et réglage de gain par potentiomètre.",
        "Routage PCB et génération du dossier de fabrication, puis soudure complète de la carte fille.",
        "Interfaçage sur le kit IUT Jipada (embarquant une Nucleo STM32F303K8), acquisition ADC sous STM32CubeIDE et affichage temps réel de la température sur la rampe de LEDs.",
        "Campagne de tests et calibration au multimètre et à l'oscilloscope."
      ],
      tools: ["KiCad", "STM32CubeIDE", "Carte Jipada", "Amplificateurs Opérationnels", "Sonde PT100", "Poste à souder", "Oscilloscope", "Multimètre"],
      categories: ["STM32 & Embarqué", "KiCad & Hardware", "Concevoir"],
      butMacro: "Concevoir",
      referentiel: {
        competence: "Compétence 1 — Concevoir : Concevoir la partie GEII d'un système",
        note: "Projet tutoré S2 validant la chaîne complète de la schématique au prototype fonctionnel.",
        acs: [
          { code: "AC11.01", label: "Produire une analyse fonctionnelle d'un système simple." },
          { code: "AC11.02", label: "Réaliser un prototype pour des solutions techniques matérielles et/ou logicielles." },
          { code: "AC11.03", label: "Rédiger un dossier de fabrication à partir d'un dossier de conception." }
        ]
      },
      images: [
        { src: "assets/projets/pt100-photo.jpg", caption: "Carte fille PT100 soudée et connectée au kit Jipada (IUT Montpellier-Sète)" },
        { src: "assets/projets/pt100-pcb.jpg", caption: "Routage PCB de la carte de conditionnement sous KiCad" },
        { src: "assets/projets/pt100-schema.png", caption: "Schéma électrique complet de l'étage d'amplification différentielle" },
        { src: "assets/projets/jipada.jpg", caption: "Vue détaillée de la carte support Jipada équipée de sa STM32F303K8" }
      ]
    },
    {
      id: "robots-suiveurs",
      bgTheme: "electronics",
      title: "Robots Suiveurs de Ligne (Analogique & Numérique)",
      semester: "SAÉ S2 · BUT 1",
      status: "Validé",
      statusType: "done",
      summary: "Deux lois de commande conçues sur la même base robotique : carte analogique encartable par capteurs IR (vidéo d'essais incluse), puis portage numérique en C sur STM32.",
      context: "Comparaison pratique de deux approches d'asservissement sur un robot mobile autonome devant suivre un tracé blanc au sol grâce à la réflexion infrarouge (réalisé en binôme).",
      highlights: [
        "Version Full Analogique : conception, routage et soudure d'une carte électronique encartable (transistors de puissance, CI de traitement et connecteur 8 broches) faisant varier la tension moteurs selon la réflexion infrarouge de la bande pour redresser automatiquement la trajectoire.",
        "Version Numérique : migration de la logique de suivi sur microcontrôleur STM32 Nucleo avec traitement logiciel en langage C.",
        "Tests dynamiques sur piste en virage (voir démonstration vidéo en fin de galerie), ajustement des seuils de détection et comparaison réactivité / précision."
      ],
      tools: ["Électronique analogique", "Capteurs Infrarouges (IR)", "Soudure PCB", "STM32 Nucleo", "Langage C", "Asservissement", "Oscilloscope"],
      categories: ["STM32 & Embarqué", "KiCad & Hardware", "Concevoir"],
      butMacro: "Concevoir",
      referentiel: {
        competence: "Compétence 1 — Concevoir : Concevoir la partie GEII d'un système",
        note: "SAÉ S2 couvrant la version analogique (AC11.01, AC11.02, AC11.03) et la version numérique embarquée (AC11.01, AC11.02).",
        acs: [
          { code: "AC11.01", label: "Produire une analyse fonctionnelle d'un système simple." },
          { code: "AC11.02", label: "Réaliser un prototype pour des solutions techniques matérielles et/ou logicielles." },
          { code: "AC11.03", label: "Rédiger un dossier de fabrication à partir d'un dossier de conception (version analogique)." }
        ]
      },
      images: [
        { type: "image", src: "assets/projets/robot-suiveur.jpg", caption: "Prototype du robot suiveur de ligne équipé de sa carte analogique sur piste" },
        { type: "image", src: "assets/projets/robot-suiveur-carte-composants.jpg", caption: "Face composants de la carte analogique de commande moteurs (transistors de puissance & CI — binôme Alguacil / Lopez)" },
        { type: "image", src: "assets/projets/robot-suiveur-carte-soudures.jpg", caption: "Face soudures et connecteur encartable 8 broches de la carte analogique" },
        { type: "video", src: "assets/projets/robot-suiveur-demo.mp4", poster: "assets/projets/robot-suiveur.jpg", caption: "Démonstration vidéo : suivi autonome de la ligne en virage sur piste" }
      ]
    },
    {
      id: "testeur-batterie",
      bgTheme: "electronics",
      title: "Testeur de Batterie Lithium-Ion",
      semester: "SAÉ S1 · BUT 1",
      status: "Validé",
      statusType: "done",
      summary: "Conception et routage PCB d'une carte fille indicatrice de charge Li-Ion à 3 LEDs (rouge, jaune, vert) avec seuils réglables, interfacée sur kit Jipada.",
      context: "Premier cycle complet de conception électronique en BUT 1 GEII (réalisé en binôme) : concevoir, router et assembler une carte fille capable d'indiquer le niveau de charge d'une batterie Lithium-Ion par seuils de tension.",
      highlights: [
        "Analyse fonctionnelle et dimensionnement de l'étage comparateur autour d'une référence de tension (VREF) pour piloter 3 LEDs d'état (rouge, jaune, verte) selon V_BATT.",
        "Saisie de schéma, placement des composants, routage PCB complet et rédaction du dossier de fabrication.",
        "Soudure traversante de la carte fille verte (potentiomètre de réglage, CI comparateur et LEDs) et interfaçage direct sur le kit IUT Jipada.",
        "Calibration des seuils de basculement et validation expérimentale au GBF, multimètre et oscilloscope."
      ],
      tools: ["KiCad", "Routage PCB", "Carte Jipada", "Dossier de fabrication", "Soudure traversante", "Électronique analogique", "GBF", "Oscilloscope"],
      categories: ["KiCad & Hardware", "Concevoir"],
      butMacro: "Concevoir",
      referentiel: {
        competence: "Compétence 1 — Concevoir : Concevoir la partie GEII d'un système",
        note: "SAÉ S1 validant les fondamentaux de conception, routage et fabrication PCB.",
        acs: [
          { code: "AC11.01", label: "Produire une analyse fonctionnelle d'un système simple." },
          { code: "AC11.02", label: "Réaliser un prototype pour des solutions techniques matérielles et/ou logicielles." },
          { code: "AC11.03", label: "Rédiger un dossier de fabrication à partir d'un dossier de conception." }
        ]
      },
      images: [
        { type: "image", src: "assets/projets/testeur-batterie-photo.jpg", caption: "Carte fille testeur de batterie (3 LEDs rouge/jaune/vert) soudée et connectée au kit Jipada (binôme Alguacil / Lopez)" },
        { type: "image", src: "assets/projets/testeur-batterie-pcb.jpg", caption: "Routage PCB du testeur de batterie (pistes V_BATT, VREF et seuils LEDs rouge, jaune et verte)" }
      ]
    },
    {
      id: "emulation-nfc",
      bgTheme: "electronics",
      title: "Émulation NFC (13,56 MHz) & Maintenance Hardware",
      semester: "Projet Personnel",
      status: "Atelier Perso",
      statusType: "perso",
      summary: "Expérimentation RF / émulation NFC 13,56 MHz sur Raspberry Pi Pico, couplée au diagnostic matériel et à la micro-soudure PCB hors cursus.",
      context: "Démarche personnelle d'auto-formation continue en systèmes embarqués, radiofréquence et réparation électronique au composant.",
      highlights: [
        "Mise en œuvre d'une émulation de tags NFC à 13,56 MHz sur microcontrôleur Raspberry Pi Pico.",
        "Exploration des protocoles sans contact, des trames RF et de la programmation bas niveau.",
        "Diagnostic matériel méthodique, recherche de pannes d'alimentation et interventions de soudure CMS / traversante sur cartes électroniques grand public."
      ],
      tools: ["Raspberry Pi Pico", "NFC (13,56 MHz)", "Radiofréquence (RF)", "Diagnostic matériel", "Soudure CMS / PCB", "Multimètre"],
      categories: ["STM32 & Embarqué", "KiCad & Hardware", "Projets Persos"],
      butMacro: "Initiative Personnelle",
      referentiel: null,
      images: [
        { src: "assets/projets/nfc-pico-schema.svg", caption: "Expérimentation radiofréquence 13,56 MHz et atelier hardware personnel" }
      ]
    },
    {
      id: "de-electronique",
      bgTheme: "electronics",
      title: "Analyse & Dépannage du Dé Électronique",
      semester: "SAÉ S1 · BUT 1",
      status: "Validé",
      statusType: "done",
      summary: "Rétro-ingénierie par blocs fonctionnels d'une carte numérique discrète, mesures E/S à l'oscilloscope, diagnostic de panne et réparation.",
      context: "Intervention de vérification et dépannage sur une carte de dé électronique à logique discrète et afficheur 7 segments.",
      highlights: [
        "Découpage structurel et analyse fonctionnelle de chaque bloc (horloge, compteur, décodage 7 segments).",
        "Application d'une procédure d'essais rigoureuse avec mesures des signaux d'entrées/sorties au GBF, multimètre et oscilloscope.",
        "Localisation précise du composant défaillant sur une carte en panne, rédaction du diagnostic et remise en état."
      ],
      tools: ["Oscilloscope", "GBF", "Multimètre", "Logique numérique", "Recherche de panne", "Soudure"],
      categories: ["KiCad & Hardware", "Vérifier"],
      butMacro: "Vérifier",
      referentiel: {
        competence: "Compétence 2 — Vérifier : Vérifier la partie GEII d'un système",
        note: "SAÉ S1 dédiée aux essais métrologiques et au diagnostic de dysfonctionnements.",
        acs: [
          { code: "AC12.01", label: "Appliquer une procédure d'essais." },
          { code: "AC12.02", label: "Identifier un dysfonctionnement." },
          { code: "AC12.03", label: "Décrire un dysfonctionnement." }
        ]
      },
      images: [
        { src: "assets/projets/de-electronique-v2.jpg", caption: "Carte du dé électronique analysée et dépannée au banc de mesure" }
      ]
    },
    {
      id: "tracker-jipada",
      bgTheme: "electronics",
      title: "Tracker de Lumière & Prototypage Carte Jipada",
      semester: "SAÉ BUT 1",
      status: "Validé",
      statusType: "done",
      summary: "Rétro-ingénierie documentaire et protocole de vérification d'un tracker lumineux 5 V, combinés au montage/test de la carte de développement Jipada.",
      context: "Travaux pratiques de prototypage matériel et de vérification documentaire permettant de maîtriser la soudure propre, les tests de continuité et l'analyse d'un système électromécanique existant.",
      highlights: [
        "Assemblage par soudure traversante de la carte Jipada (kit de développement IUT pour STM32) selon le dossier de fabrication, suivi des tests de continuité des pistes et de validation des LEDs au multimètre.",
        "Rétro-ingénierie documentaire d'un système suiveur de lumière 5 V (capteurs optiques, conditionnement et pilotage d'orientation).",
        "Mise en œuvre d'un protocole de vérification matérielle étape par étape."
      ],
      tools: ["Soudure traversante", "Multimètre", "Rétro-ingénierie", "Protocole de tests", "Carte Jipada", "Capteurs optiques"],
      categories: ["KiCad & Hardware", "Vérifier"],
      butMacro: "Vérifier",
      referentiel: {
        competence: "Compétence 2 — Vérifier : Vérifier la partie GEII d'un système",
        note: "Validation matérielle, continuité et vérification documentaire sur systèmes réels.",
        acs: [
          { code: "AC12.01", label: "Appliquer une procédure d'essais." },
          { code: "AC12.02", label: "Identifier un dysfonctionnement." }
        ]
      },
      images: [
        { src: "assets/projets/trackeur.jpg", caption: "Système tracker de lumière 5 V soumis à rétro-ingénierie et tests" },
        { src: "assets/projets/jipada.jpg", caption: "Carte Jipada assemblée et vérifiée (tests de continuité, entrées/sorties et STM32)" }
      ]
    },
    {
      id: "malaxeur-industriel",
      bgTheme: "electronics",
      title: "Commande & Essais d'un Malaxeur Industriel",
      semester: "SAÉ S2 · BUT 1",
      status: "Validé",
      statusType: "done",
      summary: "Réalisation d'une interface de pilotage sous Control Expert (vitesse, sens de rotation, position d'arrêt, température) et campagne d'essais.",
      context: "Projet d'automatisme industriel en binôme visant à commander un malaxeur instrumenté en respectant les séquences de fonctionnement et de sécurité.",
      highlights: [
        "Programmation de l'interface de commande sous Control Expert (Schneider Electric) en logique industrielle.",
        "Gestion de la vitesse de rotation, de l'inversion de sens, de la position d'arrêt indexée et du relevé de température.",
        "Exécution de la procédure d'essais et validation du comportement sur le pupitre matériel."
      ],
      tools: ["Control Expert", "GRAFCET / LADDER", "Automatisme industriel", "Procédure d'essais"],
      categories: ["Vérifier"],
      butMacro: "Vérifier",
      referentiel: {
        competence: "Compétence 2 — Vérifier : Vérifier la partie GEII d'un système",
        note: "SAÉ S2 centrée sur l'application rigoureuse d'une procédure d'essais sur procédé industriel.",
        acs: [
          { code: "AC12.01", label: "Appliquer une procédure d'essais." }
        ]
      },
      images: [
        { src: "assets/projets/malaxeur.jpg", caption: "Banc malaxeur industriel instrumenté et son pupitre de commande" }
      ]
    }
  ],

  skills: [
    {
      title: "Embarqué, Code & Simulation",
      icon: "cpu",
      bgTheme: "electronics",
      items: [
        { name: "Langage C embarqué", highlight: true },
        { name: "STM32 (ARM Cortex-M / F303RE)", highlight: true },
        { name: "STM32CubeIDE", highlight: true },
        { name: "MATLAB (Calcul & Simulation)", highlight: true },
        { name: "Raspberry Pi Pico", highlight: false },
        { name: "VHDL & Quartus", highlight: false },
        { name: "GRAFCET / LADDER / Control Expert", highlight: false }
      ]
    },
    {
      title: "Conception Électronique & CAO",
      icon: "layers",
      bgTheme: "electronics",
      items: [
        { name: "KiCad (Schématique & Routage PCB)", highlight: true },
        { name: "Dossier de fabrication (BOM / Gerber)", highlight: true },
        { name: "Soudure CMS & Traversante", highlight: true },
        { name: "Drivers Moteur (PWM)", highlight: false },
        { name: "Électronique analogique & puissance", highlight: false }
      ]
    },
    {
      title: "Protocoles & Radiofréquence",
      icon: "radio",
      bgTheme: "electronics",
      items: [
        { name: "Bus CAN 2.0A (125 kb/s)", highlight: true },
        { name: "UART (USB-CDC / VT100)", highlight: true },
        { name: "SPI", highlight: false },
        { name: "Bluetooth", highlight: false },
        { name: "Radiofréquence (RF)", highlight: false },
        { name: "NFC (13,56 MHz)", highlight: false }
      ]
    },
    {
      title: "Test, Analyse de Données & Habilitations",
      icon: "activity",
      bgTheme: "studies",
      items: [
        { name: "Habilitation électrique B1V Mesurage", highlight: true },
        { name: "Oscilloscope · GBF · Multimètre", highlight: true },
        { name: "Microsoft Excel (Analyse, suivi & formules)", highlight: true },
        { name: "Procédures d'essais & Validation", highlight: false },
        { name: "Analyse fonctionnelle & Rétro-ingénierie", highlight: false },
        { name: "Dépannage au composant", highlight: false },
        { name: "Anglais technique B1+ (Datasheets)", highlight: false }
      ]
    }
  ],

  referentielBUT: [
    {
      macro: "Concevoir",
      filterId: "Concevoir",
      bgTheme: "electronics",
      status: "Validé N1 · N2 en cours",
      statusClass: "done",
      officialTitle: "Concevoir la partie GEII d'un système",
      desc: "Mener une conception partielle intégrant une démarche projet, de l'analyse fonctionnelle au prototype fabriqué.",
      acs: [
        { code: "AC11.01", text: "Produire une analyse fonctionnelle d'un système simple." },
        { code: "AC11.02", text: "Réaliser un prototype pour des solutions techniques matérielles et/ou logicielles." },
        { code: "AC11.03", text: "Rédiger un dossier de fabrication à partir d'un dossier de conception." }
      ]
    },
    {
      macro: "Vérifier",
      filterId: "Vérifier",
      bgTheme: "electronics",
      status: "Validé N1",
      statusClass: "done",
      officialTitle: "Vérifier la partie GEII d'un système",
      desc: "Effectuer les tests et mesures nécessaires à la vérification matérielle, logicielle ou industrielle d'un système.",
      acs: [
        { code: "AC12.01", text: "Appliquer une procédure d'essais." },
        { code: "AC12.02", text: "Identifier un dysfonctionnement." },
        { code: "AC12.03", text: "Décrire un dysfonctionnement." }
      ]
    },
    {
      macro: "Maintenir",
      filterId: null,
      bgTheme: "studies",
      status: "En cours d'acquisition (BUT 2)",
      statusClass: "wip",
      officialTitle: "Assurer le maintien en condition opérationnelle d'un système",
      desc: "Compétence introduite progressivement au cours de la deuxième année (S3/S4) en complément des bases de diagnostic acquises en BUT 1.",
      acs: []
    },
    {
      macro: "Implanter",
      filterId: null,
      bgTheme: "studies",
      status: "En cours d'acquisition (BUT 2)",
      statusClass: "wip",
      officialTitle: "Implanter un système matériel ou logiciel (Parcours ESE)",
      desc: "Compétence spécifique au parcours Électronique et Systèmes Embarqués, en cours de déploiement durant les projets de BUT 2 et le stage industriel.",
      acs: []
    }
  ],

  formation: [
    {
      scene: "geii",
      bgTheme: "electronics",
      period: "09/2025 — Présent",
      title: "BUT GEII — Parcours Électronique & Systèmes Embarqués (ESE)",
      org: "IUT de Montpellier-Sète (Université de Montpellier)",
      desc: "Électronique analogique, numérique et de puissance, systèmes embarqués STM32, CAO PCB (KiCad), MATLAB, bus industriels, automatique et habilitation électrique B1V Mesurage."
    },
    {
      scene: "plane",
      bgTheme: "planes",
      period: "Certification Aéronautique",
      title: "Brevet d'Initiation Aéronautique (BIA) — Mention Très Bien",
      org: "Ministère de l'Éducation nationale / DGAC",
      desc: "Aérodynamique, mécanique du vol, connaissance des aéronefs, météorologie, navigation et réglementation aérienne."
    },
    {
      scene: "bac",
      bgTheme: "studies",
      period: "06/2025",
      title: "Baccalauréat Général — Mention Bien",
      org: "Lycée Henri-IV, Béziers",
      desc: "Spécialités Mathématiques et Physique-Chimie."
    }
  ],

  experiences: [
    {
      scene: "bde",
      bgTheme: "team",
      period: "09/2026 — Présent",
      title: "Président — BDE GEII",
      org: "IUT de Montpellier-Sète",
      desc: "Pilotage d'un bureau de 7 membres représentant environ 400 étudiants : gestion budgétaire (Excel), organisation d'événements, partenariats et interface avec la direction du département."
    },
    {
      scene: "pokawa",
      bgTheme: "work",
      period: "Étés 2025 & 2026 (Juin – Août)",
      title: "Employé Polyvalent & Responsable de Shift",
      org: "Pokawa, Béziers",
      desc: "Autonomie complète sur le point de vente : gestion des services en flux tendu, ouvertures/fermetures seul, tenue de caisse, respect strict des procédures et gestion des aléas."
    },
    {
      scene: "agri",
      bgTheme: "work",
      period: "07/2024 — 08/2024",
      title: "Ouvrier Agricole Saisonnier",
      org: "Travaux en plein champ (récolte de maïs)",
      desc: "Rigueur, ponctualité, endurance physique, respect des cadences soutenues et cohésion d'équipe en extérieur."
    }
  ],

  interests: [
    {
      scene: "plane",
      bgTheme: "planes",
      title: "Aéronautique & Tech",
      desc: "Culture aéronautique et spatiale, prototypage électronique personnel et veille active sur les systèmes embarqués."
    },
    {
      scene: "martial",
      bgTheme: "martial",
      title: "Arts Martiaux",
      desc: "Boxe thaïlandaise & kick-boxing en club (après un parcours en JJB) — discipline, rigueur et maîtrise de soi."
    },
    {
      scene: "book",
      bgTheme: "studies",
      title: "Lecture & Rhétorique",
      desc: "Essais d'argumentation, philosophie et littérature — esprit d'analyse critique et clarté d'expression."
    }
  ]
};
