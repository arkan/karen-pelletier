export type Language = "en" | "fr";
export type PublicationGroup = "scholarly" | "workInProgress" | "thesis";
export type PublicationLinkKind = "pdf" | "article";
export type FeaturedRole = "latest" | "selected";

export interface PublicationLink {
    kind: PublicationLinkKind;
    href: string;
}

type LocalizedText = Record<Language, string>;

export interface PublicationRecord {
    id: string;
    group: PublicationGroup;
    displayDate: string;
    sortOrder: number;
    authors: string;
    title: string;
    titleLang: Language;
    type: LocalizedText;
    status: LocalizedText;
    source?: string;
    link?: PublicationLink;
    featured?: FeaturedRole;
}

export const contact = {
    email: "karen@karenpelletier.ch",
    linkedin: "https://www.linkedin.com/in/karen-pelletier-gen%C3%A8ve/",
    cv: "/documents/karen-pelletier-cv-en.pdf",
    portrait: "/images/karen-pelletier.jpg",
} as const;

export const publications: PublicationRecord[] = [
    {
        id: "great-yoga-split",
        group: "scholarly",
        displayDate: "—",
        sortOrder: 2027,
        authors: "Pelletier, K. & Venturini, T.",
        title: "The Great Yoga Split: Conspiritualism and the Crisis of Expertise",
        titleLang: "en",
        type: {
            en: "Peer-reviewed article",
            fr: "Article évalué par les pairs",
        },
        status: {
            en: "Under review",
            fr: "En cours d’évaluation",
        },
        source: "European Journal of Cultural Studies",
    },
    {
        id: "covid-vaccines-twitter",
        group: "scholarly",
        displayDate: "2026",
        sortOrder: 2026,
        authors: "Pelletier, K.",
        title: "Covid-19, vaccines, and controversies on Twitter: A study of ‘anti-anti-vaxxers’",
        titleLang: "en",
        type: {
            en: "Peer-reviewed article",
            fr: "Article évalué par les pairs",
        },
        status: {
            en: "Published",
            fr: "Publié",
        },
        source: "Journal of Digital Social Research, 8(2), 36–63.",
        link: {
            kind: "article",
            href: "https://publicera.kb.se/jdsr/article/view/51865",
        },
        featured: "latest",
    },
    {
        id: "social-network-health-interventions",
        group: "scholarly",
        displayDate: "2022",
        sortOrder: 2022,
        authors: "Zimmerli, V. & Pelletier, K.",
        title: "Social Network Health Interventions",
        titleLang: "en",
        type: {
            en: "Book chapter",
            fr: "Chapitre d’ouvrage",
        },
        status: {
            en: "Published",
            fr: "Publié",
        },
        source: "The International Encyclopedia of Health Communication. Wiley.",
    },
    {
        id: "cancer-types",
        group: "scholarly",
        displayDate: "2021",
        sortOrder: 2021,
        authors: "Pelletier, K. & Zimmerli, V.",
        title: "Cancer Types: Their Social Media Coverage, Incidence and Distortion in French-Speaking Countries of the West",
        titleLang: "en",
        type: {
            en: "Peer-reviewed article",
            fr: "Article évalué par les pairs",
        },
        status: {
            en: "Published",
            fr: "Publié",
        },
        source: "Health & New Media Research, 5(2), 190–219.",
        link: {
            kind: "pdf",
            href: "/documents/HNMR_vol5_no2_03.pdf",
        },
        featured: "selected",
    },
    {
        id: "media-digital-traces",
        group: "scholarly",
        displayDate: "2018",
        sortOrder: 2018.2,
        authors: "Pelletier, K., Baudrillart, M., Zimmerli, V. & Badillo, P.-Y.",
        title: "Traces médiatiques et traces numériques : le cas de la prévention et du contrôle des infections dans le monde francophone",
        titleLang: "fr",
        type: {
            en: "Conference proceedings",
            fr: "Actes de colloque",
        },
        status: {
            en: "Published",
            fr: "Publié",
        },
        source: "Réseaux sociaux, traces numériques et communication électronique, pp. 797–806.",
    },
    {
        id: "e-influencers-health",
        group: "scholarly",
        displayDate: "2018",
        sortOrder: 2018.1,
        authors: "Baudrillart, M., Pelletier, K., Zimmerli, V. & Badillo, P.-Y.",
        title: "Identification et typologie des e-influenceurs : analyse des flux d’information sur Twitter dans le domaine de la prévention en santé",
        titleLang: "fr",
        type: {
            en: "Conference proceedings",
            fr: "Actes de colloque",
        },
        status: {
            en: "Published",
            fr: "Publié",
        },
        source: "Réseaux sociaux, traces numériques et communication électronique, pp. 685–696.",
    },
    {
        id: "counterculture-platform-culture",
        group: "workInProgress",
        displayDate: "—",
        sortOrder: 2,
        authors: "Pelletier, K., Tuters, M. & Venturini, T.",
        title: "From Counterculture to Platform Culture: Vernacular Conspirituality in the Age of Recommendation Algorithms",
        titleLang: "en",
        type: {
            en: "Manuscript",
            fr: "Manuscrit",
        },
        status: {
            en: "In preparation",
            fr: "En préparation",
        },
    },
    {
        id: "health-social-media-mapping",
        group: "workInProgress",
        displayDate: "—",
        sortOrder: 1,
        authors: "Pelletier, K.",
        title: "Scientometric Mapping of Health and Social Media Platform Research",
        titleLang: "en",
        type: {
            en: "Manuscript",
            fr: "Manuscrit",
        },
        status: {
            en: "To be submitted",
            fr: "À soumettre",
        },
    },
    {
        id: "doctoral-thesis",
        group: "thesis",
        displayDate: "2023",
        sortOrder: 2023,
        authors: "Pelletier, K.",
        title: "Sociology and Digital Methods: The Case of Health on Social Media",
        titleLang: "en",
        type: {
            en: "Doctoral thesis",
            fr: "Thèse de doctorat",
        },
        status: {
            en: "Unpublished academic work",
            fr: "Travail académique non publié",
        },
        source: "University of Geneva.",
    },
];

export const profileCopy = {
    en: {
        lang: "en",
        locale: "en_US",
        title: "Karen Pelletier",
        description: "Social Media & Communication Researcher studying platforms, misinformation, expertise and digital publics.",
        role: "Social Media & Communication Researcher",
        navigation: {
            about: "About",
            research: "Research",
            publications: "Publications",
            teaching: "Teaching",
            contact: "Contact",
            menu: "Menu",
            closeMenu: "Close menu",
            skip: "Skip to content",
            primaryLabel: "Primary navigation",
            languageLabel: "Language",
            pageIndexLabel: "Page index",
            indexTitle: ["Research", "profile"],
        },
        heroAction: "Explore the research",
        about: {
            label: "01 / About",
            paragraphs: [
                "Karen Pelletier is a Postdoctoral Research Fellow in the Department of Media Studies at the University of Amsterdam, supported by an SNSF Postdoc.Mobility fellowship. Her current research examines how generative AI is reshaping creative work and cultural industries. Focusing on professional illustrators, she studies how European debates about AI governance and creative rights intersect with the ways artists use, negotiate, or resist generative AI in creative economies shaped by platforms and influence culture.",
                "Her broader research interests include conspiracy theories and conspirituality, with particular attention to how platform features and infrastructures shape their emergence, circulation, and transformation. Her previous research investigated health-related issues on social media. Her doctoral thesis used vaccination debates on Twitter and cancer-related content on Facebook and Instagram to examine the reciprocal relationships between social phenomena, platform features, and user practices.",
                "She holds a PhD in Social Sciences, specialising in Communication and Media Studies, from the University of Geneva. Her work draws on digital methods, controversy mapping, digital ethnography, visual network analysis, content analysis, and quali-quantitative approaches.",
            ],
            portraitAlt: "Portrait of Karen Pelletier",
            portraitCaption: "Academic profile",
        },
        research: {
            label: "02 / Research",
            paragraphs: [
                "Within UnMiSSeD—Understanding Misinformation and Science in Societal Debates—I studied the polarisation of yoga communities during the COVID-19 pandemic. The project follows how a split between conspiritualist and scientistic positions emerged and evolved after the crisis.",
                "Through digital ethnography, interviews with influencers, audiences and yoga teachers, and platform analysis, the research traces four trajectories in the post-pandemic reconfiguration of trust toward expert institutions.",
            ],
            themesLabel: "Research themes",
            themes: [
                "Social Media, Platforms & Digital Cultures",
                "Misinformation, Trust & Expertise",
                "Health Communication & Digital Publics",
            ],
            methods: "Digital methods · Digital ethnography · Visual network analysis · Qualitative–quantitative approaches",
        },
        publicationSelection: {
            label: "03 / Publications",
            badges: {
                latest: "Latest publication",
                selected: "Selected publication",
            },
            actions: {
                pdf: "Read PDF",
                article: "Read article",
            },
            viewArchive: "View all publications",
            counts: [
                ["06", "Scholarly works"],
                ["02", "Works in progress"],
                ["01", "Doctoral thesis"],
            ],
        },
        teaching: {
            label: "04 / Teaching · 2024—2026",
            courses: [
                "Social Media Strategy",
                "The Construction of Public Problems",
                "Digital Visual Culture",
                "Communication Practice",
                "Qualitative Methods Seminar",
            ],
            summary: "Earlier teaching includes research seminars, digital methods, organisational and crisis communication, media innovation, communication practice, and digital economy and society. I have also evaluated more than 40 master’s dissertations.",
        },
        contact: {
            label: "05 / Contact",
            body: "I welcome conversations about research collaborations, teaching, speaking engagements and media enquiries.",
            emailLabel: "Email Karen Pelletier",
            linkedin: "LinkedIn",
            cv: "Download CV · PDF",
        },
        footer: {
            rights: "Karen Pelletier",
            backToTop: "Back to top",
        },
        archive: {
            title: "Publications & scholarly work",
            description: "A complete record of approved publications, current manuscripts and doctoral research.",
            back: "Back to profile",
            actions: {
                pdf: "Open PDF",
                article: "Read article",
            },
            noLink: "Reference only",
            groups: {
                scholarly: "Scholarly publications",
                workInProgress: "Work in progress",
                thesis: "Doctoral thesis",
            },
        },
    },
    fr: {
        lang: "fr",
        locale: "fr_FR",
        title: "Karen Pelletier",
        description: "Chercheuse en médias sociaux et communication travaillant sur les plateformes, la désinformation, l’expertise et les publics numériques.",
        role: "Chercheuse en médias sociaux et communication",
        navigation: {
            about: "À propos",
            research: "Recherche",
            publications: "Publications",
            teaching: "Enseignement",
            contact: "Contact",
            menu: "Menu",
            closeMenu: "Fermer le menu",
            skip: "Aller au contenu",
            primaryLabel: "Navigation principale",
            languageLabel: "Langue",
            pageIndexLabel: "Sommaire de la page",
            indexTitle: ["Profil de", "recherche"],
        },
        heroAction: "Explorer la recherche",
        about: {
            label: "01 / À propos",
            paragraphs: [
                "Je suis chercheuse en médias sociaux et communication. Mes travaux examinent la manière dont les plateformes numériques transforment les connaissances publiques, la confiance et l’expertise. Je suis titulaire d’un doctorat en sciences sociales, spécialisation communication et médias, de l’Université de Genève. Ma thèse mobilisait les méthodes numériques pour étudier des discussions liées à la santé sur Twitter, Facebook et Instagram, notamment les controverses vaccinales et la visibilité de différents types de cancer.",
                "Dans le projet UnMiSSeD, j’ai étudié la polarisation des communautés du yoga pendant et après la pandémie de COVID-19, en retraçant la séparation entre positions conspiritualistes et scientistes grâce à l’ethnographie numérique, aux entretiens et à l’analyse des plateformes. Je combine méthodes numériques, analyse visuelle des réseaux, analyse de contenu et approches qualitatives et quantitatives.",
            ],
            portraitAlt: "Portrait de Karen Pelletier",
            portraitCaption: "Profil académique",
        },
        research: {
            label: "02 / Recherche",
            paragraphs: [
                "Dans le cadre d’UnMiSSeD—Understanding Misinformation and Science in Societal Debates—j’ai étudié la polarisation des communautés du yoga pendant la pandémie de COVID-19. Le projet analyse l’apparition d’une séparation entre positions conspiritualistes et scientistes, puis son évolution après la crise.",
                "À travers une ethnographie numérique, des entretiens avec des influenceurs, des publics et des professeurs de yoga, ainsi qu’une analyse des plateformes, cette recherche retrace quatre trajectoires de reconfiguration de la confiance envers les institutions expertes après la pandémie.",
            ],
            themesLabel: "Axes de recherche",
            themes: [
                "Médias sociaux, plateformes et cultures numériques",
                "Désinformation, confiance et expertise",
                "Communication en santé et publics numériques",
            ],
            methods: "Méthodes numériques · Ethnographie numérique · Analyse visuelle des réseaux · Approches qualitatives et quantitatives",
        },
        publicationSelection: {
            label: "03 / Publications",
            badges: {
                latest: "Dernière publication",
                selected: "Publication sélectionnée",
            },
            actions: {
                pdf: "Lire le PDF",
                article: "Lire l’article",
            },
            viewArchive: "Voir toutes les publications",
            counts: [
                ["06", "Travaux scientifiques"],
                ["02", "Travaux en cours"],
                ["01", "Thèse de doctorat"],
            ],
        },
        teaching: {
            label: "04 / Enseignement · 2024—2026",
            courses: [
                "Stratégie des médias sociaux",
                "La construction des problèmes publics",
                "Culture visuelle numérique",
                "Pratique de la communication",
                "Séminaire de méthodes qualitatives",
            ],
            summary: "Mes enseignements antérieurs couvrent notamment les séminaires de recherche, les méthodes numériques, la communication organisationnelle et de crise, l’innovation médiatique, la pratique de la communication, ainsi que l’économie et la société numériques. J’ai également évalué plus de 40 mémoires de master.",
        },
        contact: {
            label: "05 / Contact",
            body: "Je suis ouverte aux échanges autour de collaborations de recherche, de l’enseignement, de conférences et de demandes média.",
            emailLabel: "Envoyer un e-mail à Karen Pelletier",
            linkedin: "LinkedIn",
            cv: "Télécharger le CV · PDF (anglais)",
        },
        footer: {
            rights: "Karen Pelletier",
            backToTop: "Haut de page",
        },
        archive: {
            title: "Publications et travaux scientifiques",
            description: "Le relevé complet des publications approuvées, des manuscrits en cours et de la recherche doctorale.",
            back: "Retour au profil",
            actions: {
                pdf: "Ouvrir le PDF",
                article: "Lire l’article",
            },
            noLink: "Référence uniquement",
            groups: {
                scholarly: "Publications scientifiques",
                workInProgress: "Travaux en cours",
                thesis: "Thèse de doctorat",
            },
        },
    },
} as const;

export function getProfileCopy(language: Language) {
    return profileCopy[language];
}

export function getPublicationGroup(group: PublicationGroup) {
    return publications
        .filter((publication) => publication.group === group)
        .sort((a, b) => b.sortOrder - a.sortOrder);
}

export function isExternalUrl(href: string): boolean {
    return /^https?:\/\//.test(href);
}

export function getFeaturedPublications(): (PublicationRecord & { featured: FeaturedRole })[] {
    return publications
        .filter(
            (publication): publication is PublicationRecord & { featured: FeaturedRole } =>
                publication.featured !== undefined,
        )
        .sort((a, b) => b.sortOrder - a.sortOrder);
}
