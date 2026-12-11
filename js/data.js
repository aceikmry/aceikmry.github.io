/* =========================================================================
   DONNÉES BILINGUES (FR / EN) — PORTFOLIO V5 AYMERICK ALGUACIL
   Modifiez ce fichier pour mettre à jour projets, photos ou expériences.
   ========================================================================= */

const UI_STRINGS = {
  fr: {
    pageTitle: "Aymerick Alguacil — Électronique & Systèmes Embarqués",
    nav: {
      projects: "Projets",
      skills: "Compétences",
      referentiel: "Référentiel BUT",
      parcours: "Parcours",
      contact: "Contact",
      cv: "CV (PDF)"
    },
    hero: {
      status: "Stage 8 à 10 semaines · Dès avril 2027 · Toulouse, Montpellier & Béziers",
      subtitle: "BUT 2 GEII — Électronique & Systèmes Embarqués (ESE) · IUT de Montpellier-Sète",
      desc: "Conception PCB sous <strong>KiCad</strong>, développement <strong>C sur STM32</strong> (Bus CAN, UART, SPI) et <strong>tests &amp; validation matérielle</strong> sur banc. Objectif : stage technicien dès <strong>avril 2027</strong>, puis cycle ingénieur par alternance.",
      ctaProjects: "Voir mes réalisations",
      ctaContact: "Me contacter",
      badgeB1V: "Habilitation B1V Mesurage",
      badgeBIA: "BIA — Mention Très Bien",
      badgeBDE: "Président BDE GEII (~400 étud.)"
    },
    scope: {
      header: "BANC D'ESSAI INTERACTIF · GEII",
      modePwm: "PWM 20 kHz",
      modeCan: "Trame CAN",
      modePt100: "Signal PT100",
      specAvail: "Disponibilité stage",
      specAvailVal: "Avril 2027 (8 à 10 sem.)",
      specDomains: "Secteurs visés",
      specDomainsVal: "IoT · Aéro · Spatial · Microélectronique",
      specStack: "Stack technique",
      specMobility: "Mobilité",
      pwmSlider: "Rapport cyclique (α)",
      canSlider: "Base de temps (Zoom)",
      pt100Slider: "Température simulée (PT100)"
    },
    projects: {
      tag: "Réalisations techniques",
      title: "Projets d'Ingénierie & SAÉ",
      lead: "Mes <strong>2 projets phares</strong> de deuxième année suivis des réalisations techniques et SAÉ. Cliquez sur une carte pour inspecter les schémas en zoom plein écran et le <strong>recul technique</strong>.",
      flagshipTier: "Projets Phares · BUT 2",
      secondaryTier: "Autres Réalisations & SAÉ",
      flagshipBadge: "Projet Phare",
      openDetails: "Ouvrir la fiche →",
      mediaPhoto: "média",
      mediaPhotos: "médias",
      filterResultPrefix: "Projets filtrés"
    },
    skills: {
      tag: "Savoir-faire",
      title: "Compétences & Instrumentation",
      lead: "Outils matériels, logiciels (KiCad, STM32CubeIDE, MATLAB, Excel) et protocoles pratiqués en conception, embarqué et validation."
    },
    ref: {
      tag: "Diplôme d'État · Parcours ESE",
      title: "Référentiel National BUT GEII",
      lead: "Chaque projet universitaire valide des Apprentissages Critiques (AC) du Programme National. Cliquez sur une compétence acquise pour filtrer les projets associés.",
      clickHint: "Filtrer les projets associés →"
    },
    parcours: {
      tag: "Parcours & Engagement",
      title: "Formation, Leadership & Terrain",
      lead: "Formation académique en électronique embarquée, responsabilités associatives et expériences de terrain en autonomie.",
      eduTitle: "Formation & Certifications",
      expTitle: "Expériences & Vie Associative",
      intTitle: "Centres d'intérêt & Savoir-être"
    },
    contact: {
      tag: "Contact direct",
      title: "Échangeons autour d'un stage",
      desc: "Je recherche un <strong>stage technicien en électronique ou systèmes embarqués de 8 à 10 semaines à partir d'avril 2027</strong> sur <strong>Toulouse</strong>, <strong>Montpellier</strong> ou <strong>Béziers</strong>, avec l'objectif de poursuivre en cycle ingénieur par alternance.",
      emailLabel: "E-mail direct",
      copy: "Copier",
      phoneLabel: "Téléphone",
      mobilityLabel: "Zones de mobilité",
      downloadCv: "Télécharger mon CV (PDF)"
    },
    form: {
      nameLabel: "Nom / Entreprise",
      namePh: "Ex. Jean Dupont — PRIMAL / Airbus",
      emailLabel: "Votre e-mail",
      emailPh: "vous@entreprise.fr",
      subjectLabel: "Objet",
      subjectDefault: "Proposition de stage — BUT 2 GEII (Avril 2027)",
      messageLabel: "Message",
      messagePh: "Bonjour Aymerick, nous souhaiterions échanger au sujet d'un stage...",
      submit: "Envoyer le message",
      sending: "Envoi en cours...",
      errFields: "Merci de remplir votre nom, un e-mail valide et votre message.",
      okSent: "Message envoyé avec succès ! Je vous répondrai très rapidement.",
      errNet: "Impossible d'envoyer le message pour le moment. Vous pouvez m'écrire directement à alguacilaymerick@gmail.com."
    },
    footer: {
      rights: "BUT GEII Parcours ESE · IUT de Montpellier-Sète."
    },
    modal: {
      copyLink: "Copier le lien",
      zoom: "Zoom plein écran",
      highlightsTitle: "Démarche technique & réalisations",
      takeawayTitle: "Défi technique & recul critique",
      toolsTitle: "Outils & Technologies",
      refTitle: "Référentiel National BUT GEII (Parcours ESE)"
    },
    lightbox: {
      hint: "Molette pour zoomer · Cliquer-glisser pour déplacer · Échap pour fermer"
    },
    toasts: {
      emailCopied: "Adresse e-mail copiée !",
      linkCopied: "Lien direct du projet copié !"
    }
  },
  en: {
    pageTitle: "Aymerick Alguacil — Electronics & Embedded Systems",
    nav: {
      projects: "Projects",
      skills: "Skills",
      referentiel: "BUT Curriculum",
      parcours: "Background",
      contact: "Contact",
      cv: "Resume (PDF)"
    },
    hero: {
      status: "8–10 Week Technical Internship · From April 2027 · Toulouse, Montpellier & Béziers",
      subtitle: "2nd-Year BUT GEII — Electronics & Embedded Systems (ESE) · IUT de Montpellier-Sète",
      desc: "<strong>KiCad</strong> PCB design, <strong>embedded C on STM32</strong> (CAN bus, UART, SPI), and lab-bench <strong>hardware validation &amp; testing</strong>. Seeking an <strong>April 2027</strong> technical internship before an engineering apprenticeship.",
      ctaProjects: "Explore Projects",
      ctaContact: "Get in Touch",
      badgeB1V: "Electrical Safety B1V (Lab Testing)",
      badgeBIA: "Aeronautics Certificate (BIA — Honors)",
      badgeBDE: "Student Union President (~400 students)"
    },
    scope: {
      header: "INTERACTIVE TEST BENCH · GEII",
      modePwm: "PWM 20 kHz",
      modeCan: "CAN Frame",
      modePt100: "PT100 Signal",
      specAvail: "Internship Availability",
      specAvailVal: "April 2027 (8–10 weeks)",
      specDomains: "Target Industries",
      specDomainsVal: "IoT · Aerospace · Microelectronics",
      specStack: "Core Stack",
      specMobility: "Locations",
      pwmSlider: "Duty Cycle (α)",
      canSlider: "Timebase Zoom",
      pt100Slider: "Simulated Temperature (PT100)"
    },
    projects: {
      tag: "Engineering Work",
      title: "Engineering Projects & Lab Systems",
      lead: "My <strong>2 flagship projects</strong> from Year 2 followed by technical labs and personal builds. Click any card for fullscreen schematic zoom and <strong>engineering takeaways</strong>.",
      flagshipTier: "Flagship Projects · Year 2",
      secondaryTier: "Secondary Projects & Lab Work",
      flagshipBadge: "Flagship",
      openDetails: "View details →",
      mediaPhoto: "media",
      mediaPhotos: "media",
      filterResultPrefix: "Filtered projects"
    },
    skills: {
      tag: "Technical Stack",
      title: "Skills & Lab Instrumentation",
      lead: "Hardware, software (KiCad, STM32CubeIDE, MATLAB, Excel), and communication protocols used across design, firmware, and validation."
    },
    ref: {
      tag: "French National Degree · ESE Track",
      title: "BUT GEII Competency Framework",
      lead: "Each academic project validates official Learning Outcomes (AC) from the French national curriculum. Click a validated block to filter matching projects.",
      clickHint: "Filter matching projects →"
    },
    parcours: {
      tag: "Background & Leadership",
      title: "Education, Leadership & Field Experience",
      lead: "Embedded electronics education, student association leadership, and autonomous field work.",
      eduTitle: "Education & Certifications",
      expTitle: "Experience & Student Leadership",
      intTitle: "Interests & Soft Skills"
    },
    contact: {
      tag: "Direct Contact",
      title: "Let's discuss an internship",
      desc: "I am looking for an <strong>8-to-10-week technical internship in electronics or embedded systems starting in April 2027</strong> in <strong>Toulouse</strong>, <strong>Montpellier</strong>, or <strong>Béziers</strong>, ahead of a 3-year engineering apprenticeship.",
      emailLabel: "Direct Email",
      copy: "Copy",
      phoneLabel: "Phone",
      mobilityLabel: "Target Locations",
      downloadCv: "Download Resume (PDF)"
    },
    form: {
      nameLabel: "Name / Company",
      namePh: "e.g. Jane Doe — PRIMAL / Airbus",
      emailLabel: "Your Email",
      emailPh: "you@company.com",
      subjectLabel: "Subject",
      subjectDefault: "Internship Inquiry — BUT 2 GEII (April 2027)",
      messageLabel: "Message",
      messagePh: "Hello Aymerick, we would like to discuss an internship opportunity...",
      submit: "Send Message",
      sending: "Sending...",
      errFields: "Please enter your name, a valid email address, and your message.",
      okSent: "Message sent successfully! I will get back to you shortly.",
      errNet: "Unable to send right now. You can email me directly at alguacilaymerick@gmail.com."
    },
    footer: {
      rights: "BUT GEII Embedded Systems Track · IUT de Montpellier-Sète."
    },
    modal: {
      copyLink: "Copy link",
      zoom: "Fullscreen zoom",
      highlightsTitle: "Engineering approach & deliverables",
      takeawayTitle: "Key Challenge & Engineering Takeaway",
      toolsTitle: "Tools & Technologies",
      refTitle: "BUT GEII National Competency Framework (ESE)"
    },
    lightbox: {
      hint: "Mouse wheel to zoom · Click & drag to pan · Esc to close"
    },
    toasts: {
      emailCopied: "Email address copied!",
      linkCopied: "Direct project link copied!"
    }
  }
};

const PORTFOLIO_DATA = {
  filters: [
    { id: "all", label: { fr: "Tous (9)", en: "All (9)" } },
    { id: "STM32 & Embarqué", label: { fr: "STM32 & Embarqué", en: "STM32 & Embedded" } },
    { id: "KiCad & Hardware", label: { fr: "KiCad & Hardware", en: "KiCad & Hardware" } },
    { id: "Concevoir", label: { fr: "Concevoir", en: "Design" } },
    { id: "Vérifier", label: { fr: "Vérifier", en: "Verify & Test" } },
    { id: "Projets Persos", label: { fr: "Projets Persos", en: "Personal Builds" } }
  ],

  projects: [
    {
      id: "carte-bus-can",
      flagship: true,
      title: {
        fr: "Carte de Commande Moteur DC pilotée par Bus CAN",
        en: "CAN-Bus Controlled DC Motor Driver Shield"
      },
      semester: { fr: "SAÉ S3 · BUT 2", en: "Year 2 Project (S3)" },
      status: { fr: "En cours", en: "In Progress" },
      statusType: "wip",
      summary: {
        fr: "Shield matériel pour STM32 NUCLEO-F303RE intégrant driver moteur (6,8–12,6 V · 3 A crête), Bus CAN 2.0A (125 kb/s), protections, mesure I/V et firmware C.",
        en: "Custom KiCad shield for STM32 NUCLEO-F303RE featuring a DC motor driver (6.8–12.6 V, 3 A peak), CAN 2.0A bus (125 kb/s), I/V sensing, protections, and C firmware."
      },
      context: {
        fr: "Projet phare de deuxième année (SAÉ S3) visant à concevoir, fabriquer et valider une carte de commande de moteur à courant continu pilotée par un bus de terrain industriel CAN 2.0A.",
        en: "Second-year flagship engineering project focused on designing, manufacturing, and validating a DC motor control shield driven over an industrial CAN 2.0A fieldbus."
      },
      highlights: {
        fr: [
          "Architecture matérielle & CAO sous KiCad : shield pour STM32 NUCLEO-F303RE (6,8–12,6 V ; 3 A crête) et génération du dossier de fabrication (Gerber / BOM).",
          "Intégration d'un driver moteur PWM, d'un transceiver Bus CAN 2.0A (125 kb/s), des protections électriques, de la mesure courant/tension et d'une interface codeur incrémental.",
          "Assemblage par soudure CMS et traversante, suivi d'une procédure complète de validation matérielle (courts-circuits, blocs fonctionnels, trames CAN, limitation de courant).",
          "Développement embarqué en langage C avec interface de supervision UART / USB-CDC sur terminal VT100."
        ],
        en: [
          "Hardware architecture & KiCad PCB layout: shield for STM32 NUCLEO-F303RE (6.8–12.6 V; 3 A peak) with full manufacturing package (Gerber / BOM).",
          "Integrated PWM motor driver, CAN 2.0A transceiver (125 kb/s), electrical protections, current/voltage sensing, and incremental encoder interface.",
          "SMD and through-hole assembly followed by structured hardware validation (short-circuit checks, stage-by-stage verification, CAN frames, current limiting).",
          "Embedded C firmware with UART / USB-CDC supervision over a VT100 terminal interface."
        ]
      },
      takeaway: {
        fr: "Défi : éviter les chutes de tension et parasites commutés sur le 3,3 V logique lors des appels de courant moteur. Solution : routage séparé des pistes de puissance larges, découplage local au plus près du driver et validation bloc par bloc avec alimentation de labo limitée en courant.",
        en: "Challenge: preventing power-stage switching noise and voltage drops from resetting the 3.3 V logic rail. Solution: dedicated wide power traces, close-coupled decoupling capacitors near the driver, and stage-by-stage bench bring-up with current-limited lab supply."
      },
      tools: ["STM32 NUCLEO-F303RE", "KiCad", "Bus CAN 2.0A", "Langage C", "STM32CubeIDE", "Soudure CMS", "UART / VT100", "Oscilloscope"],
      categories: ["STM32 & Embarqué", "KiCad & Hardware", "Concevoir"],
      butMacro: { fr: "Concevoir", en: "Design" },
      referentiel: {
        competence: {
          fr: "Compétence 1 — Concevoir : Concevoir la partie GEII d'un système",
          en: "Competency 1 — Design: Design the electrical & embedded subsystem"
        },
        note: {
          fr: "SAÉ S3 en cours de réalisation (conception matérielle complète, dossier de fabrication et validation).",
          en: "Year 2 project covering full hardware design, manufacturing files, and bench validation."
        },
        acs: [
          { code: "AC11.01", fr: "Produire une analyse fonctionnelle d'un système simple.", en: "Produce a functional architecture analysis." },
          { code: "AC11.02", fr: "Réaliser un prototype pour des solutions techniques matérielles et/ou logicielles.", en: "Build a hardware and/or software prototype." },
          { code: "AC11.03", fr: "Rédiger un dossier de fabrication à partir d'un dossier de conception.", en: "Compile manufacturing files from a design package." }
        ]
      },
      images: [
        {
          type: "image",
          src: "assets/projets/shield-moteur-pcb.jpg",
          caption: {
            fr: "Rendu 3D KiCad du shield moteur DC avec composants CMS, transceiver CAN et connecteurs",
            en: "KiCad 3D render of the DC motor shield with SMD components, CAN transceiver, and headers"
          }
        }
      ]
    },
    {
      id: "voiture-rc-propulsion",
      flagship: true,
      title: {
        fr: "Voiture RC Propulsion Connectée (STM32 & KiCad)",
        en: "Connected Rear-Wheel-Drive RC Car (STM32 & KiCad)"
      },
      semester: { fr: "Projet Tutoré S3 · BUT 2", en: "Year 2 Tutored Project (S3)" },
      status: { fr: "En cours", en: "In Progress" },
      statusType: "wip",
      summary: {
        fr: "Conception électronique d'un véhicule RC propulsion (équipe de 4) : STM32, motoréducteur RS PRO 834-7593 (12 V · 1:30), pont en H PWM, RF HC-12 / Bluetooth et PCB KiCad.",
        en: "Electronics architecture of a rear-wheel-drive RC car (team of 4): STM32, RS PRO 834-7593 geared DC motor (12 V · 1:30), PWM H-bridge, HC-12 RF / Bluetooth, and KiCad PCB."
      },
      context: {
        fr: "Projet tutoré collectif en équipe de 4 étudiants (mécanique, hardware, software) portant sur un véhicule RC à propulsion sur châssis aluminium, pilotable par manette RF ou smartphone Bluetooth.",
        en: "Four-student capstone project (mechanical, hardware, firmware) developing an aluminum-chassis rear-wheel-drive RC vehicle controlled via an RF gamepad or Bluetooth smartphone."
      },
      highlights: {
        fr: [
          "Chaîne de propulsion dimensionnée autour du motoréducteur CC RS PRO 834-7593 (12 V, réduction 1:30, 19,8 W, 483 tr/min à vide) piloté par pont en H en PWM 20 kHz, couplé à un servomoteur de direction avant.",
          "Découpage fonctionnel complet (FP1 à FP7) : alimentation Li-Ion 3S 12 V protégée avec DC/DC 5 V & 3,3 V, communication RF HC-12 / Bluetooth HC-05, capteur Hall de vitesse sur axe, phares et buzzer.",
          "Simplification matérielle du PCB sous KiCad : suppression des multiplexeurs externes et du rail 12 V auxiliaire séparé pour gérer directement les fonctions via le STM32 et un étage comparateur.",
          "Présentation et soutenance du poster A1 (cahier des charges, châssis/cardan 3D, schémas électriques, routage recto/verso et logigramme logiciel)."
        ],
        en: [
          "Propulsion stage sized around an RS PRO 834-7593 geared DC motor (12 V, 1:30 ratio, 19.8 W, 483 rpm no-load) driven by a 20 kHz PWM H-bridge, paired with a front steering servo.",
          "Complete functional breakdown (FP1–FP7): protected 12 V 3S Li-Ion power stage with 5 V/3.3 V DC-DC converters, HC-12 RF & HC-05 Bluetooth links, Hall-effect speed sensor, headlights, and buzzer.",
          "KiCad PCB simplification: eliminated external multiplexers and a separate auxiliary 12 V circuit by handling control directly via the STM32 microcontroller and a comparator stage.",
          "Delivered the A1 technical poster defense covering specs, 3D aluminum chassis/universal joint, KiCad schematics & double-sided layout, and firmware flowchart."
        ]
      },
      takeaway: {
        fr: "Défi : limiter la complexité du PCB et maîtriser les appels de courant au démarrage (4–6× Inom) ainsi que le poids embarqué. Solution : rationalisation des blocs matériels (gestion directe STM32 + comparateur), passage en architecture propulsion avec rampe PWM soft-start et séparation propre énergie/information.",
        en: "Challenge: keeping PCB complexity low while handling motor inrush currents (4–6× nominal) and chassis weight. Solution: streamlined hardware by moving multiplexing directly to the STM32 + comparator, adopting rear-wheel drive with PWM soft-start ramping and clean power/signal isolation."
      },
      tools: ["STM32 Nucleo", "KiCad (PCB 3D)", "RS PRO 834-7593", "Pont en H / PWM", "RF HC-12 & BT HC-05", "Capteur Hall", "Servomoteur", "Batterie Li-Ion 3S"],
      categories: ["STM32 & Embarqué", "KiCad & Hardware", "Concevoir"],
      butMacro: { fr: "Concevoir", en: "Design" },
      referentiel: {
        competence: {
          fr: "Compétence 1 — Concevoir : Concevoir la partie GEII d'un système",
          en: "Competency 1 — Design: Design the electrical & embedded subsystem"
        },
        note: {
          fr: "Projet tutoré S3 : analyse fonctionnelle complète, CAO PCB KiCad et intégration électromécanique en équipe.",
          en: "Year 2 tutored project: functional architecture, KiCad PCB design, and electromechanical integration."
        },
        acs: [
          { code: "AC11.01", fr: "Produire une analyse fonctionnelle d'un système simple.", en: "Produce a functional architecture analysis." },
          { code: "AC11.02", fr: "Réaliser un prototype pour des solutions techniques matérielles et/ou logicielles.", en: "Build a hardware and/or software prototype." },
          { code: "AC11.03", fr: "Rédiger un dossier de fabrication à partir d'un dossier de conception.", en: "Compile manufacturing files from a design package." }
        ]
      },
      images: [
        {
          type: "image",
          src: "assets/projets/voiture-rc-pcb3d.png",
          caption: {
            fr: "Rendu 3D KiCad de la carte électronique embarquée (STM32, puissance, LEDs et connectique)",
            en: "KiCad 3D render of the onboard control PCB (STM32, power stage, LEDs, and connectors)"
          }
        },
        {
          type: "image",
          src: "assets/projets/voiture-rc-poster.jpg",
          caption: {
            fr: "Poster technique A1 soutenu à l'IUT : cahier des charges, mécanique 3D, hardware KiCad et logigramme software",
            en: "A1 engineering defense poster: specs, 3D mechanics, KiCad hardware blocks, and firmware flowchart"
          }
        },
        {
          type: "image",
          src: "assets/projets/voiture-rc-chassis.png",
          caption: {
            fr: "Modélisation 3D du châssis aluminium et intégration du servomoteur de direction avant",
            en: "3D CAD model of the aluminum chassis with front steering servo mount"
          }
        },
        {
          type: "image",
          src: "assets/projets/voiture-rc-decoupage.png",
          caption: {
            fr: "Découpage fonctionnel complet (FP1 à FP7) séparant chaîne d'information et chaîne d'énergie",
            en: "System functional block diagram (FP1–FP7) separating signal/HMI and power chains"
          }
        }
      ]
    },
    {
      id: "capteur-pt100",
      flagship: false,
      title: {
        fr: "Capteur de Température PT100 & Carte Fille Jipada",
        en: "PT100 Temperature Sensor Conditioning Board"
      },
      semester: { fr: "Projet Tutoré S2 · BUT 1", en: "Year 1 Project (S2)" },
      status: { fr: "Validé", en: "Completed" },
      statusType: "done",
      summary: {
        fr: "Carte fille de conditionnement analogique sous KiCad pour sonde PT100, interfacée sur kit Jipada (STM32F303K8) avec calibration et affichage LED.",
        en: "Analog signal conditioning PCB in KiCad for a PT100 probe, interfaced with a Jipada STM32F303K8 board, calibrated and displayed on an LED bar."
      },
      context: {
        fr: "Réalisé en binôme : concevoir, router et fabriquer une carte fille adaptant la faible variation de résistance d'une sonde PT100 en un signal exploitable par l'ADC d'un STM32.",
        en: "Team-of-two project: design, route, and fabricate a daughterboard converting tiny PT100 resistance changes into a clean voltage range for an STM32 ADC."
      },
      highlights: {
        fr: [
          "Saisie de schéma sous KiCad : référence de tension, étage différentiel à AOP, amplification réglable par potentiomètre P1 (100 kΩ) et témoin d'alimentation.",
          "Routage PCB double-face, génération du dossier de fabrication et soudure complète de la carte fille.",
          "Interfaçage sur le kit IUT Jipada (Nucleo STM32F303K8), acquisition ADC sous STM32CubeIDE et affichage temps réel sur rampe de 8 LEDs.",
          "Calibration expérimentale et relevé de linéarité au multimètre et à l'oscilloscope."
        ],
        en: [
          "KiCad schematic capture: voltage reference, op-amp differential amplifier stage, tunable gain via 100 kΩ trimmer P1, and power indicator.",
          "PCB layout, manufacturing package generation, and full board soldering.",
          "Interfaced with the IUT Jipada carrier (STM32F303K8 Nucleo), ADC acquisition in STM32CubeIDE, and real-time 8-LED bar display.",
          "Bench calibration and linearity measurements using multimeter and oscilloscope."
        ]
      },
      takeaway: {
        fr: "Défi : obtenir une pleine échelle propre sur l'ADC (0–3,3 V) malgré la très faible sensibilité d'une PT100 (~0,385 Ω/°C) et les tolérances des résistances. Solution : réglage fin du gain par potentiomètre calibré sur banc et vérification de l'offset à l'oscilloscope.",
        en: "Challenge: mapping the tiny PT100 sensitivity (~0.385 Ω/°C) cleanly across the 0–3.3 V ADC range despite resistor tolerances. Solution: added a fine-trim gain potentiometer calibrated against reference measurements on the oscilloscope."
      },
      tools: ["KiCad", "STM32CubeIDE", "Carte Jipada", "Amplificateurs Opérationnels", "Sonde PT100", "Soudure", "Oscilloscope", "Multimètre"],
      categories: ["STM32 & Embarqué", "KiCad & Hardware", "Concevoir"],
      butMacro: { fr: "Concevoir", en: "Design" },
      referentiel: {
        competence: {
          fr: "Compétence 1 — Concevoir : Concevoir la partie GEII d'un système",
          en: "Competency 1 — Design: Design the electrical & embedded subsystem"
        },
        note: {
          fr: "Projet tutoré S2 validant la chaîne complète de la schématique analogique au prototype calibré.",
          en: "Year 1 capstone validating the full workflow from analog schematic to calibrated prototype."
        },
        acs: [
          { code: "AC11.01", fr: "Produire une analyse fonctionnelle d'un système simple.", en: "Produce a functional architecture analysis." },
          { code: "AC11.02", fr: "Réaliser un prototype pour des solutions techniques matérielles et/ou logicielles.", en: "Build a hardware and/or software prototype." },
          { code: "AC11.03", fr: "Rédiger un dossier de fabrication à partir d'un dossier de conception.", en: "Compile manufacturing files from a design package." }
        ]
      },
      images: [
        { type: "image", src: "assets/projets/pt100-photo.jpg", caption: { fr: "Carte fille PT100 soudée et connectée au kit Jipada (IUT Montpellier-Sète)", en: "Soldered PT100 daughterboard plugged into the Jipada carrier board" } },
        { type: "image", src: "assets/projets/pt100-pcb.jpg", caption: { fr: "Routage PCB de la carte de conditionnement sous KiCad", en: "KiCad PCB layout of the PT100 conditioning stage" } },
        { type: "image", src: "assets/projets/pt100-schema.png", caption: { fr: "Schéma électrique complet (U1A différentiel, U1B gain réglable, connecteur Jipada) — utilisez le zoom plein écran", en: "Complete schematic (differential U1A, tunable gain U1B, Jipada header) — click for fullscreen zoom" } },
        { type: "image", src: "assets/projets/jipada.jpg", caption: { fr: "Carte support Jipada équipée de sa Nucleo STM32F303K8", en: "Jipada support board equipped with its STM32F303K8 Nucleo" } }
      ]
    },
    {
      id: "robots-suiveurs",
      flagship: false,
      title: {
        fr: "Robots Suiveurs de Ligne (Analogique & Numérique)",
        en: "Line-Following Robots (Analog & STM32 Digital)"
      },
      semester: { fr: "SAÉ S2 · BUT 1", en: "Year 1 Lab Project (S2)" },
      status: { fr: "Validé", en: "Completed" },
      statusType: "done",
      summary: {
        fr: "Deux lois de commande sur la même base robotique : carte analogique encartable par capteurs IR (vidéo d'essais), puis portage numérique en C sur STM32.",
        en: "Two control architectures on the same mobile robot: custom plug-in analog IR board (test video included) followed by an embedded C port on STM32."
      },
      context: {
        fr: "Comparaison expérimentale de deux approches d'asservissement sur un robot autonome suivant un tracé blanc au sol par réflexion infrarouge (en binôme).",
        en: "Hands-on comparison of pure analog vs. microcontroller-based closed-loop control on an autonomous IR line-following robot."
      },
      highlights: {
        fr: [
          "Version Full Analogique : conception, routage et soudure d'une carte encartable (transistors de puissance, CI de traitement, connecteur 8 broches) modulant la tension moteurs selon la réflexion IR.",
          "Version Numérique : migration complète de la logique de suivi sur STM32 Nucleo programmé en langage C.",
          "Essais dynamiques sur piste en virage (démonstration vidéo incluse), réglage des seuils et comparaison réactivité / stabilité."
        ],
        en: [
          "Full Analog version: designed, routed, and soldered a plug-in control board (power transistors, analog IC, 8-pin edge connector) adjusting motor voltages directly from IR reflection.",
          "Digital version: ported the tracking logic to an STM32 Nucleo programmed in C.",
          "Track testing through tight curves (demo video included), threshold tuning, and responsiveness vs. stability comparison."
        ]
      },
      takeaway: {
        fr: "Défi : éviter les oscillations en sortie de virage serré. Solution : ajustement des seuils de détection IR et comparaison directe entre la réactivité instantanée de l'étage analogique et la souplesse de réglage offerte par la version logicielle STM32.",
        en: "Challenge: eliminating steering oscillations exiting sharp turns. Solution: tuned IR thresholds and benchmarked the instant response of the analog hardware against the tunable control loop on STM32."
      },
      tools: ["Électronique analogique", "Capteurs Infrarouges (IR)", "Soudure PCB", "STM32 Nucleo", "Langage C", "Asservissement", "Oscilloscope"],
      categories: ["STM32 & Embarqué", "KiCad & Hardware", "Concevoir"],
      butMacro: { fr: "Concevoir", en: "Design" },
      referentiel: {
        competence: {
          fr: "Compétence 1 — Concevoir : Concevoir la partie GEII d'un système",
          en: "Competency 1 — Design: Design the electrical & embedded subsystem"
        },
        note: {
          fr: "SAÉ S2 couvrant la carte analogique (AC11.01 à AC11.03) et le portage numérique STM32.",
          en: "Year 1 project covering both the analog PCB and the STM32 C firmware port."
        },
        acs: [
          { code: "AC11.01", fr: "Produire une analyse fonctionnelle d'un système simple.", en: "Produce a functional architecture analysis." },
          { code: "AC11.02", fr: "Réaliser un prototype pour des solutions techniques matérielles et/ou logicielles.", en: "Build a hardware and/or software prototype." },
          { code: "AC11.03", fr: "Rédiger un dossier de fabrication à partir d'un dossier de conception.", en: "Compile manufacturing files from a design package." }
        ]
      },
      images: [
        { type: "image", src: "assets/projets/robot-suiveur.jpg", caption: { fr: "Prototype du robot suiveur équipé de sa carte analogique sur piste", en: "Line-following robot prototype running its custom analog board on track" } },
        { type: "image", src: "assets/projets/robot-suiveur-carte-composants.jpg", caption: { fr: "Face composants de la carte analogique (transistors de puissance & CI — binôme Alguacil / Lopez)", en: "Component side of the analog driver PCB (power transistors & IC)" } },
        { type: "image", src: "assets/projets/robot-suiveur-carte-soudures.jpg", caption: { fr: "Face soudures et connecteur encartable 8 broches", en: "Solder side and 8-pin edge connector" } },
        { type: "video", src: "assets/projets/robot-suiveur-demo.mp4", poster: "assets/projets/robot-suiveur.jpg", caption: { fr: "Démonstration vidéo : suivi autonome de la ligne en virage sur piste", en: "Demo video: autonomous line tracking through track curves" } }
      ]
    },
    {
      id: "testeur-batterie",
      flagship: false,
      title: {
        fr: "Testeur de Batterie Lithium-Ion",
        en: "Lithium-Ion Battery Voltage Tester PCB"
      },
      semester: { fr: "SAÉ S1 · BUT 1", en: "Year 1 Lab Project (S1)" },
      status: { fr: "Validé", en: "Completed" },
      statusType: "done",
      summary: {
        fr: "Conception et routage PCB d'une carte fille indicatrice de charge Li-Ion à 3 LEDs (rouge, jaune, vert) avec seuils réglables, interfacée sur kit Jipada.",
        en: "PCB design and layout of a 3-LED Lithium-Ion charge indicator daughterboard (red, yellow, green) with tunable comparator thresholds."
      },
      context: {
        fr: "Premier cycle complet de conception électronique en BUT 1 GEII : concevoir, router et assembler une carte fille indiquant l'état de charge d'une cellule Li-Ion par seuils de tension.",
        en: "First end-to-end electronics design cycle in Year 1: schematic, PCB layout, soldering, and bench verification of a voltage-threshold Li-Ion battery tester."
      },
      highlights: {
        fr: [
          "Dimensionnement de l'étage comparateur autour d'une référence VREF pour piloter 3 LEDs d'état (rouge, jaune, verte) selon V_BATT.",
          "Saisie de schéma, placement, routage PCB complet et dossier de fabrication.",
          "Soudure traversante de la carte fille et interfaçage direct sur le kit IUT Jipada.",
          "Calibration des seuils de basculement et validation expérimentale au GBF, multimètre et oscilloscope."
        ],
        en: [
          "Designed a multi-threshold comparator stage referenced to VREF driving 3 status LEDs from V_BATT.",
          "Full schematic capture, component placement, PCB routing, and fabrication files.",
          "Through-hole assembly and direct mating onto the Jipada carrier board.",
          "Threshold calibration and verification using function generator, multimeter, and oscilloscope."
        ]
      },
      takeaway: {
        fr: "Défi : assurer un routage propre sans croisements parasites sur une carte compacte et obtenir des basculements nets aux tensions critiques Li-Ion. Solution : organisation rationnelle des rails VREF / GND et calibration pas à pas au générateur de tension réglable.",
        en: "Challenge: routing clean, crosstalk-free tracks on a compact board with accurate Li-Ion voltage thresholds. Solution: clean VREF/GND bus layout and step-by-step sweep validation with a bench DC supply."
      },
      tools: ["KiCad", "Routage PCB", "Carte Jipada", "Dossier de fabrication", "Soudure traversante", "Comparateurs", "GBF", "Oscilloscope"],
      categories: ["KiCad & Hardware", "Concevoir"],
      butMacro: { fr: "Concevoir", en: "Design" },
      referentiel: {
        competence: {
          fr: "Compétence 1 — Concevoir : Concevoir la partie GEII d'un système",
          en: "Competency 1 — Design: Design the electrical & embedded subsystem"
        },
        note: {
          fr: "SAÉ S1 validant les fondamentaux de conception, routage et fabrication PCB.",
          en: "Year 1 project validating PCB schematic, layout, and assembly fundamentals."
        },
        acs: [
          { code: "AC11.01", fr: "Produire une analyse fonctionnelle d'un système simple.", en: "Produce a functional architecture analysis." },
          { code: "AC11.02", fr: "Réaliser un prototype pour des solutions techniques matérielles et/ou logicielles.", en: "Build a hardware and/or software prototype." },
          { code: "AC11.03", fr: "Rédiger un dossier de fabrication à partir d'un dossier de conception.", en: "Compile manufacturing files from a design package." }
        ]
      },
      images: [
        { type: "image", src: "assets/projets/testeur-batterie-photo.jpg", caption: { fr: "Carte fille testeur de batterie (3 LEDs rouge/jaune/vert) soudée et connectée au kit Jipada", en: "Soldered 3-LED battery tester daughterboard mated to the Jipada carrier" } },
        { type: "image", src: "assets/projets/testeur-batterie-pcb.jpg", caption: { fr: "Routage PCB complet (pistes V_BATT, VREF et seuils LEDs) — cliquez pour zoomer", en: "Complete PCB routing (V_BATT, VREF, and LED threshold nets) — click to zoom" } }
      ]
    },
    {
      id: "emulation-nfc",
      flagship: false,
      title: {
        fr: "Émulation NFC (13,56 MHz) & Maintenance Hardware",
        en: "NFC 13.56 MHz Emulation & Hardware Repair"
      },
      semester: { fr: "Projet Personnel", en: "Personal Project" },
      status: { fr: "Atelier Perso", en: "Personal Lab" },
      statusType: "perso",
      summary: {
        fr: "Expérimentation RF / émulation NFC 13,56 MHz sur Raspberry Pi Pico et STM32, couplée au diagnostic matériel et à la micro-soudure PCB hors cursus.",
        en: "13.56 MHz NFC tag emulation experiments on Raspberry Pi Pico and STM32, paired with component-level troubleshooting and console PCB repair."
      },
      context: {
        fr: "Démarche personnelle d'auto-formation continue en systèmes embarqués, radiofréquence sans contact et réparation électronique au composant.",
        en: "Self-directed embedded systems and RF learning project combined with practical component-level hardware diagnostics and repair."
      },
      highlights: {
        fr: [
          "Mise en œuvre d'une émulation de tags NFC à 13,56 MHz sur Raspberry Pi Pico et expérimentations sur STM32.",
          "Exploration des protocoles ISO 14443, des trames sans contact et de la programmation bas niveau.",
          "Diagnostic matériel méthodique, recherche de pannes d'alimentation et interventions de soudure CMS / traversante sur cartes électroniques grand public."
        ],
        en: [
          "Implemented 13.56 MHz NFC tag emulation on Raspberry Pi Pico alongside STM32 experiments.",
          "Studied ISO 14443 contactless frames, inductive coupling, and low-level timing constraints.",
          "Methodical hardware diagnostics, power-rail fault finding, and SMD/through-hole repair on consumer electronics PCBs."
        ]
      },
      takeaway: {
        fr: "Défi : respecter les timings stricts d'une porteuse 13,56 MHz en logiciel sur microcontrôleur grand public. Solution : optimisation bas niveau des routines critiques et compréhension fine du couplage antenne spirale / lecteur.",
        en: "Challenge: meeting tight 13.56 MHz contactless protocol timings in software on a general-purpose MCU. Solution: low-level timing optimization and hands-on analysis of spiral antenna coupling."
      },
      tools: ["Raspberry Pi Pico", "STM32", "NFC (13,56 MHz)", "Radiofréquence (RF)", "Diagnostic matériel", "Soudure CMS / PCB", "Multimètre"],
      categories: ["STM32 & Embarqué", "KiCad & Hardware", "Projets Persos"],
      butMacro: { fr: "Initiative Personnelle", en: "Personal Initiative" },
      referentiel: null,
      images: [
        { type: "image", src: "assets/projets/nfc-tag-13mhz.jpg", caption: { fr: "Antennes spirales NFC 13,56 MHz — expérimentations radiofréquence et émulation embarquée", en: "13.56 MHz NFC spiral antennas — contactless RF and embedded emulation experiments" } }
      ]
    },
    {
      id: "de-electronique",
      flagship: false,
      title: {
        fr: "Analyse & Dépannage du Dé Électronique",
        en: "Digital Electronic Die Troubleshooting"
      },
      semester: { fr: "SAÉ S1 · BUT 1", en: "Year 1 Lab Project (S1)" },
      status: { fr: "Validé", en: "Completed" },
      statusType: "done",
      summary: {
        fr: "Rétro-ingénierie par blocs fonctionnels d'une carte numérique discrète, mesures E/S à l'oscilloscope, diagnostic de panne et réparation.",
        en: "Block-level reverse engineering of a discrete digital logic PCB, oscilloscope I/O probing, fault isolation, and board repair."
      },
      context: {
        fr: "Intervention de vérification et dépannage sur une carte de dé électronique à logique discrète (compteur, horloge, décodeur) et afficheur 7 segments.",
        en: "Diagnostic and repair assignment on a discrete-logic electronic die PCB featuring clock, counter, decoder stages, and a 7-segment display."
      },
      highlights: {
        fr: [
          "Découpage structurel et analyse fonctionnelle de chaque bloc (horloge, compteur, décodage 7 segments).",
          "Application d'une procédure d'essais rigoureuse avec mesures des signaux d'entrées/sorties au GBF, multimètre et oscilloscope.",
          "Localisation précise du composant défaillant sur une carte en panne, rédaction du diagnostic et remise en état."
        ],
        en: [
          "Functional block partitioning (clock generator, counter, 7-segment decoder).",
          "Executed a methodical test procedure probing I/O logic signals with function generator, multimeter, and oscilloscope.",
          "Isolated the faulty IC on a defective board, documented the failure mode, and restored operation."
        ]
      },
      takeaway: {
        fr: "Défi : isoler une panne silencieuse sans remplacer les composants au hasard. Solution : méthode de remontée du signal bloc par bloc (alimentation → horloge → compteur → sortie 7 segments) directement transposable aux bancs de test industriels.",
        en: "Challenge: pinpointing a silent logic fault without blind part-swapping. Solution: applied structured signal-tracing from power rail through clock, counter, and display stages—a workflow directly transferable to industrial test benches."
      },
      tools: ["Oscilloscope", "GBF", "Multimètre", "Logique numérique", "Recherche de panne", "Soudure"],
      categories: ["KiCad & Hardware", "Vérifier"],
      butMacro: { fr: "Vérifier", en: "Verify & Test" },
      referentiel: {
        competence: {
          fr: "Compétence 2 — Vérifier : Vérifier la partie GEII d'un système",
          en: "Competency 2 — Verify: Test and verify electrical & embedded systems"
        },
        note: {
          fr: "SAÉ S1 dédiée aux essais métrologiques et au diagnostic de dysfonctionnements.",
          en: "Year 1 project dedicated to metrology testing and structured fault diagnosis."
        },
        acs: [
          { code: "AC12.01", fr: "Appliquer une procédure d'essais.", en: "Execute a structured test procedure." },
          { code: "AC12.02", fr: "Identifier un dysfonctionnement.", en: "Identify a system malfunction." },
          { code: "AC12.03", fr: "Décrire un dysfonctionnement.", en: "Document and describe a failure mode." }
        ]
      },
      images: [
        { type: "image", src: "assets/projets/de-electronique-v2.jpg", caption: { fr: "Carte du dé électronique analysée et dépannée au banc de mesure", en: "Discrete digital die PCB analyzed and repaired on the lab bench" } }
      ]
    },
    {
      id: "tracker-jipada",
      flagship: false,
      title: {
        fr: "Tracker de Lumière & Prototypage Carte Jipada",
        en: "Light Tracker Reverse Engineering & Jipada Build"
      },
      semester: { fr: "SAÉ BUT 1", en: "Year 1 Lab Project" },
      status: { fr: "Validé", en: "Completed" },
      statusType: "done",
      summary: {
        fr: "Rétro-ingénierie documentaire et protocole de vérification d'un tracker lumineux 5 V, combinés au montage/test de la carte de développement Jipada.",
        en: "Documentary reverse engineering and verification protocol of a 5 V optical light tracker, combined with Jipada development board assembly and testing."
      },
      context: {
        fr: "Travaux de prototypage matériel et de vérification documentaire permettant de maîtriser la soudure propre, les tests de continuité et l'analyse d'un système électromécanique existant.",
        en: "Hardware prototyping and reverse-engineering labs building rigor in through-hole soldering, continuity verification, and electromechanical analysis."
      },
      highlights: {
        fr: [
          "Assemblage par soudure traversante de la carte Jipada (support IUT pour STM32) selon le dossier de fabrication, suivi des tests de continuité et validation des LEDs au multimètre.",
          "Rétro-ingénierie documentaire d'un système suiveur de lumière 5 V (capteurs optiques, conditionnement et pilotage d'orientation).",
          "Mise en œuvre d'un protocole de vérification matérielle étape par étape."
        ],
        en: [
          "Through-hole assembly of the Jipada STM32 carrier board from manufacturing docs, followed by continuity checks and LED/I/O validation.",
          "Documentary reverse engineering of a 5 V optical sun-tracking unit (photodiodes, signal conditioning, motor steering).",
          "Executed a step-by-step hardware verification protocol."
        ]
      },
      takeaway: {
        fr: "Défi : garantir zéro défaut de soudure avant la première mise sous tension d'une carte support réutilisée toute l'année. Solution : contrôle visuel systématique, test de continuité hors tension entre rails d'alimentation et masse, puis validation progressive des entrées/sorties.",
        en: "Challenge: achieving zero solder defects before first power-up on a carrier board reused all year. Solution: strict visual inspection, unpowered rail-to-GND continuity testing, and progressive I/O bring-up."
      },
      tools: ["Soudure traversante", "Multimètre", "Rétro-ingénierie", "Protocole de tests", "Carte Jipada", "Capteurs optiques"],
      categories: ["KiCad & Hardware", "Vérifier"],
      butMacro: { fr: "Vérifier", en: "Verify & Test" },
      referentiel: {
        competence: {
          fr: "Compétence 2 — Vérifier : Vérifier la partie GEII d'un système",
          en: "Competency 2 — Verify: Test and verify electrical & embedded systems"
        },
        note: {
          fr: "Validation matérielle, continuité et vérification documentaire sur systèmes réels.",
          en: "Hardware verification, continuity checks, and reverse engineering on real systems."
        },
        acs: [
          { code: "AC12.01", fr: "Appliquer une procédure d'essais.", en: "Execute a structured test procedure." },
          { code: "AC12.02", fr: "Identifier un dysfonctionnement.", en: "Identify a system malfunction." }
        ]
      },
      images: [
        { type: "image", src: "assets/projets/trackeur.jpg", caption: { fr: "Système tracker de lumière 5 V soumis à rétro-ingénierie et protocole d'essais", en: "5 V optical light-tracking unit under reverse engineering and verification" } },
        { type: "image", src: "assets/projets/jipada.jpg", caption: { fr: "Carte Jipada assemblée et validée (continuité, E/S et Nucleo STM32)", en: "Assembled and verified Jipada carrier board with STM32 Nucleo" } }
      ]
    },
    {
      id: "malaxeur-industriel",
      flagship: false,
      title: {
        fr: "Commande & Essais d'un Malaxeur Industriel",
        en: "Industrial Mixer PLC Control & Testing"
      },
      semester: { fr: "SAÉ S2 · BUT 1", en: "Year 1 Lab Project (S2)" },
      status: { fr: "Validé", en: "Completed" },
      statusType: "done",
      summary: {
        fr: "Interface de pilotage sous Control Expert (vitesse, sens de rotation, position d'arrêt, température) et campagne d'essais sur banc industriel.",
        en: "PLC control interface built in Schneider Control Expert (speed, direction, indexed stop, temperature) and bench testing on an industrial mixer."
      },
      context: {
        fr: "Projet d'automatisme industriel en binôme visant à commander un malaxeur instrumenté en respectant les séquences de fonctionnement et de sécurité.",
        en: "Industrial automation project implementing safe control sequences on an instrumented industrial mixer test rig."
      },
      highlights: {
        fr: [
          "Programmation de l'interface de commande sous Control Expert (Schneider Electric) en GRAFCET / LADDER.",
          "Gestion de la vitesse de rotation, de l'inversion de sens, de la position d'arrêt indexée et du relevé de température.",
          "Exécution de la procédure d'essais complète et validation sécurité sur le pupitre matériel."
        ],
        en: [
          "Implemented PLC control sequences in Schneider Control Expert using GRAFCET / LADDER.",
          "Managed rotation speed, direction reversal, indexed stopping position, and temperature readout.",
          "Executed full acceptance testing and safety interlock checks on the physical control console."
        ]
      },
      takeaway: {
        fr: "Défi : sécuriser les transitions d'inversion de sens et l'arrêt d'urgence sur un actionneur industriel réel. Solution : verrouillage logique des transitions et validation rigoureuse de chaque cas limite sur la checklist d'essais.",
        en: "Challenge: guaranteeing safe direction reversals and emergency stops on real industrial hardware. Solution: strict state interlocks and methodical edge-case validation against the acceptance checklist."
      },
      tools: ["Control Expert", "GRAFCET / LADDER", "Automatisme industriel", "Procédure d'essais"],
      categories: ["Vérifier"],
      butMacro: { fr: "Vérifier", en: "Verify & Test" },
      referentiel: {
        competence: {
          fr: "Compétence 2 — Vérifier : Vérifier la partie GEII d'un système",
          en: "Competency 2 — Verify: Test and verify electrical & embedded systems"
        },
        note: {
          fr: "SAÉ S2 centrée sur l'application rigoureuse d'une procédure d'essais sur procédé industriel.",
          en: "Year 1 project focused on rigorous industrial test procedures."
        },
        acs: [
          { code: "AC12.01", fr: "Appliquer une procédure d'essais.", en: "Execute a structured test procedure." }
        ]
      },
      images: [
        { type: "image", src: "assets/projets/malaxeur.jpg", caption: { fr: "Banc malaxeur industriel instrumenté et son pupitre de commande", en: "Instrumented industrial mixer rig and control panel" } }
      ]
    }
  ],

  skills: [
    {
      icon: "cpu",
      title: { fr: "Embarqué, Code & Simulation", en: "Embedded Firmware & Simulation" },
      items: [
        { name: { fr: "Langage C embarqué", en: "Embedded C" }, highlight: true },
        { name: { fr: "STM32 (ARM Cortex-M / F303RE)", en: "STM32 (ARM Cortex-M / F303RE)" }, highlight: true },
        { name: { fr: "STM32CubeIDE & CubeMX", en: "STM32CubeIDE & CubeMX" }, highlight: true },
        { name: { fr: "MATLAB (Calcul & Simulation)", en: "MATLAB (Modeling & Simulation)" }, highlight: true },
        { name: { fr: "Raspberry Pi Pico", en: "Raspberry Pi Pico" }, highlight: false },
        { name: { fr: "VHDL & Quartus (FPGA MAX 10)", en: "VHDL & Quartus (MAX 10 FPGA)" }, highlight: false },
        { name: { fr: "GRAFCET / LADDER / Control Expert", en: "GRAFCET / LADDER / Control Expert" }, highlight: false }
      ]
    },
    {
      icon: "layers",
      title: { fr: "Conception Électronique & CAO", en: "Hardware Design & PCB CAD" },
      items: [
        { name: { fr: "KiCad (Schématique & Routage PCB)", en: "KiCad (Schematic & PCB Layout)" }, highlight: true },
        { name: { fr: "Dossier de fabrication (Gerber / BOM)", en: "Manufacturing Package (Gerber / BOM)" }, highlight: true },
        { name: { fr: "Soudure CMS & Traversante", en: "SMD & Through-Hole Soldering" }, highlight: true },
        { name: { fr: "Drivers Moteur (Pont en H / PWM)", en: "Motor Drivers (H-Bridge / PWM)" }, highlight: false },
        { name: { fr: "Électronique analogique & puissance", en: "Analog & Power Electronics" }, highlight: false }
      ]
    },
    {
      icon: "radio",
      title: { fr: "Protocoles & Radiofréquence", en: "Buses, Protocols & RF" },
      items: [
        { name: { fr: "Bus CAN 2.0A (125 kb/s)", en: "CAN 2.0A Bus (125 kb/s)" }, highlight: true },
        { name: { fr: "UART (USB-CDC / VT100)", en: "UART (USB-CDC / VT100)" }, highlight: true },
        { name: { fr: "SPI & I2C", en: "SPI & I2C" }, highlight: true },
        { name: { fr: "Bluetooth (HC-05)", en: "Bluetooth (HC-05)" }, highlight: false },
        { name: { fr: "Radiofréquence (RF HC-12)", en: "Sub-GHz RF (HC-12)" }, highlight: false },
        { name: { fr: "NFC (13,56 MHz)", en: "NFC (13.56 MHz)" }, highlight: false }
      ]
    },
    {
      icon: "activity",
      title: { fr: "Test, Analyse & Habilitations", en: "Validation, Instrumentation & Safety" },
      items: [
        { name: { fr: "Habilitation électrique B1V Mesurage", en: "Electrical Safety B1V (Lab Measurement)" }, highlight: true },
        { name: { fr: "Oscilloscope · GBF · Multimètre", en: "Oscilloscope · Function Gen · DMM" }, highlight: true },
        { name: { fr: "Microsoft Excel (Suivi, formules & données)", en: "Microsoft Excel (Data Analysis & Tracking)" }, highlight: true },
        { name: { fr: "Procédures d'essais & Validation", en: "Test Procedures & Hardware Bring-up" }, highlight: false },
        { name: { fr: "Analyse fonctionnelle & Rétro-ingénierie", en: "Functional Analysis & Reverse Engineering" }, highlight: false },
        { name: { fr: "Dépannage au composant", en: "Component-Level Debugging" }, highlight: false }
      ]
    }
  ],

  referentielBUT: [
    {
      macro: { fr: "Concevoir", en: "Design (Concevoir)" },
      filterId: "Concevoir",
      status: { fr: "Validé N1 · N2 en cours", en: "Level 1 Validated · L2 In Progress" },
      statusClass: "done",
      officialTitle: { fr: "Concevoir la partie GEII d'un système", en: "Design the electrical & embedded subsystem" },
      desc: {
        fr: "Mener une conception partielle intégrant une démarche projet, de l'analyse fonctionnelle au prototype fabriqué.",
        en: "Carry out system design from functional breakdown through KiCad PCB fabrication and firmware prototyping."
      },
      acs: [
        { code: "AC11.01", fr: "Produire une analyse fonctionnelle d'un système simple.", en: "Produce a functional architecture analysis." },
        { code: "AC11.02", fr: "Réaliser un prototype pour des solutions techniques matérielles et/ou logicielles.", en: "Build hardware and/or software prototypes." },
        { code: "AC11.03", fr: "Rédiger un dossier de fabrication à partir d'un dossier de conception.", en: "Compile a manufacturing package from design files." }
      ]
    },
    {
      macro: { fr: "Vérifier", en: "Verify (Vérifier)" },
      filterId: "Vérifier",
      status: { fr: "Validé N1", en: "Level 1 Validated" },
      statusClass: "done",
      officialTitle: { fr: "Vérifier la partie GEII d'un système", en: "Test and verify electrical & embedded systems" },
      desc: {
        fr: "Effectuer les tests et mesures nécessaires à la vérification matérielle, logicielle ou industrielle d'un système.",
        en: "Perform bench measurements, acceptance tests, and root-cause fault isolation on real hardware."
      },
      acs: [
        { code: "AC12.01", fr: "Appliquer une procédure d'essais.", en: "Execute a structured test procedure." },
        { code: "AC12.02", fr: "Identifier un dysfonctionnement.", en: "Identify a hardware or logic malfunction." },
        { code: "AC12.03", fr: "Décrire un dysfonctionnement.", en: "Document and communicate failure modes." }
      ]
    },
    {
      macro: { fr: "Maintenir", en: "Maintain (Maintenir)" },
      filterId: null,
      status: { fr: "En cours d'acquisition (BUT 2)", en: "In Progress (Year 2)" },
      statusClass: "wip",
      officialTitle: { fr: "Assurer le maintien en condition opérationnelle d'un système", en: "Ensure operational maintenance of a system" },
      desc: {
        fr: "Compétence approfondie en deuxième année (S3/S4) en complément des bases de diagnostic acquises en BUT 1.",
        en: "Developed throughout Year 2, building on Year 1 diagnostics and component-level debugging."
      },
      acs: []
    },
    {
      macro: { fr: "Implanter", en: "Deploy (Implanter)" },
      filterId: null,
      status: { fr: "En cours d'acquisition (BUT 2)", en: "In Progress (Year 2)" },
      statusClass: "wip",
      officialTitle: { fr: "Implanter un système matériel ou logiciel (Parcours ESE)", en: "Integrate & deploy embedded hardware/software (ESE)" },
      desc: {
        fr: "Compétence spécifique au parcours Électronique et Systèmes Embarqués, déployée sur les projets BUT 2 et le stage industriel.",
        en: "Core competency of the Embedded Systems track, applied across Year 2 builds and the upcoming industrial internship."
      },
      acs: []
    }
  ],

  formation: [
    {
      scene: "geii",
      bgTheme: "electronics",
      period: { fr: "09/2025 — Présent", en: "09/2025 — Present" },
      title: { fr: "BUT GEII — Parcours Électronique & Systèmes Embarqués (ESE)", en: "BUT GEII — Electronics & Embedded Systems (ESE)" },
      org: { fr: "IUT de Montpellier-Sète (Université de Montpellier)", en: "IUT de Montpellier-Sète (University of Montpellier)" },
      desc: {
        fr: "Électronique analogique, numérique et de puissance, systèmes embarqués STM32, CAO PCB (KiCad), MATLAB, bus industriels, automatique et habilitation B1V Mesurage.",
        en: "Analog, digital & power electronics, STM32 embedded C, KiCad PCB CAD, MATLAB, industrial buses, control systems, and B1V electrical lab certification."
      }
    },
    {
      scene: "plane",
      bgTheme: "planes",
      period: { fr: "Certification Aéronautique", en: "Aeronautics Certification" },
      title: { fr: "Brevet d'Initiation Aéronautique (BIA) — Mention Très Bien", en: "Aeronautics Initiation Certificate (BIA) — Highest Honors" },
      org: { fr: "Ministère de l'Éducation nationale / DGAC", en: "French Civil Aviation Authority (DGAC)" },
      desc: {
        fr: "Aérodynamique, mécanique du vol, connaissance des aéronefs, météorologie, navigation et réglementation aérienne.",
        en: "Aerodynamics, flight mechanics, aircraft systems, meteorology, navigation, and air regulations."
      }
    },
    {
      scene: "bac",
      bgTheme: "studies",
      period: { fr: "06/2025", en: "06/2025" },
      title: { fr: "Baccalauréat Général — Mention Bien", en: "French General Baccalaureate — Honors" },
      org: { fr: "Lycée Henri-IV, Béziers", en: "Lycée Henri-IV, Béziers" },
      desc: {
        fr: "Spécialités Mathématiques et Physique-Chimie.",
        en: "Majors in Mathematics and Physics-Chemistry."
      }
    }
  ],

  experiences: [
    {
      scene: "bde",
      bgTheme: "team",
      period: { fr: "09/2026 — Présent", en: "09/2026 — Present" },
      title: { fr: "Président — BDE GEII", en: "President — GEII Student Association (BDE)" },
      org: { fr: "IUT de Montpellier-Sète", en: "IUT de Montpellier-Sète" },
      desc: {
        fr: "Coordination d'un bureau de 7 membres représentant ~400 étudiants : suivi budgétaire (Excel), organisation d'événements, partenariats et interface avec la direction du département.",
        en: "Leading a 7-member executive board serving ~400 engineering students: budgeting (Excel), event planning, external partnerships, and faculty liaison."
      }
    },
    {
      scene: "pokawa",
      bgTheme: "work",
      period: { fr: "Étés 2025 & 2026 (Juin – Août)", en: "Summers 2025 & 2026 (Jun – Aug)" },
      title: { fr: "Employé Polyvalent & Responsable de Shift", en: "Shift Lead & Operations Crew" },
      org: { fr: "Pokawa, Béziers", en: "Pokawa, Béziers" },
      desc: {
        fr: "Autonomie complète sur le point de vente : gestion des services en flux tendu, fermetures seul, tenue de caisse, respect strict des procédures et gestion des aléas.",
        en: "Full shift autonomy during peak rushes: solo store closings, cash register accountability, SOP compliance, and real-time issue resolution."
      }
    },
    {
      scene: "agri",
      bgTheme: "work",
      period: { fr: "07/2024 — 08/2024", en: "07/2024 — 08/2024" },
      title: { fr: "Ouvrier Agricole Saisonnier", en: "Seasonal Agricultural Worker" },
      org: { fr: "Travaux en plein champ (récolte de maïs)", en: "Field Corn Harvesting" },
      desc: {
        fr: "Rigueur, ponctualité, endurance physique, respect des cadences soutenues et travail d'équipe en extérieur.",
        en: "Punctuality, physical endurance, high-pace field targets, and outdoor teamwork."
      }
    }
  ],

  interests: [
    {
      scene: "plane",
      bgTheme: "planes",
      photo: "assets/passions/passion-aero.jpg",
      photoClass: "aero-photo",
      photoCaption: {
        fr: "Vol découverte aéronautique (Robin DR400 F-BLRU) — BIA Mention Très Bien",
        en: "Aviation discovery flight (Robin DR400 F-BLRU) — Aeronautics Certificate (BIA)"
      },
      title: { fr: "Aéronautique & Tech", en: "Aerospace & Tech" },
      desc: {
        fr: "Culture aéronautique et spatiale (BIA Mention Très Bien), prototypage électronique personnel et veille active sur les systèmes embarqués.",
        en: "Aerospace & aviation culture (BIA Highest Honors), personal electronics prototyping, and active monitoring of embedded hardware."
      }
    },
    {
      scene: "martial",
      bgTheme: "martial",
      photo: "assets/passions/passion-martial.jpg",
      photoClass: "martial-photo",
      photoCaption: {
        fr: "Arts martiaux en club — Boxe thaïlandaise, kick-boxing et parcours JJB",
        en: "Club martial arts — Muay Thai, kick-boxing, and Brazilian Jiu-Jitsu background"
      },
      title: { fr: "Arts Martiaux", en: "Martial Arts" },
      desc: {
        fr: "Boxe thaïlandaise & kick-boxing en club (après un parcours en JJB) — discipline, rigueur et maîtrise de soi.",
        en: "Muay Thai & kick-boxing club training (following a Brazilian Jiu-Jitsu background) — discipline, focus, and composure."
      }
    },
    {
      scene: "book",
      bgTheme: "studies",
      photo: "assets/passions/passion-lecture.jpg",
      photoClass: "book-cover",
      photoCaption: {
        fr: "Lecture & Rhétorique — Simone Veil (Une vie), essais d'argumentation et philosophie",
        en: "Reading & Rhetoric — Simone Veil (Une vie), argumentation essays, and philosophy"
      },
      title: { fr: "Lecture & Rhétorique", en: "Reading & Rhetoric" },
      desc: {
        fr: "Essais d'argumentation, biographies, philosophie et littérature — esprit d'analyse critique et clarté d'expression.",
        en: "Argumentation essays, biographies, philosophy, and literature — critical thinking and structured technical communication."
      }
    }
  ]
};
