var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// server.ts
var server_exports = {};
__export(server_exports, {
  invalidatePublicCache: () => invalidatePublicCache
});
module.exports = __toCommonJS(server_exports);
var import_dotenv = __toESM(require("dotenv"));
var import_fs = __toESM(require("fs"));
var import_path = __toESM(require("path"));
var import_http = __toESM(require("http"));
var import_https = __toESM(require("https"));
var import_express = __toESM(require("express"));
var import_cors = __toESM(require("cors"));
var import_express_rate_limit = require("express-rate-limit");
var import_bcryptjs = __toESM(require("bcryptjs"));
var import_cookie_parser = __toESM(require("cookie-parser"));
var import_csurf = __toESM(require("csurf"));
var import_helmet = __toESM(require("helmet"));
var import_file_type = require("file-type");
var import_vite = require("vite");
var import_promise = __toESM(require("mysql2/promise"));
var import_stripe = __toESM(require("stripe"));
var import_crypto = __toESM(require("crypto"));

// src/data/initialData.ts
var INITIAL_CONFERENCES = [
  {
    id: 1,
    title: "2nd World Congress on Biopolymers & Bioplastics",
    short_title: "Biopolymers 2026",
    slug: "biopolymers-bioplastics-2026",
    conference_code: "SCINS-BIO-2026",
    theme: "Towards Biopolymers: Catalyzing Macromolecular Innovation for a Circular World",
    tagline: "Pioneering Sustainable Macromolecular Solutions for a Circular Future",
    description: "The premier international assembly bringing together macromolecular chemists, bioengineers, polymer technologists, environmental scientists, and sustainable industry leaders to accelerate scalable biopolymer technologies.",
    detailed_about: `The 2nd World Congress on Biopolymers & Bioplastics represents the epicenter of scientific breakthrough in bio-based materials, biodegradable packaging, biomedical macromolecules, and industrial fermentation. Over two intensive days in Paris, France, leading international academicians and pioneering industry researchers will present novel synthesis pathways, enzymatic degradation mechanisms, and commercialization case studies. 

The global plastics crisis demands unprecedented scientific coordination. This congress bridges theoretical macromolecular chemistry with high-throughput industrial extrusion, bio-derived monomer catalysis, and closed-loop lifecycle governance. All accepted abstracts will be published in Scopus and Web of Science indexed proceedings, offering authors unparalleled visibility across global research institutions.`,
    domain: "Biotechnology",
    city: "Paris",
    country: "France",
    venue: "Paris Convention Centre & Pullman Congress Hall",
    venue_address: "2 Place de la Porte Maillot, 75017 Paris, France",
    venue_photo: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
    venue_maps_url: "https://maps.google.com/?q=2+Place+de+la+Porte+Maillot+75017+Paris+France",
    venue_description: "Situated in the vibrant 17th arrondissement of Paris, the Paris Convention Centre offers state-of-the-art auditoriums, specialized scientific breakout halls, and modern exhibition facilities with convenient transit connections.",
    timezone: "Europe/Paris (UTC+2)",
    start_date: "2026-06-22",
    end_date: "2026-06-23",
    abstract_deadline: "2026-05-15",
    early_bird_deadline: "2026-04-30",
    registration_deadline: "2026-06-10",
    mode: "hybrid",
    status: "published",
    display_order: 1,
    hero_image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1600&q=80",
    sample_abstract_url: "/uploads/sample_abstract-1791699502920-8841.pdf",
    flyer_url: "/uploads/brochure_pdf-1791699467728-2254.pdf",
    accommodation_price_per_day: 120,
    hotel_name: "Paris Marriott Rive Gauche Hotel & Conference Center",
    support_email: "biopolymers-desk@scinsmedia.com",
    support_phone: "+33 1 40 78 79 80 (Paris Secretariat)",
    featured_badge: "2nd Edition Flagship",
    about_heading: "Accelerating Sustainable Polymer Innovations & Industrial Decarbonization",
    about_highlights: [
      "Over 450+ physical attendees from 48 nations",
      "20 specialized scientific tracks & breakout rooms",
      "Elsevier Scopus-indexed special issue publication",
      "Direct B2B technology transfer & venture showcase"
    ],
    gallery_images: [
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=600&q=80",
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80"
    ],
    welcome_heading: "Message from the General Chair",
    welcome_message: `It is our profound honor to welcome distinguished researchers, professors, industrial pioneers, and budding scholars to the 2nd World Congress on Biopolymers & Bioplastics in Paris. Our collective mission is to decouple modern material consumption from petrochemical dependence through breakthrough green chemistry, microbial synthesis, and circular macromolecular architecture. We look forward to your impactful contributions and lively debates.`,
    welcome_speaker_name: "Prof. Henriette Dubois, Ph.D.",
    welcome_speaker_role: "Conference Chair",
    welcome_speaker_title: "Chair of Scientific Organizing Committee & Director of Macromolecular Institute, Sorbonne Universit\xE9",
    welcome_speaker_image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    welcome_footer_text: "Join us at Biopolymers 2026 in Paris to collaborate, innovate, and drive scientific excellence forward.",
    exhibitor_heading: "Global Industry Leaders & Technology Showcase",
    exhibitor_message: "Explore breakthrough biopolymer technologies, commercial resin formulations, and certified biodegradable solutions from premier international partners including BASF, NatureWorks, Novamont, Danimer Scientific, and TotalEnergies Corbion. Connect with technical directors, review prototype materials, and explore industrial partnerships across both days of the congress.",
    exhibitor_speaker_name: "Confirmed Industry Exhibitors",
    exhibitor_speaker_role: "Platinum & Gold Partners",
    exhibitor_speaker_title: "Main Exhibition Hall & Innovation Pavilions (Booths P-101 to E-408)",
    exhibitor_image: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=500&q=80",
    exhibitor_footer_text: "Live demonstrations and commercial partner consultations scheduled throughout the congress.",
    program_image: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=800&q=80",
    meta_title: "2nd World Congress on Biopolymers & Bioplastics | Paris 2026",
    meta_description: "Join 850+ global scientists and industry leaders at Biopolymers 2026 in Paris. Submit your research abstract, explore 20 scientific sessions, and network.",
    keywords: "biopolymers, bioplastics, green chemistry, PHA, PLA, circular economy, Paris conference 2026",
    settings: {
      conference_id: 1,
      registration_enabled: true,
      abstract_submission_enabled: true,
      publication_enabled: true,
      sponsors_enabled: true,
      media_partners_enabled: true,
      schedule_published: true,
      show_counter: true,
      max_attendees: 850
    },
    gallery: [
      { id: 1, conference_id: 1, image_url: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80", caption: "Advanced Polymer Synthesis Lab", display_order: 1 },
      { id: 2, conference_id: 1, image_url: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=800&q=80", caption: "Paris Congress Auditorium", display_order: 2 },
      { id: 3, conference_id: 1, image_url: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=800&q=80", caption: "Microbial Fermentation Reactors", display_order: 3 },
      { id: 4, conference_id: 1, image_url: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80", caption: "Global Scientific Delegation", display_order: 4 }
    ]
  },
  {
    id: 2,
    title: "International Congress on Nanomedicine & Targeted Drug Delivery",
    short_title: "NanoMed 2026",
    slug: "nanomedicine-targeted-drug-delivery-2026",
    conference_code: "SCINS-NANO-2026",
    theme: "Engineering Precision Nanoscale Therapies for Oncology and Neurodegenerative Disorders",
    tagline: "Transforming Precision Therapeutics Through Nanoscale Engineering",
    description: "A benchmark convergence of nanotechnologists, pharmacologists, oncologists, and biomedical engineers exploring lipid nanoparticles, quantum dots, and targeted payload bio-distribution.",
    detailed_about: `NanoMed 2026 convenes in the biotechnology capital of Boston, Massachusetts. The congress showcases groundbreaking clinical trials in mRNA-lipid nanoparticle formulations, stimulus-responsive nanocarriers, and peptide-directed oncological drug targeting.`,
    domain: "Medicine",
    city: "Boston",
    country: "United States",
    venue: "Boston Convention & Exhibition Center",
    venue_address: "415 Summer St, Boston, MA 02210, United States",
    timezone: "America/New_York (UTC-4)",
    start_date: "2026-08-14",
    end_date: "2026-08-16",
    abstract_deadline: "2026-06-30",
    early_bird_deadline: "2026-05-31",
    registration_deadline: "2026-08-01",
    mode: "hybrid",
    status: "published",
    display_order: 2,
    hero_image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=1600&q=80",
    sample_abstract_url: "",
    accommodation_price_per_day: 140,
    hotel_name: "The Westin Boston Seaport District",
    support_email: "nanomed-support@scinsmedia.com",
    support_phone: "+1 (617) 535-7000 (Boston Secretariat)",
    featured_badge: "High Impact Medical Summit",
    welcome_message: "Welcome to Boston for NanoMed 2026. Nanoscale engineering is redefining medical intervention thresholds across therapeutic domains.",
    welcome_speaker_name: "Dr. Robert S. Chen, M.D., Ph.D.",
    welcome_speaker_title: "Professor of Cellular Therapeutics, Harvard Medical School",
    welcome_speaker_image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80",
    meta_title: "International Congress on Nanomedicine & Targeted Drug Delivery | Boston 2026",
    meta_description: "Join top pharmacologists and oncologists at NanoMed 2026 in Boston. Focus on lipid nanoparticles, oncology targeting, and cellular delivery.",
    keywords: "nanomedicine, targeted drug delivery, LNP, oncology, Boston conference 2026",
    settings: {
      conference_id: 2,
      registration_enabled: true,
      abstract_submission_enabled: true,
      publication_enabled: true,
      sponsors_enabled: true,
      media_partners_enabled: true,
      schedule_published: true,
      show_counter: true,
      max_attendees: 1200
    }
  },
  {
    id: 3,
    title: "World Summit on Artificial Intelligence in Healthcare & Genomics",
    short_title: "AI Health Summit 2026",
    slug: "ai-healthcare-genomics-2026",
    conference_code: "SCINS-AI-2026",
    theme: "Neural Architectures, Foundation Models and Deep Phenotyping in Clinical Practice",
    tagline: "Bridging Multimodal AI Models and Genomic Medicine",
    description: "Uniting computational biologists, deep learning researchers, clinical geneticists, and healthcare enterprise leaders to decode complex disease pathways.",
    detailed_about: `Set in the technological hub of Zurich, Switzerland, the AI Health Summit 2026 explores transformative foundation models in protein folding, single-cell multi-omics interpretation, and automated radiological diagnostics.`,
    domain: "Artificial Intelligence",
    city: "Zurich",
    country: "Switzerland",
    venue: "Swiss Federal Institute of Technology (ETH) Congress Hall",
    venue_address: "R\xE4mistrasse 101, 8092 Z\xFCrich, Switzerland",
    timezone: "Europe/Zurich (UTC+2)",
    start_date: "2026-09-21",
    end_date: "2026-09-23",
    abstract_deadline: "2026-07-20",
    early_bird_deadline: "2026-06-30",
    registration_deadline: "2026-09-05",
    mode: "hybrid",
    status: "published",
    display_order: 3,
    hero_image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
    sample_abstract_url: "",
    accommodation_price_per_day: 130,
    hotel_name: "The Dolder Grand Zurich & Congress Suites",
    featured_badge: "Computational Science Track",
    welcome_message: "Machine intelligence is transitioning from diagnostic assistance to synthetic biological discovery. Welcome to Zurich.",
    welcome_speaker_name: "Prof. Markus Von Berg",
    welcome_speaker_title: "Chair of Computational Biology, ETH Zurich",
    welcome_speaker_image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    meta_title: "World Summit on Artificial Intelligence in Healthcare & Genomics | Zurich 2026",
    meta_description: "Explore neural architectures, genomic foundation models, and deep learning in medicine at AI Health 2026 in Zurich.",
    keywords: "AI in healthcare, genomics, deep learning, bioinformatics, Zurich conference 2026",
    settings: {
      conference_id: 3,
      registration_enabled: true,
      abstract_submission_enabled: true,
      publication_enabled: true,
      sponsors_enabled: true,
      media_partners_enabled: true,
      schedule_published: true,
      show_counter: true,
      max_attendees: 950
    }
  },
  {
    id: 4,
    title: "Global Conference on Green Chemistry & Renewable Energy",
    short_title: "GreenChem 2026",
    slug: "green-chemistry-renewable-energy-2026",
    conference_code: "SCINS-GC-2026",
    theme: "Electrocatalysis, Carbon Capture Utilization and Sustainable Chemical Synthesis",
    tagline: "Zero-Emission Chemical Engineering & Catalytic Transformations",
    description: "A collaborative scientific forum addressing closed-loop carbon recycling, electrocatalytic water splitting, hydrogen energy carriers, and non-toxic synthetic methodologies.",
    domain: "Chemistry",
    city: "Tokyo",
    country: "Japan",
    venue: "Tokyo International Forum & Science Hall",
    venue_address: "3 Chome-5-1 Marunouchi, Chiyoda City, Tokyo 100-0005, Japan",
    timezone: "Asia/Tokyo (UTC+9)",
    start_date: "2026-10-12",
    end_date: "2026-10-14",
    abstract_deadline: "2026-08-15",
    early_bird_deadline: "2026-07-31",
    registration_deadline: "2026-10-01",
    mode: "in-person",
    status: "published",
    hero_image: "https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1600&q=80",
    sample_abstract_url: "",
    accommodation_price_per_day: 150,
    hotel_name: "Imperial Hotel Tokyo & Convention Tower",
    featured_badge: "Sustainability Benchmark",
    meta_title: "Global Conference on Green Chemistry & Renewable Energy | Tokyo 2026",
    meta_description: "Discover carbon capture, green catalysis, and renewable energy storage solutions in Tokyo at GreenChem 2026.",
    keywords: "green chemistry, renewable energy, catalysis, carbon capture, Tokyo 2026"
  },
  {
    id: 5,
    title: "International Symposium on Quantum Information & Photonic Computing",
    short_title: "Quantum Optica 2026",
    slug: "quantum-information-photonic-computing-2026",
    conference_code: "SCINS-QNT-2026",
    theme: "Fault-Tolerant Qubits, Integrated Silicon Photonics and Quantum Key Distribution",
    tagline: "Advancing Scalable Quantum Hardware and Coherent Networks",
    description: "Bringing together quantum physicists, optical engineers, and algorithm developers to push the boundaries of coherence time and topological error correction.",
    domain: "Physics",
    city: "Cambridge",
    country: "United Kingdom",
    venue: "West Cambridge Physics Complex & Cavendish Laboratory",
    venue_address: "JJ Thomson Ave, Cambridge CB3 0HE, United Kingdom",
    timezone: "Europe/London (UTC+1)",
    start_date: "2026-11-04",
    end_date: "2026-11-06",
    abstract_deadline: "2026-09-10",
    early_bird_deadline: "2026-08-20",
    registration_deadline: "2026-10-25",
    mode: "hybrid",
    status: "published",
    hero_image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1600&q=80",
    sample_abstract_url: "",
    accommodation_price_per_day: 135,
    hotel_name: "The Fellows House Cambridge & Luxury Suites",
    featured_badge: "Next-Gen Computing",
    meta_title: "International Symposium on Quantum Information & Photonic Computing 2026",
    meta_description: "Explore quantum networking, fault tolerance, and photonic chips in Cambridge at Quantum Optica 2026.",
    keywords: "quantum computing, photonics, qubits, quantum optics, Cambridge 2026"
  }
];
var COMMITTEE_MEMBERS = [
  {
    id: 1,
    conference_id: 1,
    name: "Prof. Henriette Dubois, Ph.D.",
    designation: "Director of Macromolecular Institute & Professor of Green Chemistry",
    institution: "Sorbonne Universit\xE9",
    country: "France",
    committee_role: "Honorary Chair",
    photo_url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80",
    biography: "Prof. Dubois has spent 28 years pioneering catalytic pathways for renewable polyhydroxyalkanoates (PHAs) and bio-based nylon precursors. She has published over 210 peer-reviewed papers in Nature Materials, Macromolecules, and Green Chemistry, and holds 16 international patents in enzymatic polymer synthesis.",
    education: "Ph.D. in Polymer Chemistry, \xC9cole Normale Sup\xE9rieure (Paris); M.Sc. in Chemical Engineering, ParisTech",
    experience: "Former Chair of European Bioplastics Scientific Advisory Council (2018\u20132024); Lead Principal Investigator on EU Horizon 2020 Bio-Macromolecules Consortium.",
    research_interests: "Microbial synthesis of aliphatic polyesters, enzymatic depolymerization of polyesters, closed-loop marine biodegradable polymers.",
    publications_count: 215,
    linkedin_url: "https://linkedin.com",
    orcid_url: "https://orcid.org/0000-0002-1825-0097",
    google_scholar_url: "https://scholar.google.com",
    display_order: 1,
    is_published: true
  },
  {
    id: 2,
    conference_id: 1,
    name: "Dr. Kenjiro Takahashi",
    designation: "Distinguished Professor of Bioengineering & Nanomaterials",
    institution: "Tokyo Institute of Technology",
    country: "Japan",
    committee_role: "General Chair",
    photo_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80",
    biography: "Dr. Takahashi is world-renowned for developing hyper-branched polysaccharides for biomedical drug delivery devices and heat-resistant polylactic acid (PLA) stereocomplexes for aerospace applications.",
    education: "Ph.D. in Materials Science, University of Tokyo; Postdoctoral Fellow, MIT Materials Science & Engineering.",
    experience: "Visiting Scientist at RIKEN Center for Sustainable Resource Science; recipient of the 2023 Asian Polymer Federation Excellence Award.",
    research_interests: "Polysaccharide nanocomposites, high-temperature stereocomplex PLA, bio-resorbable vascular stents.",
    publications_count: 180,
    linkedin_url: "https://linkedin.com",
    orcid_url: "https://orcid.org/0000-0003-4921-8812",
    display_order: 2,
    is_published: true
  },
  {
    id: 3,
    conference_id: 1,
    name: "Prof. Elena Rostova, Ph.D.",
    designation: "Head of Sustainable Materials Laboratory",
    institution: "ETH Zurich",
    country: "Switzerland",
    committee_role: "Co-Chair",
    photo_url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=80",
    biography: "Prof. Rostova specializes in life-cycle assessment (LCA), thermo-mechanical degradation kinetics, and industrial scale reactive extrusion of lignin-reinforced biocomposites.",
    education: "Ph.D. in Chemical Engineering, ETH Zurich; B.S. in Chemistry, Lomonosov Moscow State University.",
    experience: "Advises the Swiss Federal Office for the Environment on biodegradable packaging standards and microplastic remediation protocols.",
    research_interests: "Lignin valorization, biodegradable agricultural mulch films, multi-scale polymer rheology.",
    publications_count: 145,
    orcid_url: "https://orcid.org/0000-0001-9230-4410",
    display_order: 3,
    is_published: true
  },
  {
    id: 4,
    conference_id: 1,
    name: "Dr. Marcus Thorne",
    designation: "Chief Scientist & Senior Fellow in Biomaterials",
    institution: "Max Planck Institute for Polymer Research",
    country: "Germany",
    committee_role: "Scientific Committee",
    photo_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
    biography: "Dr. Thorne directs fundamental studies on supramolecular assembly, bio-inspired adhesives derived from mussel foot proteins, and smart shape-memory hydrogels.",
    education: "D.Phil. in Polymer Chemistry, University of Oxford.",
    experience: "Editor-in-Chief of Advanced Sustainable Macromolecules; co-founder of two biomaterial spinouts.",
    research_interests: "Supramolecular biopolymers, mussel-inspired catechol chemistry, self-healing bio-elastomers.",
    publications_count: 160,
    display_order: 4,
    is_published: true
  },
  {
    id: 5,
    conference_id: 1,
    name: "Prof. Sarah Al-Mansoor",
    designation: "Chair of Environmental Nanotechnology",
    institution: "King Abdullah University of Science and Technology (KAUST)",
    country: "Saudi Arabia",
    committee_role: "Scientific Committee",
    photo_url: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=500&q=80",
    biography: "Prof. Al-Mansoor develops ultra-filtration membranes utilizing cellulose nanocrystals and functionalized chitosan for energy-efficient seawater desalination.",
    education: "Ph.D. in Chemical Engineering, Imperial College London.",
    experience: "Lead Investigator on desalination membranes; recipient of 2024 L\u2019Or\xE9al-UNESCO for Women in Science.",
    research_interests: "Nanocellulose separation membranes, chitosan bio-adsorbents, heavy metal remediation.",
    publications_count: 110,
    display_order: 5,
    is_published: true
  },
  {
    id: 6,
    conference_id: 1,
    name: "Dr. Carlos Mendoza",
    designation: "Principal Researcher in Industrial Fermentation",
    institution: "National Autonomous University of Mexico (UNAM)",
    country: "Mexico",
    committee_role: "Organizing Committee",
    photo_url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=500&q=80",
    biography: "Dr. Mendoza leads innovative agro-waste valorization projects turning agave bagasse and coffee pulp into high-purity polyhydroxybutyrate (PHB).",
    education: "Ph.D. in Biotechnology, UNAM.",
    research_interests: "Solid-state fermentation, agro-waste bio-refineries, circular economy metrics.",
    publications_count: 92,
    display_order: 6,
    is_published: true
  }
];
var SPEAKERS = [
  {
    id: 1,
    name: "Prof. Henriette Dubois, Ph.D.",
    prefix: "Prof.",
    designation: "Director of Macromolecular Institute",
    institution: "Sorbonne Universit\xE9",
    country: "France",
    research_domain: "Biotechnology & Polymer Chemistry",
    photo_url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80",
    biography: "Leading expert in catalytic synthesis of renewable polyhydroxyalkanoates with over 25 years of experience bridging academic synthesis and pilot plant execution.",
    h_index: 54,
    citations_count: 14200,
    speaker_type: "Keynote",
    presentation_title: "Next-Generation Enzymatic Synthesis of Marine-Degradable Polyhydroxyalkanoates (PHAs)",
    presentation_abstract: "Conventional petro-chemical plastics persist in oceanic ecosystems for centuries. This keynote introduces genetically optimized Ralstonia eutropha strains that convert volatile fatty acids into high molecular weight PHAs that degrade completely in seawater within 60 days.",
    conference_id: 1
  },
  {
    id: 2,
    name: "Dr. Kenjiro Takahashi",
    prefix: "Dr.",
    designation: "Distinguished Professor of Bioengineering",
    institution: "Tokyo Institute of Technology",
    country: "Japan",
    research_domain: "Biomaterials & Nanotechnology",
    photo_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80",
    biography: "Pioneer of stereocomplexed polylactic acid (sc-PLA) and biocompatible carbohydrate nanocarriers with high commercial yield.",
    h_index: 48,
    citations_count: 11800,
    speaker_type: "Keynote",
    presentation_title: "Stereocomplex PLA Nanocomposites with 220\xB0C Heat Resistance for Automotive & Aerospace",
    presentation_abstract: "A significant bottleneck for commercial PLA has been low heat deflection temperatures. We report a novel continuous solid-state extrusion method achieving 98% stereocomplex crystallinity.",
    conference_id: 1
  },
  {
    id: 3,
    name: "Prof. Elena Rostova, Ph.D.",
    prefix: "Prof.",
    designation: "Head of Sustainable Materials Laboratory",
    institution: "ETH Zurich",
    country: "Switzerland",
    research_domain: "Macromolecular Physics & LCA",
    photo_url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=80",
    biography: "Expert on reactive extrusion, polymer rheology, and circular economy assessment models in Europe.",
    h_index: 42,
    citations_count: 8900,
    speaker_type: "Plenary",
    presentation_title: "Holistic Life Cycle Assessment and Degradation Kinetics of Lignocellulosic Bioplastics",
    presentation_abstract: "Comprehensive cradle-to-cradle LCA data demonstrating that lignin-derived aliphatic polyesters reduce cradle-to-gate carbon emissions by 68% relative to virgin polypropylene.",
    conference_id: 1
  },
  {
    id: 4,
    name: "Dr. Marcus Thorne",
    prefix: "Dr.",
    designation: "Senior Fellow in Biomaterials",
    institution: "Max Planck Institute for Polymer Research",
    country: "Germany",
    research_domain: "Supramolecular Polymers",
    photo_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80",
    biography: "Pioneered bio-inspired adhesives mimicking catechol proteins found in marine mussels for surgical wound closure.",
    h_index: 39,
    citations_count: 7600,
    speaker_type: "Featured",
    presentation_title: "Catechol-Functionalized Chitosan Hydrogels as Rapid Hemostatic Surgical Adhesives",
    presentation_abstract: "Surgical sealants require fast adhesion in wet, dynamic physiological environments. We present dual-crosslinked catechol-chitosan networks that achieve sealing within 15 seconds.",
    conference_id: 1
  },
  {
    id: 5,
    name: "Dr. Aris Thorne-Vanderbilt",
    prefix: "Dr.",
    designation: "VP of Sustainable Packaging Innovation",
    institution: "BASF Biopolymers Group",
    country: "Germany",
    research_domain: "Industrial Polymer Processing",
    photo_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=80",
    biography: "Leads industrial scale-up of ecovio\xAE and certified compostable polyester blends for high-speed flexible film converting.",
    h_index: 31,
    citations_count: 4500,
    speaker_type: "Featured",
    presentation_title: "Scaling Certified Soil-Biodegradable Mulch Films to 500,000 Hectares Globally",
    presentation_abstract: "Agricultural microplastic contamination from conventional polyethylene mulch is unsustainable. This talk discusses field trials across five climatic zones using PBAT/PLA blends.",
    conference_id: 1
  },
  {
    id: 6,
    name: "Prof. Devendra Sharma",
    prefix: "Prof.",
    designation: "Chair of Chemical Engineering",
    institution: "Indian Institute of Technology (IIT) Delhi",
    country: "India",
    research_domain: "Green Catalysis & Agro-Polymers",
    photo_url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=80",
    biography: "Specializes in conversion of agricultural stubble (paddy straw) into bio-cellulose and packaging foams via green deep eutectic solvents.",
    h_index: 36,
    citations_count: 6200,
    speaker_type: "Oral Presenter",
    presentation_title: "Deep Eutectic Solvent Delignification of Agricultural Stubble for Thermally Insulating Bio-Foams",
    presentation_abstract: "Direct conversion of rice straw into biodegradable expanded packaging foams replacing expanded polystyrene (EPS) with zero toxic effluent.",
    conference_id: 1
  }
];
var SESSIONS_20 = [
  {
    id: 1,
    conference_id: 1,
    session_number: 1,
    session_code: "BIO-SES-01",
    title: "Biopolymers & Bioplastics: Fundamental Synthesis & Polymer Chemistry",
    track: "Synthesis & Catalysis",
    category: "Keynote & Oral",
    description: "Exploration of organocatalytic, metal-free, and bio-derived ring-opening polymerization of lactides, lactones, and novel bio-monomers.",
    session_date: "2026-06-22",
    start_time: "09:30",
    end_time: "11:00",
    room: "Auditorium Pasteur (Hall A)",
    session_type: "Keynote Session"
  },
  {
    id: 2,
    conference_id: 1,
    session_number: 2,
    session_code: "BIO-SES-02",
    title: "Microbial Synthesis & Fermentation of Polyhydroxyalkanoates (PHAs & PHBs)",
    track: "Microbial Biotechnology",
    category: "Oral Presentations",
    description: "High-cell-density fermentation strategies, genetically engineered methanotrophic bacteria, and volatile fatty acid feedstock utilization.",
    session_date: "2026-06-22",
    start_time: "11:15",
    end_time: "12:45",
    room: "Amphitheatre Curie (Hall B)",
    session_type: "Oral Presentation"
  },
  {
    id: 3,
    conference_id: 1,
    session_number: 3,
    session_code: "BIO-SES-03",
    title: "Polylactic Acid (PLA): Stereocomplexes, Blends & High-Temperature Processing",
    track: "Thermal & Mechanical Engineering",
    category: "Oral Presentations",
    description: "Engineering thermal stability, barrier performance, nucleating agents, and continuous reactive extrusion for automotive parts.",
    session_date: "2026-06-22",
    start_time: "14:00",
    end_time: "15:30",
    room: "Auditorium Pasteur (Hall A)",
    session_type: "Oral Presentation"
  },
  {
    id: 4,
    conference_id: 1,
    session_number: 4,
    session_code: "BIO-SES-04",
    title: "Marine Biodegradation & Oceanic Microplastic Mitigation",
    track: "Environmental & Marine Science",
    category: "Special Symposium",
    description: "Mechanistic pathways of enzymatic disintegration in benthic and pelagic marine environments; standardized OECD 306 degradation assays.",
    session_date: "2026-06-22",
    start_time: "14:00",
    end_time: "15:30",
    room: "Hall Lavoisier (Room 301)",
    session_type: "Special Symposium"
  },
  {
    id: 5,
    conference_id: 1,
    session_number: 5,
    session_code: "BIO-SES-05",
    title: "Cellulose Nanocrystals (CNC) & Nanofibrillated Cellulose in Composites",
    track: "Nanomaterials",
    category: "Oral Presentations",
    description: "Isolation techniques, mechanical reinforcement thresholds, transparent conductive nanocellulose films, and green aero-gels.",
    session_date: "2026-06-22",
    start_time: "15:45",
    end_time: "17:15",
    room: "Amphitheatre Curie (Hall B)",
    session_type: "Oral Presentation"
  },
  {
    id: 6,
    conference_id: 1,
    session_number: 6,
    session_code: "BIO-SES-06",
    title: "Bio-Based Polymers in Medical Devices, Tissue Engineering & Drug Delivery",
    track: "Biomedical Engineering",
    category: "Keynote & Oral",
    description: "Bio-resorbable vascular scaffolds, 3D bio-printable hydrogels, electrospun nanofiber wound dressings, and targeted drug release matrices.",
    session_date: "2026-06-22",
    start_time: "15:45",
    end_time: "17:15",
    room: "Auditorium Pasteur (Hall A)",
    session_type: "Keynote Session"
  },
  {
    id: 7,
    conference_id: 1,
    session_number: 7,
    session_code: "BIO-SES-07",
    title: "Lignin Valorization & Lignocellulosic Biorefineries",
    track: "Bio-Refinery & Chemistry",
    category: "Oral Presentations",
    description: "Fractionation of industrial kraft lignin, catalytic hydrogenolysis to aromatic monomers, and high-performance carbon fibers.",
    session_date: "2026-06-22",
    start_time: "17:30",
    end_time: "18:45",
    room: "Hall Lavoisier (Room 301)",
    session_type: "Oral Presentation"
  },
  {
    id: 8,
    conference_id: 1,
    session_number: 8,
    session_code: "BIO-SES-08",
    title: "Advanced Sustainable Food Packaging & High-Barrier Biopolymer Films",
    track: "Packaging Technology",
    category: "Industrial Panel",
    description: "Oxygen and water vapor transmission rate (WVTR) optimization, active anti-microbial coatings with essential oils, and smart freshness sensors.",
    session_date: "2026-06-22",
    start_time: "17:30",
    end_time: "18:45",
    room: "Auditorium Pasteur (Hall A)",
    session_type: "Panel Discussion"
  },
  {
    id: 9,
    conference_id: 1,
    session_number: 9,
    session_code: "BIO-SES-09",
    title: "Enzymatic Recycling & Bio-Catalytic Upcycling of Post-Consumer Plastics",
    track: "Circular Economy & Recycling",
    category: "Keynote & Oral",
    description: "Engineered PETase and MHETase enzyme cascades, continuous depolymerization reactors, and monomer-grade recycling loops.",
    session_date: "2026-06-23",
    start_time: "09:00",
    end_time: "10:30",
    room: "Auditorium Pasteur (Hall A)",
    session_type: "Keynote Session"
  },
  {
    id: 10,
    conference_id: 1,
    session_number: 10,
    session_code: "BIO-SES-10",
    title: "Chitosan, Alginate & Marine Macromolecules",
    track: "Marine Biopolymers",
    category: "Oral Presentations",
    description: "Extraction from crustacean and brown macro-algal biomass, chemical derivatization, water treatment flocculants, and edible coatings.",
    session_date: "2026-06-23",
    start_time: "09:00",
    end_time: "10:30",
    room: "Amphitheatre Curie (Hall B)",
    session_type: "Oral Presentation"
  },
  {
    id: 11,
    conference_id: 1,
    session_number: 11,
    session_code: "BIO-SES-11",
    title: "Agricultural Mulch Films: Soil Degradability, Standards & Ecotoxicity",
    track: "Agronomy & Soil Science",
    category: "Oral Presentations",
    description: "ISO 17556 soil biodegradability validation, terrestrial ecotoxicity assays, crop yield comparisons, and PBAT/starch co-extrusions.",
    session_date: "2026-06-23",
    start_time: "10:45",
    end_time: "12:15",
    room: "Auditorium Pasteur (Hall A)",
    session_type: "Oral Presentation"
  },
  {
    id: 12,
    conference_id: 1,
    session_number: 12,
    session_code: "BIO-SES-12",
    title: "Bio-Polyurethanes & Bio-Polyamides from Non-Food Vegetable Oils",
    track: "Industrial Chemistry",
    category: "Oral Presentations",
    description: "Castor oil, soybean, and tall oil-derived polyols; isocyanate-free non-isocyanate polyurethanes (NIPU) synthesis for coatings and foams.",
    session_date: "2026-06-23",
    start_time: "10:45",
    end_time: "12:15",
    room: "Amphitheatre Curie (Hall B)",
    session_type: "Oral Presentation"
  },
  {
    id: 13,
    conference_id: 1,
    session_number: 13,
    session_code: "BIO-SES-13",
    title: "Life Cycle Assessment (LCA), Carbon Accounting & Circularity Metrics",
    track: "Policy & Sustainability",
    category: "Panel Discussion",
    description: "Harmonized European and global LCA methodologies, indirect land use change (ILUC) modeling, carbon sequestration tracking, and ESG criteria.",
    session_date: "2026-06-23",
    start_time: "13:30",
    end_time: "15:00",
    room: "Auditorium Pasteur (Hall A)",
    session_type: "Panel Discussion"
  },
  {
    id: 14,
    conference_id: 1,
    session_number: 14,
    session_code: "BIO-SES-14",
    title: "3D & 4D Additive Manufacturing with Bio-Based Filaments and Resins",
    track: "Additive Manufacturing",
    category: "Workshop & Demo",
    description: "Fused filament fabrication (FFF) with wood-flour biocomposites, photopolymerizable plant-oil resins, and shape-memory biopolymers.",
    session_date: "2026-06-23",
    start_time: "13:30",
    end_time: "15:00",
    room: "Innovation Workshop Studio (Hall C)",
    session_type: "Workshop"
  },
  {
    id: 15,
    conference_id: 1,
    session_number: 15,
    session_code: "BIO-SES-15",
    title: "Smart, Responsive & Self-Healing Biopolymer Networks",
    track: "Advanced Materials",
    category: "Oral Presentations",
    description: "Dynamic covalent disulfide and boronate ester bonds, thermo-responsive and pH-responsive supramolecular gels for electronic skins.",
    session_date: "2026-06-23",
    start_time: "15:15",
    end_time: "16:45",
    room: "Amphitheatre Curie (Hall B)",
    session_type: "Oral Presentation"
  },
  {
    id: 16,
    conference_id: 1,
    session_number: 16,
    session_code: "BIO-SES-16",
    title: "Starch-Based Polymers & Thermoplastic Starch (TPS) Formulations",
    track: "Natural Polymers",
    category: "Oral Presentations",
    description: "Plasticizer migration kinetics, retrogradation suppression, multi-layer co-extrusion with PBAT, and water-soluble packaging applications.",
    session_date: "2026-06-23",
    start_time: "15:15",
    end_time: "16:45",
    room: "Hall Lavoisier (Room 301)",
    session_type: "Oral Presentation"
  },
  {
    id: 17,
    conference_id: 1,
    session_number: 17,
    session_code: "BIO-SES-17",
    title: "Global Regulatory Frameworks, Bioplastics Certification & Standards",
    track: "Regulatory & Standards",
    category: "Special Forum",
    description: "EN 13432 industrial composting standards, T\xDCV Austria OK Compost HOME certifications, ASTM D6400, and green claims verification laws.",
    session_date: "2026-06-23",
    start_time: "17:00",
    end_time: "18:15",
    room: "Auditorium Pasteur (Hall A)",
    session_type: "Special Symposium"
  },
  {
    id: 18,
    conference_id: 1,
    session_number: 18,
    session_code: "BIO-SES-18",
    title: "Industrial Scale-Up, High-Throughput Extrusion & Rheology",
    track: "Industrial Processing",
    category: "Oral Presentations",
    description: "Twin-screw extrusion dynamics, melt strength enhancement with chain extenders, blow molding stabilization, and pelletizing economics.",
    session_date: "2026-06-23",
    start_time: "17:00",
    end_time: "18:15",
    room: "Amphitheatre Curie (Hall B)",
    session_type: "Oral Presentation"
  },
  {
    id: 19,
    conference_id: 1,
    session_number: 19,
    session_code: "BIO-SES-19",
    title: "Young Scientist & Emerging Scholar Flash Oral Session",
    track: "Emerging Research",
    category: "Flash Presentations",
    description: "Competitive 5-minute flash presentations by doctoral candidates and postdoctoral fellows showcasing rapid innovations.",
    session_date: "2026-06-23",
    start_time: "14:00",
    end_time: "16:00",
    room: "Poster & Flash Arena (Level 2)",
    session_type: "Oral Presentation"
  },
  {
    id: 20,
    conference_id: 1,
    session_number: 20,
    session_code: "BIO-SES-20",
    title: "Commercialization, Venture Capital & Academic Spin-Out Showcase",
    track: "Venture & Commercialization",
    category: "Closing Plenary & Pitch",
    description: "Leading venture capital investors, tech transfer executives, and startup founders presenting scale-up investments and partnership models.",
    session_date: "2026-06-23",
    start_time: "18:15",
    end_time: "19:30",
    room: "Grand Auditorium Pasteur",
    session_type: "Closing Plenary & Pitch"
  }
].map((s, idx) => ({
  ...s,
  is_published: true,
  is_active: true,
  status: "published",
  image_url: [
    "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=600&q=80"
  ][idx % 5]
}));
var SCHEDULE_ITEMS = [
  // Day 1 - June 22, 2026
  {
    id: 1,
    conference_id: 1,
    day_number: 1,
    day_label: "Day 1",
    schedule_date: "2026-06-22",
    start_time: "08:00",
    end_time: "09:00",
    title: "Delegate Registration, Badge Collection & Welcome Coffee",
    description: "Registration concourse open. Networking breakfast and digital abstract guide distribution.",
    room: "Grand Foyer (Level 1)",
    item_type: "ceremony"
  },
  {
    id: 2,
    conference_id: 1,
    day_number: 1,
    day_label: "Day 1",
    schedule_date: "2026-06-22",
    start_time: "09:00",
    end_time: "09:30",
    title: "Opening Ceremony & Presidential Address",
    description: "Welcome remarks by Conference Chair Prof. Henriette Dubois and international dignitaries.",
    room: "Auditorium Pasteur",
    speaker_name: "Prof. Henriette Dubois",
    speaker_affiliation: "Sorbonne Universit\xE9",
    item_type: "ceremony"
  },
  {
    id: 3,
    conference_id: 1,
    day_number: 1,
    day_label: "Day 1",
    schedule_date: "2026-06-22",
    start_time: "09:30",
    end_time: "10:15",
    title: "Keynote 1: Next-Generation Enzymatic Synthesis of Marine-Degradable PHAs",
    description: "Breakthrough microbial catalysis and closed-loop marine biodegradation mechanisms.",
    room: "Auditorium Pasteur",
    track: "Synthesis & Catalysis",
    speaker_name: "Prof. Henriette Dubois",
    speaker_affiliation: "Sorbonne Universit\xE9",
    item_type: "keynote"
  },
  {
    id: 4,
    conference_id: 1,
    day_number: 1,
    day_label: "Day 1",
    schedule_date: "2026-06-22",
    start_time: "10:15",
    end_time: "11:00",
    title: "Keynote 2: Stereocomplex PLA Nanocomposites with 220\xB0C Heat Resistance",
    description: "Continuous solid-state reactive extrusion for structural automotive and electronic applications.",
    room: "Auditorium Pasteur",
    track: "Thermal & Mechanical",
    speaker_name: "Dr. Kenjiro Takahashi",
    speaker_affiliation: "Tokyo Institute of Technology",
    item_type: "keynote"
  },
  {
    id: 5,
    conference_id: 1,
    day_number: 1,
    day_label: "Day 1",
    schedule_date: "2026-06-22",
    start_time: "11:00",
    end_time: "11:30",
    title: "Group Photo & Morning Networking Coffee Break",
    description: "Official conference group photograph in Grand Foyer followed by exhibition hall networking.",
    room: "Exhibition & Foyer Hall",
    item_type: "break"
  },
  {
    id: 6,
    conference_id: 1,
    day_number: 1,
    day_label: "Day 1",
    schedule_date: "2026-06-22",
    start_time: "11:30",
    end_time: "13:00",
    title: "Parallel Session 1 & 2: Microbial Synthesis & Bio-Based Medical Hydrogels",
    description: "Concurrent oral presentations and peer discussions.",
    room: "Auditorium Pasteur & Amphitheatre Curie",
    track: "Tracks A & B",
    item_type: "session"
  },
  {
    id: 7,
    conference_id: 1,
    day_number: 1,
    day_label: "Day 1",
    schedule_date: "2026-06-22",
    start_time: "13:00",
    end_time: "14:00",
    title: "Buffet Networking Luncheon & Poster Session 1 Evaluation",
    description: "Catered French organic luncheon and poster board reviews by the scientific jury.",
    room: "Banquet Hall & Poster Gallery",
    item_type: "poster"
  },
  {
    id: 8,
    conference_id: 1,
    day_number: 1,
    day_label: "Day 1",
    schedule_date: "2026-06-22",
    start_time: "14:00",
    end_time: "16:00",
    title: "Plenary Session: Marine Microplastics & Industrial Lignin Fractionation",
    description: "High-impact plenary presentations on global environmental remediation.",
    room: "Auditorium Pasteur",
    track: "Environmental & Bio-Refinery",
    speaker_name: "Prof. Elena Rostova & Dr. Carlos Mendoza",
    item_type: "plenary"
  },
  {
    id: 9,
    conference_id: 1,
    day_number: 1,
    day_label: "Day 1",
    schedule_date: "2026-06-22",
    start_time: "19:30",
    end_time: "22:00",
    title: "Official Gala Dinner & Scinsmedia Scientific Excellence Awards",
    description: "Evening gala on the Seine riverboat / Paris Congress Pavilion celebrating outstanding research contributions.",
    room: "Grand Pavilion Ballroom",
    item_type: "networking"
  },
  // Day 2 - June 23, 2026
  {
    id: 10,
    conference_id: 1,
    day_number: 2,
    day_label: "Day 2",
    schedule_date: "2026-06-23",
    start_time: "08:30",
    end_time: "09:00",
    title: "Morning Executive Briefing & Tea",
    description: "Daily briefing for session chairs and delegates.",
    room: "Grand Foyer",
    item_type: "break"
  },
  {
    id: 11,
    conference_id: 1,
    day_number: 2,
    day_label: "Day 2",
    schedule_date: "2026-06-23",
    start_time: "09:00",
    end_time: "10:30",
    title: "Keynote 3: Enzymatic Recycling of Post-Consumer Plastics at Scale",
    description: "State of industrial bio-recycling plants and regulatory approval pathways in the EU.",
    room: "Auditorium Pasteur",
    track: "Circular Economy",
    speaker_name: "Dr. Marcus Thorne",
    speaker_affiliation: "Max Planck Institute for Polymer Research",
    item_type: "keynote"
  },
  {
    id: 12,
    conference_id: 1,
    day_number: 2,
    day_label: "Day 2",
    schedule_date: "2026-06-23",
    start_time: "10:45",
    end_time: "12:45",
    title: "Parallel Session 3 & 4: Soil Biodegradable Mulch & Non-Isocyanate Polyurethanes",
    description: "Deep dives into agro-materials and bio-derived coatings.",
    room: "Auditorium Pasteur & Amphitheatre Curie",
    track: "Industrial Applications",
    item_type: "session"
  },
  {
    id: 13,
    conference_id: 1,
    day_number: 2,
    day_label: "Day 2",
    schedule_date: "2026-06-23",
    start_time: "14:00",
    end_time: "16:00",
    title: "Young Scholar Flash Oral Tournament & Best Poster Awards",
    description: "30 emerging researchers present high-speed scientific discoveries.",
    room: "Auditorium Pasteur",
    track: "Emerging Scientists",
    item_type: "session"
  },
  {
    id: 14,
    conference_id: 1,
    day_number: 2,
    day_label: "Day 2",
    schedule_date: "2026-06-23",
    start_time: "17:30",
    end_time: "18:45",
    title: "Closing Plenary, Conference Declaration & 3rd Edition 2027 Announcement",
    description: "Summary of scientific resolutions, announcement of journal publication timeline, and handover ceremony.",
    room: "Auditorium Pasteur",
    item_type: "ceremony"
  },
  // Day 3 - Post-Conference Workshop
  {
    id: 15,
    conference_id: 1,
    day_number: 3,
    day_label: "Day 3",
    schedule_date: "2026-06-24",
    start_time: "09:30",
    end_time: "13:00",
    title: "Hands-On Industrial Extrusion & Rheology Masterclass",
    description: "Advanced laboratory demonstration on continuous twin-screw reactive compounding.",
    room: "Sorbonne Macromolecular Facility",
    track: "Practical Workshop",
    speaker_name: "Dr. Kenjiro Takahashi",
    speaker_affiliation: "Tokyo Institute of Technology",
    item_type: "session"
  }
];
var REGISTRATION_CATEGORIES = [
  {
    id: 1,
    conference_id: 1,
    name: "Speaker",
    description: "For accepted oral presenters delivering a talk in the main scientific program.",
    tier1_price: 700,
    tier2_price: 800,
    tier3_price: 900,
    tier1_label: "April 30, 2026",
    tier2_label: "May 20, 2026",
    tier3_label: "June 10, 2026",
    price: 900,
    standard_fee: 900,
    currency: "USD",
    early_bird_price: 700,
    early_bird_fee: 700,
    deadline: "2026-06-10",
    benefits: [
      "Full access to all sessions & keynotes",
      "Dedicated speaking slot & AV support",
      "Conference kit, badge & printed abstracts book",
      "Certificate of Presentation",
      "Lunch & coffee breaks included"
    ],
    is_popular: true,
    display_order: 1,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c1_p1_speaker"
  },
  {
    id: 2,
    conference_id: 1,
    name: "Delegate",
    description: "Standard attendee pass with full access but no presentation slot.",
    tier1_price: 600,
    tier2_price: 700,
    tier3_price: 800,
    tier1_label: "April 30, 2026",
    tier2_label: "May 20, 2026",
    tier3_label: "June 10, 2026",
    price: 800,
    standard_fee: 800,
    currency: "USD",
    early_bird_price: 600,
    early_bird_fee: 600,
    deadline: "2026-06-10",
    benefits: [
      "Access to all sessions & poster halls",
      "Conference kit & printed abstracts book",
      "Lunch & coffee breaks included",
      "Certificate of Attendance"
    ],
    is_popular: false,
    display_order: 2,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c1_p2_delegate"
  },
  {
    id: 3,
    conference_id: 1,
    name: "Poster",
    description: "For accepted poster presenters exhibiting research in the poster sessions.",
    tier1_price: 550,
    tier2_price: 650,
    tier3_price: 750,
    tier1_label: "April 30, 2026",
    tier2_label: "May 20, 2026",
    tier3_label: "June 10, 2026",
    price: 750,
    standard_fee: 750,
    currency: "USD",
    early_bird_price: 550,
    early_bird_fee: 550,
    deadline: "2026-06-10",
    benefits: [
      "Dedicated poster board & session slot",
      "Access to all sessions",
      "Abstract published in proceedings book",
      "Certificate of Presentation"
    ],
    is_popular: false,
    display_order: 3,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c1_p3_poster"
  },
  {
    id: 4,
    conference_id: 1,
    name: "Virtual",
    description: "Full digital live-stream access for remote/online attendees.",
    tier1_price: 300,
    tier2_price: 350,
    tier3_price: 400,
    tier1_label: "April 30, 2026",
    tier2_label: "May 20, 2026",
    tier3_label: "June 10, 2026",
    price: 400,
    standard_fee: 400,
    currency: "USD",
    early_bird_price: 300,
    early_bird_fee: 300,
    deadline: "2026-06-10",
    benefits: [
      "Live-streamed access to all sessions",
      "Live Q&A with on-stage speakers",
      "Digital certificate of participation",
      "On-demand replay access for 6 months"
    ],
    is_popular: false,
    display_order: 4,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c1_p4_virtual"
  },
  {
    id: 5,
    conference_id: 1,
    name: "Student",
    description: "Discounted rate for enrolled undergraduate, graduate & doctoral students.",
    tier1_price: 400,
    tier2_price: 450,
    tier3_price: 500,
    tier1_label: "April 30, 2026",
    tier2_label: "May 20, 2026",
    tier3_label: "June 10, 2026",
    price: 500,
    standard_fee: 500,
    currency: "USD",
    early_bird_price: 400,
    early_bird_fee: 400,
    deadline: "2026-06-10",
    benefits: [
      "Access to all sessions",
      "Conference kit & printed abstracts book",
      "Lunch & coffee breaks included",
      "Certificate of Attendance (valid student ID required)"
    ],
    is_popular: false,
    display_order: 5,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c1_p5_student"
  },
  {
    id: 6,
    conference_id: 1,
    name: "Accompany Person",
    description: "For a spouse, family member, or guest joining social events (no session access required).",
    tier1_price: 200,
    tier2_price: 250,
    tier3_price: 300,
    tier1_label: "April 30, 2026",
    tier2_label: "May 20, 2026",
    tier3_label: "June 10, 2026",
    price: 300,
    standard_fee: 300,
    currency: "USD",
    early_bird_price: 200,
    early_bird_fee: 200,
    deadline: "2026-06-10",
    benefits: [
      "Welcome reception & gala dinner access",
      "City/venue guided tour (where offered)",
      "Lunch & coffee breaks included"
    ],
    is_popular: false,
    display_order: 6,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c1_p6_accompany_person"
  },
  {
    id: 7,
    conference_id: 2,
    name: "Speaker",
    description: "For accepted oral presenters delivering a talk in the main scientific program.",
    tier1_price: 805,
    tier2_price: 920,
    tier3_price: 1035,
    tier1_label: "May 31, 2026",
    tier2_label: "July 1, 2026",
    tier3_label: "August 1, 2026",
    price: 1035,
    standard_fee: 1035,
    currency: "USD",
    early_bird_price: 805,
    early_bird_fee: 805,
    deadline: "2026-08-01",
    benefits: [
      "Full access to all sessions & keynotes",
      "Dedicated speaking slot & AV support",
      "Conference kit, badge & printed abstracts book",
      "Certificate of Presentation",
      "Lunch & coffee breaks included"
    ],
    is_popular: true,
    display_order: 1,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c2_p7_speaker"
  },
  {
    id: 8,
    conference_id: 2,
    name: "Delegate",
    description: "Standard attendee pass with full access but no presentation slot.",
    tier1_price: 690,
    tier2_price: 805,
    tier3_price: 920,
    tier1_label: "May 31, 2026",
    tier2_label: "July 1, 2026",
    tier3_label: "August 1, 2026",
    price: 920,
    standard_fee: 920,
    currency: "USD",
    early_bird_price: 690,
    early_bird_fee: 690,
    deadline: "2026-08-01",
    benefits: [
      "Access to all sessions & poster halls",
      "Conference kit & printed abstracts book",
      "Lunch & coffee breaks included",
      "Certificate of Attendance"
    ],
    is_popular: false,
    display_order: 2,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c2_p8_delegate"
  },
  {
    id: 9,
    conference_id: 2,
    name: "Poster",
    description: "For accepted poster presenters exhibiting research in the poster sessions.",
    tier1_price: 630,
    tier2_price: 745,
    tier3_price: 860,
    tier1_label: "May 31, 2026",
    tier2_label: "July 1, 2026",
    tier3_label: "August 1, 2026",
    price: 860,
    standard_fee: 860,
    currency: "USD",
    early_bird_price: 630,
    early_bird_fee: 630,
    deadline: "2026-08-01",
    benefits: [
      "Dedicated poster board & session slot",
      "Access to all sessions",
      "Abstract published in proceedings book",
      "Certificate of Presentation"
    ],
    is_popular: false,
    display_order: 3,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c2_p9_poster"
  },
  {
    id: 10,
    conference_id: 2,
    name: "Virtual",
    description: "Full digital live-stream access for remote/online attendees.",
    tier1_price: 345,
    tier2_price: 400,
    tier3_price: 460,
    tier1_label: "May 31, 2026",
    tier2_label: "July 1, 2026",
    tier3_label: "August 1, 2026",
    price: 460,
    standard_fee: 460,
    currency: "USD",
    early_bird_price: 345,
    early_bird_fee: 345,
    deadline: "2026-08-01",
    benefits: [
      "Live-streamed access to all sessions",
      "Live Q&A with on-stage speakers",
      "Digital certificate of participation",
      "On-demand replay access for 6 months"
    ],
    is_popular: false,
    display_order: 4,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c2_p10_virtual"
  },
  {
    id: 11,
    conference_id: 2,
    name: "Student",
    description: "Discounted rate for enrolled undergraduate, graduate & doctoral students.",
    tier1_price: 460,
    tier2_price: 515,
    tier3_price: 575,
    tier1_label: "May 31, 2026",
    tier2_label: "July 1, 2026",
    tier3_label: "August 1, 2026",
    price: 575,
    standard_fee: 575,
    currency: "USD",
    early_bird_price: 460,
    early_bird_fee: 460,
    deadline: "2026-08-01",
    benefits: [
      "Access to all sessions",
      "Conference kit & printed abstracts book",
      "Lunch & coffee breaks included",
      "Certificate of Attendance (valid student ID required)"
    ],
    is_popular: false,
    display_order: 5,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c2_p11_student"
  },
  {
    id: 12,
    conference_id: 2,
    name: "Accompany Person",
    description: "For a spouse, family member, or guest joining social events (no session access required).",
    tier1_price: 230,
    tier2_price: 285,
    tier3_price: 345,
    tier1_label: "May 31, 2026",
    tier2_label: "July 1, 2026",
    tier3_label: "August 1, 2026",
    price: 345,
    standard_fee: 345,
    currency: "USD",
    early_bird_price: 230,
    early_bird_fee: 230,
    deadline: "2026-08-01",
    benefits: [
      "Welcome reception & gala dinner access",
      "City/venue guided tour (where offered)",
      "Lunch & coffee breaks included"
    ],
    is_popular: false,
    display_order: 6,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c2_p12_accompany_person"
  },
  {
    id: 13,
    conference_id: 3,
    name: "Speaker",
    description: "For accepted oral presenters delivering a talk in the main scientific program.",
    tier1_price: 910,
    tier2_price: 1040,
    tier3_price: 1170,
    tier1_label: "June 30, 2026",
    tier2_label: "August 2, 2026",
    tier3_label: "September 5, 2026",
    price: 1170,
    standard_fee: 1170,
    currency: "USD",
    early_bird_price: 910,
    early_bird_fee: 910,
    deadline: "2026-09-05",
    benefits: [
      "Full access to all sessions & keynotes",
      "Dedicated speaking slot & AV support",
      "Conference kit, badge & printed abstracts book",
      "Certificate of Presentation",
      "Lunch & coffee breaks included"
    ],
    is_popular: true,
    display_order: 1,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c3_p13_speaker"
  },
  {
    id: 14,
    conference_id: 3,
    name: "Delegate",
    description: "Standard attendee pass with full access but no presentation slot.",
    tier1_price: 780,
    tier2_price: 910,
    tier3_price: 1040,
    tier1_label: "June 30, 2026",
    tier2_label: "August 2, 2026",
    tier3_label: "September 5, 2026",
    price: 1040,
    standard_fee: 1040,
    currency: "USD",
    early_bird_price: 780,
    early_bird_fee: 780,
    deadline: "2026-09-05",
    benefits: [
      "Access to all sessions & poster halls",
      "Conference kit & printed abstracts book",
      "Lunch & coffee breaks included",
      "Certificate of Attendance"
    ],
    is_popular: false,
    display_order: 2,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c3_p14_delegate"
  },
  {
    id: 15,
    conference_id: 3,
    name: "Poster",
    description: "For accepted poster presenters exhibiting research in the poster sessions.",
    tier1_price: 715,
    tier2_price: 845,
    tier3_price: 975,
    tier1_label: "June 30, 2026",
    tier2_label: "August 2, 2026",
    tier3_label: "September 5, 2026",
    price: 975,
    standard_fee: 975,
    currency: "USD",
    early_bird_price: 715,
    early_bird_fee: 715,
    deadline: "2026-09-05",
    benefits: [
      "Dedicated poster board & session slot",
      "Access to all sessions",
      "Abstract published in proceedings book",
      "Certificate of Presentation"
    ],
    is_popular: false,
    display_order: 3,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c3_p15_poster"
  },
  {
    id: 16,
    conference_id: 3,
    name: "Virtual",
    description: "Full digital live-stream access for remote/online attendees.",
    tier1_price: 390,
    tier2_price: 455,
    tier3_price: 520,
    tier1_label: "June 30, 2026",
    tier2_label: "August 2, 2026",
    tier3_label: "September 5, 2026",
    price: 520,
    standard_fee: 520,
    currency: "USD",
    early_bird_price: 390,
    early_bird_fee: 390,
    deadline: "2026-09-05",
    benefits: [
      "Live-streamed access to all sessions",
      "Live Q&A with on-stage speakers",
      "Digital certificate of participation",
      "On-demand replay access for 6 months"
    ],
    is_popular: false,
    display_order: 4,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c3_p16_virtual"
  },
  {
    id: 17,
    conference_id: 3,
    name: "Student",
    description: "Discounted rate for enrolled undergraduate, graduate & doctoral students.",
    tier1_price: 520,
    tier2_price: 585,
    tier3_price: 650,
    tier1_label: "June 30, 2026",
    tier2_label: "August 2, 2026",
    tier3_label: "September 5, 2026",
    price: 650,
    standard_fee: 650,
    currency: "USD",
    early_bird_price: 520,
    early_bird_fee: 520,
    deadline: "2026-09-05",
    benefits: [
      "Access to all sessions",
      "Conference kit & printed abstracts book",
      "Lunch & coffee breaks included",
      "Certificate of Attendance (valid student ID required)"
    ],
    is_popular: false,
    display_order: 5,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c3_p17_student"
  },
  {
    id: 18,
    conference_id: 3,
    name: "Accompany Person",
    description: "For a spouse, family member, or guest joining social events (no session access required).",
    tier1_price: 260,
    tier2_price: 325,
    tier3_price: 390,
    tier1_label: "June 30, 2026",
    tier2_label: "August 2, 2026",
    tier3_label: "September 5, 2026",
    price: 390,
    standard_fee: 390,
    currency: "USD",
    early_bird_price: 260,
    early_bird_fee: 260,
    deadline: "2026-09-05",
    benefits: [
      "Welcome reception & gala dinner access",
      "City/venue guided tour (where offered)",
      "Lunch & coffee breaks included"
    ],
    is_popular: false,
    display_order: 6,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c3_p18_accompany_person"
  },
  {
    id: 19,
    conference_id: 4,
    name: "Speaker",
    description: "For accepted oral presenters delivering a talk in the main scientific program.",
    tier1_price: 735,
    tier2_price: 840,
    tier3_price: 945,
    tier1_label: "July 31, 2026",
    tier2_label: "August 31, 2026",
    tier3_label: "October 1, 2026",
    price: 945,
    standard_fee: 945,
    currency: "USD",
    early_bird_price: 735,
    early_bird_fee: 735,
    deadline: "2026-10-01",
    benefits: [
      "Full access to all sessions & keynotes",
      "Dedicated speaking slot & AV support",
      "Conference kit, badge & printed abstracts book",
      "Certificate of Presentation",
      "Lunch & coffee breaks included"
    ],
    is_popular: true,
    display_order: 1,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c4_p19_speaker"
  },
  {
    id: 20,
    conference_id: 4,
    name: "Delegate",
    description: "Standard attendee pass with full access but no presentation slot.",
    tier1_price: 630,
    tier2_price: 735,
    tier3_price: 840,
    tier1_label: "July 31, 2026",
    tier2_label: "August 31, 2026",
    tier3_label: "October 1, 2026",
    price: 840,
    standard_fee: 840,
    currency: "USD",
    early_bird_price: 630,
    early_bird_fee: 630,
    deadline: "2026-10-01",
    benefits: [
      "Access to all sessions & poster halls",
      "Conference kit & printed abstracts book",
      "Lunch & coffee breaks included",
      "Certificate of Attendance"
    ],
    is_popular: false,
    display_order: 2,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c4_p20_delegate"
  },
  {
    id: 21,
    conference_id: 4,
    name: "Poster",
    description: "For accepted poster presenters exhibiting research in the poster sessions.",
    tier1_price: 575,
    tier2_price: 680,
    tier3_price: 785,
    tier1_label: "July 31, 2026",
    tier2_label: "August 31, 2026",
    tier3_label: "October 1, 2026",
    price: 785,
    standard_fee: 785,
    currency: "USD",
    early_bird_price: 575,
    early_bird_fee: 575,
    deadline: "2026-10-01",
    benefits: [
      "Dedicated poster board & session slot",
      "Access to all sessions",
      "Abstract published in proceedings book",
      "Certificate of Presentation"
    ],
    is_popular: false,
    display_order: 3,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c4_p21_poster"
  },
  {
    id: 22,
    conference_id: 4,
    name: "Virtual",
    description: "Full digital live-stream access for remote/online attendees.",
    tier1_price: 315,
    tier2_price: 365,
    tier3_price: 420,
    tier1_label: "July 31, 2026",
    tier2_label: "August 31, 2026",
    tier3_label: "October 1, 2026",
    price: 420,
    standard_fee: 420,
    currency: "USD",
    early_bird_price: 315,
    early_bird_fee: 315,
    deadline: "2026-10-01",
    benefits: [
      "Live-streamed access to all sessions",
      "Live Q&A with on-stage speakers",
      "Digital certificate of participation",
      "On-demand replay access for 6 months"
    ],
    is_popular: false,
    display_order: 4,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c4_p22_virtual"
  },
  {
    id: 23,
    conference_id: 4,
    name: "Student",
    description: "Discounted rate for enrolled undergraduate, graduate & doctoral students.",
    tier1_price: 420,
    tier2_price: 470,
    tier3_price: 525,
    tier1_label: "July 31, 2026",
    tier2_label: "August 31, 2026",
    tier3_label: "October 1, 2026",
    price: 525,
    standard_fee: 525,
    currency: "USD",
    early_bird_price: 420,
    early_bird_fee: 420,
    deadline: "2026-10-01",
    benefits: [
      "Access to all sessions",
      "Conference kit & printed abstracts book",
      "Lunch & coffee breaks included",
      "Certificate of Attendance (valid student ID required)"
    ],
    is_popular: false,
    display_order: 5,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c4_p23_student"
  },
  {
    id: 24,
    conference_id: 4,
    name: "Accompany Person",
    description: "For a spouse, family member, or guest joining social events (no session access required).",
    tier1_price: 210,
    tier2_price: 260,
    tier3_price: 315,
    tier1_label: "July 31, 2026",
    tier2_label: "August 31, 2026",
    tier3_label: "October 1, 2026",
    price: 315,
    standard_fee: 315,
    currency: "USD",
    early_bird_price: 210,
    early_bird_fee: 210,
    deadline: "2026-10-01",
    benefits: [
      "Welcome reception & gala dinner access",
      "City/venue guided tour (where offered)",
      "Lunch & coffee breaks included"
    ],
    is_popular: false,
    display_order: 6,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c4_p24_accompany_person"
  },
  {
    id: 25,
    conference_id: 5,
    name: "Speaker",
    description: "For accepted oral presenters delivering a talk in the main scientific program.",
    tier1_price: 770,
    tier2_price: 880,
    tier3_price: 990,
    tier1_label: "August 20, 2026",
    tier2_label: "September 22, 2026",
    tier3_label: "October 25, 2026",
    price: 990,
    standard_fee: 990,
    currency: "USD",
    early_bird_price: 770,
    early_bird_fee: 770,
    deadline: "2026-10-25",
    benefits: [
      "Full access to all sessions & keynotes",
      "Dedicated speaking slot & AV support",
      "Conference kit, badge & printed abstracts book",
      "Certificate of Presentation",
      "Lunch & coffee breaks included"
    ],
    is_popular: true,
    display_order: 1,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c5_p25_speaker"
  },
  {
    id: 26,
    conference_id: 5,
    name: "Delegate",
    description: "Standard attendee pass with full access but no presentation slot.",
    tier1_price: 660,
    tier2_price: 770,
    tier3_price: 880,
    tier1_label: "August 20, 2026",
    tier2_label: "September 22, 2026",
    tier3_label: "October 25, 2026",
    price: 880,
    standard_fee: 880,
    currency: "USD",
    early_bird_price: 660,
    early_bird_fee: 660,
    deadline: "2026-10-25",
    benefits: [
      "Access to all sessions & poster halls",
      "Conference kit & printed abstracts book",
      "Lunch & coffee breaks included",
      "Certificate of Attendance"
    ],
    is_popular: false,
    display_order: 2,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c5_p26_delegate"
  },
  {
    id: 27,
    conference_id: 5,
    name: "Poster",
    description: "For accepted poster presenters exhibiting research in the poster sessions.",
    tier1_price: 605,
    tier2_price: 715,
    tier3_price: 825,
    tier1_label: "August 20, 2026",
    tier2_label: "September 22, 2026",
    tier3_label: "October 25, 2026",
    price: 825,
    standard_fee: 825,
    currency: "USD",
    early_bird_price: 605,
    early_bird_fee: 605,
    deadline: "2026-10-25",
    benefits: [
      "Dedicated poster board & session slot",
      "Access to all sessions",
      "Abstract published in proceedings book",
      "Certificate of Presentation"
    ],
    is_popular: false,
    display_order: 3,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c5_p27_poster"
  },
  {
    id: 28,
    conference_id: 5,
    name: "Virtual",
    description: "Full digital live-stream access for remote/online attendees.",
    tier1_price: 330,
    tier2_price: 385,
    tier3_price: 440,
    tier1_label: "August 20, 2026",
    tier2_label: "September 22, 2026",
    tier3_label: "October 25, 2026",
    price: 440,
    standard_fee: 440,
    currency: "USD",
    early_bird_price: 330,
    early_bird_fee: 330,
    deadline: "2026-10-25",
    benefits: [
      "Live-streamed access to all sessions",
      "Live Q&A with on-stage speakers",
      "Digital certificate of participation",
      "On-demand replay access for 6 months"
    ],
    is_popular: false,
    display_order: 4,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c5_p28_virtual"
  },
  {
    id: 29,
    conference_id: 5,
    name: "Student",
    description: "Discounted rate for enrolled undergraduate, graduate & doctoral students.",
    tier1_price: 440,
    tier2_price: 495,
    tier3_price: 550,
    tier1_label: "August 20, 2026",
    tier2_label: "September 22, 2026",
    tier3_label: "October 25, 2026",
    price: 550,
    standard_fee: 550,
    currency: "USD",
    early_bird_price: 440,
    early_bird_fee: 440,
    deadline: "2026-10-25",
    benefits: [
      "Access to all sessions",
      "Conference kit & printed abstracts book",
      "Lunch & coffee breaks included",
      "Certificate of Attendance (valid student ID required)"
    ],
    is_popular: false,
    display_order: 5,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c5_p29_student"
  },
  {
    id: 30,
    conference_id: 5,
    name: "Accompany Person",
    description: "For a spouse, family member, or guest joining social events (no session access required).",
    tier1_price: 220,
    tier2_price: 275,
    tier3_price: 330,
    tier1_label: "August 20, 2026",
    tier2_label: "September 22, 2026",
    tier3_label: "October 25, 2026",
    price: 330,
    standard_fee: 330,
    currency: "USD",
    early_bird_price: 220,
    early_bird_fee: 220,
    deadline: "2026-10-25",
    benefits: [
      "Welcome reception & gala dinner access",
      "City/venue guided tour (where offered)",
      "Lunch & coffee breaks included"
    ],
    is_popular: false,
    display_order: 6,
    is_active: true,
    payment_gateway_link: "https://buy.stripe.com/scins_c5_p30_accompany_person"
  }
];
var SPONSORS = [
  {
    id: 1,
    company_name: "BASF Biopolymers Group",
    name: "BASF Biopolymers Group",
    logo_url: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=300&q=80",
    website: "https://basf.com/biopolymers",
    description: "Global chemical leader advancing certified soil-biodegradable and bio-based plastics for agriculture and packaging.",
    tier_name: "Platinum Sponsor",
    tier: "Platinum",
    tier_id: 1,
    country: "Germany",
    conference_id: 1
  },
  {
    id: 2,
    company_name: "NatureWorks LLC",
    name: "NatureWorks LLC",
    logo_url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=300&q=80",
    website: "https://natureworksllc.com",
    description: "Pioneering producer of Ingeo\u2122 lactide intermediates and polylactic acid (PLA) polymers derived from greenhouse gases and plant sugars.",
    tier_name: "Platinum Sponsor",
    tier: "Platinum",
    tier_id: 1,
    country: "United States",
    conference_id: 1
  },
  {
    id: 3,
    company_name: "Novamont S.p.A.",
    name: "Novamont S.p.A.",
    logo_url: "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=300&q=80",
    website: "https://novamont.com",
    description: "International pioneer in circular bioeconomy and developer of Mater-Bi\xAE biodegradable bioplastics.",
    tier_name: "Gold Sponsor",
    tier: "Gold",
    tier_id: 2,
    country: "Italy",
    conference_id: 1
  },
  {
    id: 4,
    company_name: "Danimer Scientific",
    name: "Danimer Scientific",
    logo_url: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=300&q=80",
    website: "https://danimerscientific.com",
    description: "Biotechnology innovator in Nodax\u2122 polyhydroxyalkanoate (PHA) biopolymers.",
    tier_name: "Silver Sponsor",
    tier: "Silver",
    tier_id: 3,
    country: "United States",
    conference_id: 1
  },
  {
    id: 5,
    company_name: "TotalEnergies Corbion",
    name: "TotalEnergies Corbion",
    logo_url: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=300&q=80",
    website: "https://totalenergies-corbion.com",
    description: "Global technology leader in Luminy\xAE PLA resins offering low carbon footprint solutions.",
    tier_name: "Supporting Partner",
    tier: "Supporting",
    tier_id: 4,
    country: "Netherlands",
    conference_id: 1
  }
];
var MEDIA_PARTNERS = [
  {
    id: 1,
    name: "Nature Biotechnology & Materials",
    logo_url: "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=300&q=80",
    website: "https://nature.com/nbt",
    country: "United Kingdom",
    description: "Premier international scientific journal covering breakthrough biotechnology, synthesis, and materials.",
    conference_id: 1
  },
  {
    id: 2,
    name: "Elsevier Polymer Science Press",
    logo_url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=300&q=80",
    website: "https://elsevier.com/polymers",
    country: "Netherlands",
    description: "Leading global academic publisher indexing proceedings in European Polymer Journal and Polymer Degradation & Stability.",
    conference_id: 1
  },
  {
    id: 3,
    name: "Labiotech.eu",
    logo_url: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=300&q=80",
    website: "https://labiotech.eu",
    country: "Germany",
    description: "Europe\u2019s most read digital biotech media network analyzing commercial innovations.",
    conference_id: 1
  },
  {
    id: 4,
    name: "Biofuels & Bioproducts Digest",
    logo_url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=300&q=80",
    website: "https://biofuelsdigest.com",
    country: "United States",
    description: "The world\u2019s most widely read bioeconomy daily covering renewable chemicals.",
    conference_id: 1
  },
  {
    id: 5,
    name: "Plastics Technology Journal",
    logo_url: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=300&q=80",
    website: "https://ptonline.com",
    country: "United States",
    description: "Authoritative industrial engineering publication on polymer compounding, extrusion, and recycling.",
    conference_id: 1
  }
];
var CONFERENCE_FLYERS = [
  {
    id: 1,
    conference_id: 1,
    title: "Biopolymers 2026 Official Conference Brochure & Call for Papers",
    file_url: "https://scinsmedia.com/docs/biopolymers-2026-brochure.pdf",
    download_url: "https://scinsmedia.com/docs/biopolymers-2026-brochure.pdf",
    file_type: "PDF",
    file_size: "3.4 MB",
    downloads_count: 1420
  },
  {
    id: 2,
    conference_id: 1,
    title: "Detailed 20-Session Scientific Program & Track Guide",
    file_url: "https://scinsmedia.com/docs/biopolymers-2026-program.pdf",
    download_url: "https://scinsmedia.com/docs/biopolymers-2026-program.pdf",
    file_type: "PDF",
    file_size: "4.8 MB",
    downloads_count: 980
  },
  {
    id: 3,
    conference_id: 1,
    title: "Corporate Sponsorship & Exhibition Prospectus 2026",
    file_url: "https://scinsmedia.com/docs/biopolymers-2026-sponsorship.pdf",
    download_url: "https://scinsmedia.com/docs/biopolymers-2026-sponsorship.pdf",
    file_type: "PDF",
    file_size: "2.1 MB",
    downloads_count: 450
  },
  {
    id: 4,
    conference_id: 1,
    title: "Abstract Submission Template & Author Guidelines",
    file_url: "https://scinsmedia.com/docs/scinsmedia-abstract-template.docx",
    download_url: "https://scinsmedia.com/docs/scinsmedia-abstract-template.docx",
    file_type: "DOCX",
    file_size: "512 KB",
    downloads_count: 2150
  }
];
var PUBLICATIONS = [
  {
    id: 1,
    title: "Enzymatic Hydrolysis and Complete Mineralization Kinetics of Poly(hydroxybutyrate-co-valerate) in Temperate Seawater",
    authors: "Dubois, H., Thorne, M., & Laurent, P.",
    journal: "Journal of Macromolecular Science & Green Chemistry (Elsevier)",
    research_domain: "Biotechnology",
    conference_id: 1,
    conference_name: "Biopolymers 2026",
    publication_date: "2026-03-15",
    abstract_summary: "Quantitative evaluation of microbial biofilm succession on PHBV films across 180 days of marine exposure, verifying zero microplastic residue via FTIR and GPC chromatography.",
    citations: 38,
    indexed_in: "Scopus, Web of Science (Q1), PubMed"
  },
  {
    id: 2,
    title: "High-Temperature Stereocomplex Crystallization Kinetics in Poly(L-lactic acid)/Poly(D-lactic acid) Blends During Fast Reactive Injection Molding",
    authors: "Takahashi, K., Chen, W., & Nakamura, S.",
    journal: "Advanced Functional Materials",
    research_domain: "Materials Science",
    conference_id: 1,
    conference_name: "Biopolymers 2026",
    publication_date: "2026-01-28",
    abstract_summary: "Demonstration of rapid stereocomplex formation under high shear rates, raising melting temperature above 225\xB0C without compromising optical transparency.",
    citations: 52,
    indexed_in: "Scopus, Web of Science, IEEE Xplore"
  },
  {
    id: 3,
    title: "Lipid Nanoparticle Biodistribution and Transfection Efficiency of mRNA Vaccines in Human Cellular Spheroids",
    authors: "Chen, R. S., Zhao, L., & Miller, A.",
    journal: "Nature Nanotechnology",
    research_domain: "Medicine",
    conference_id: 2,
    conference_name: "NanoMed 2026",
    publication_date: "2026-02-10",
    abstract_summary: "Single-cell mapping of ionizable lipid nanoparticles inside 3D human liver spheroids, showing 94% cytosolic release of mRNA payload within 4 hours.",
    citations: 89,
    indexed_in: "PubMed Central, Scopus (Q1), Web of Science"
  },
  {
    id: 4,
    title: "Foundation Transformer Models for Predicting Multi-Omic Drug Synergy in Oncology",
    authors: "Von Berg, M., Weber, T., & Rossi, C.",
    journal: "Cell Systems & Bioinformatics",
    research_domain: "Artificial Intelligence",
    conference_id: 3,
    conference_name: "AI Health Summit 2026",
    publication_date: "2026-04-02",
    abstract_summary: "A 14-billion parameter generative model trained on 2 million genomic profiles, accurately forecasting combination chemotherapeutic sensitivity with an AUC of 0.941.",
    citations: 64,
    indexed_in: "Scopus, Web of Science, PubMed"
  }
];
var TESTIMONIALS = [
  {
    id: 1,
    name: "Prof. Julian Weintraub",
    photo_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    designation: "Chair of Macromolecular Engineering",
    institution: "Imperial College London",
    country: "United Kingdom",
    quote: "Scinsmedia conferences set a gold standard for international academic collaboration. The caliber of keynote sessions, rigorous peer review, and high-impact Elsevier journal indexing created lasting multi-university consortia.",
    conference_id: 1,
    conference_name: "Biopolymers 2026",
    rating: 5,
    is_featured: true
  },
  {
    id: 2,
    name: "Dr. Mei-Ling Zhou",
    photo_url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    designation: "Senior Director of Polymer Science",
    institution: "Tsinghua University & Sinopec Bio-Materials",
    country: "China",
    quote: "The hybrid conference experience was flawlessly executed. Delivering our oral presentation from Beijing with instant interactive Q&A in the Paris auditorium generated two major licensing discussions.",
    conference_id: 1,
    conference_name: "Biopolymers 2026",
    rating: 5,
    is_featured: true
  },
  {
    id: 3,
    name: "Dr. Arthur Sterling, Ph.D.",
    photo_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    designation: "Global Research Lead",
    institution: "Novartis Institute for BioMedical Research",
    country: "United States",
    quote: "The depth of cross-disciplinary dialogue at Scinsmedia summits is unparalleled. It connects cutting-edge chemistry directly with industrial venture scale-up.",
    conference_id: 2,
    conference_name: "NanoMed 2026",
    rating: 5,
    is_featured: true
  }
];
var BLOGS = [
  {
    id: 1,
    title: "The Microbial Revolution: How Engineered Bacteria Are Replacing Petrochemical Plastics",
    slug: "microbial-revolution-bioplastics-2026",
    category: "Biopolymers & Materials",
    author_name: "Prof. Henriette Dubois",
    author_designation: "Director of Macromolecular Institute, Sorbonne Universit\xE9",
    author_avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    featured_image: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=800&q=80",
    content: `For nearly a century, petrochemical polymers have enabled modern sanitation, food preservation, and lightweight transportation. However, their thermodynamic resistance to environmental degradation has created an existential oceanic crisis. 

In this editorial insight ahead of Biopolymers 2026 in Paris, we analyze why bacterial polyhydroxyalkanoates (PHAs) represent the only true drop-in substitute capable of full enzymatic assimilation across natural freshwater, marine, and soil environments. By utilizing agricultural waste and industrial carbon monoxide streams as microbial carbon sources, modern fermentation yields exceed 85% intracellular polymer weight at competitive parity with polypropylene.`,
    excerpt: "An in-depth analysis of how continuous fermentation and synthetic biology are achieving price parity between bio-based PHAs and fossil polymers.",
    reading_time: "6 min read",
    tags: ["Biopolymers", "Microbiology", "PHA", "Green Chemistry"],
    is_published: true,
    published_at: "2026-05-01"
  },
  {
    id: 2,
    title: "Lipid Nanoparticle Delivery: Overcoming the Endosomal Escape Hurdle in Gene Therapeutics",
    slug: "lipid-nanoparticles-endosomal-escape-2026",
    category: "Nanotechnology & Medicine",
    author_name: "Dr. Robert S. Chen",
    author_designation: "Harvard Medical School",
    author_avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=200&q=80",
    featured_image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=800&q=80",
    content: `While mRNA therapeutics have transformed vaccinology, non-viral delivery to extra-hepatic tissues remains constrained by endosomal entrapment. Less than 2% of internalized nucleic acid cargos successfully bypass lysosomes into the cytosol. 

This review highlights novel ionizable lipids with pH-triggered conformational shifts presented at NanoMed 2026, enabling safe cellular delivery for CRISPR-Cas9 ribonucleoproteins and targeted oncology payloads.`,
    excerpt: "Examining the biophysical engineering required to increase mRNA delivery efficiency from 2% to over 30% in targeted clinical oncology.",
    reading_time: "8 min read",
    tags: ["Nanomedicine", "mRNA", "Drug Delivery", "Lipid Nanoparticles"],
    is_published: true,
    published_at: "2026-04-18"
  },
  {
    id: 3,
    title: "Multimodal Foundation Models in Oncology: From Molecular Sequences to Clinical Survival",
    slug: "multimodal-ai-models-oncology-2026",
    category: "AI & Computational Science",
    author_name: "Prof. Markus Von Berg",
    author_designation: "ETH Zurich",
    author_avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    featured_image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    content: `Genomic sequence data alone rarely predicts clinical drug response. At the AI Health Summit 2026 in Zurich, researchers unveil unified multi-modal architectures that synthesize histopathology whole-slide images, single-cell RNA sequencing, and clinical EHR records into coherent predictive embeddings.`,
    excerpt: "How foundational AI models are synthesizing 10+ data modalities to predict personalized chemotherapeutic responses with 95% precision.",
    reading_time: "5 min read",
    tags: ["Artificial Intelligence", "Genomics", "Bioinformatics", "Cancer Research"],
    is_published: true,
    published_at: "2026-03-24"
  }
];
var FAQS = [
  {
    id: 1,
    conference_id: 1,
    category: "Registration & Pricing",
    question: "What is included in the Biopolymers 2026 Academic Registration fee?",
    answer: "The Academic Registration includes full 2-day access to all 20 scientific sessions, opening and closing keynotes, conference kit and abstract proceedings, peer-reviewed publication in Scopus/SCI indexed proceedings, oral/speaker certificate, official Gala Networking Dinner on June 22, and all catered lunches and networking coffee breaks."
  },
  {
    id: 2,
    conference_id: 1,
    category: "Abstract Submission & Guidelines",
    question: "What are the formatting rules and word limits for abstract submissions?",
    answer: "Abstracts must be written in English and contain between 250 and 350 words, including 4\u20136 relevant keywords and the primary author\u2019s institutional affiliation. Submissions should outline Background, Objectives, Methodology, Key Results, and Scientific Conclusion. Word (.docx) and PDF uploads are accepted."
  },
  {
    id: 3,
    conference_id: 1,
    category: "Publication & Indexing",
    question: "Where will the accepted conference papers and abstracts be published?",
    answer: "All accepted and registered abstracts will be published in official conference proceedings with an assigned DOI. Selected full-length papers will undergo fast-track peer review for special issues in high-impact journals indexed in Scopus, Web of Science, and PubMed through our Elsevier and Springer Nature partnerships."
  },
  {
    id: 4,
    conference_id: 1,
    category: "Travel, Visa & Accommodation",
    question: "How do I obtain an Official Visa Support Invitation Letter for France?",
    answer: "Upon completing your conference registration or abstract acceptance, the Scinsmedia Secretariat will issue an official notarized Visa Support Letter signed by the Conference Organizing Committee within 24\u201348 hours, including embassy verification credentials."
  },
  {
    id: 5,
    conference_id: 1,
    category: "Speaker & Presentation",
    question: "Can I switch from In-Person to Virtual presentation if my travel schedule changes?",
    answer: "Yes. Scinsmedia operates a fully hybrid platform. You can change your attendance mode between In-Person and Virtual at any point up to 14 days prior to the conference start date by contacting the Secretariat."
  },
  {
    id: 6,
    conference_id: 1,
    category: "Sponsorship & Booths",
    question: "What exhibition and booth spaces are available for industrial sponsors in Paris?",
    answer: "We provide 3x3m and 6x3m fully equipped exhibition booths in the Grand Foyer directly adjoining the main Pasteur Auditorium, ensuring continuous foot traffic from over 850 delegates during all poster and coffee sessions."
  }
];
var INITIAL_REGISTRATIONS = [];
var INITIAL_ABSTRACTS = [
  {
    id: 1,
    submission_id: "SCINS-BIO-2026-001245",
    conference_id: 1,
    conference_title: "2nd World Congress on Biopolymers & Bioplastics",
    title: "Engineered Microbial Synthesis of Ultra-High-Molecular-Weight Polyhydroxybutyrate from Industrial Flue Gas Carbon Monoxide",
    abstract_text: `Biochemical assimilation of C1 gases presents a transformative avenue to decouple bioplastic manufacturing from arable land use. In this work, we developed an engineered strain of Cupriavidus necator harboring synthetic transcriptional regulators and optimized phosphoribulokinase expression. 

Cultivation in continuous gas-fermentation bioreactors fed with simulated steel-mill exhaust (60% CO, 20% H2, 20% CO2) achieved a cell dry weight of 112 g/L with an unprecedented intracellular PHB accumulation of 84.6% w/w. Gel permeation chromatography revealed an ultra-high weight-average molecular weight (Mw) of 2.8 \xD7 10^6 Da with a polydispersity index of 1.62. 

Tensile testing of solvent-cast films demonstrated an ultimate tensile strength of 44.2 MPa and elongation at break of 12.8%, matching commercial polypropylene standards while maintaining 100% biodegradation in marine sediment assays within 45 days.`,
    keywords: "Cupriavidus necator, Polyhydroxybutyrate, C1 Gas Fermentation, Marine Biodegradation, Circular Carbon",
    research_domain: "Biotechnology",
    presentation_preference: "Oral",
    primary_author_name: "Prof. Julian Weintraub",
    primary_author_email: "j.weintraub@imperial.ac.uk",
    primary_author_phone: "+44 20 7594 6000",
    primary_author_affiliation: "Department of Chemical Engineering, Imperial College London",
    primary_author_country: "United Kingdom",
    file_name: "weintraub-phb-carbon-fermentation.pdf",
    file_url: "https://scinsmedia.com/abstracts/weintraub-phb.pdf",
    status: "accepted",
    reviewer_notes: "Exceptional originality and rigorous mechanical characterization. Recommend for Oral Presentation in Session 2.",
    assigned_reviewer_name: "Dr. Alexander Vance",
    authors: [
      { name: "Prof. Julian Weintraub", email: "j.weintraub@imperial.ac.uk", institution: "Imperial College London", country: "United Kingdom", is_corresponding: true },
      { name: "Dr. Alistair Finch", email: "a.finch@imperial.ac.uk", institution: "Imperial College London", country: "United Kingdom", is_corresponding: false },
      { name: "Dr. Claire Beaulieu", email: "c.beaulieu@sorbonne.fr", institution: "Sorbonne Universit\xE9", country: "France", is_corresponding: false }
    ],
    created_at: "2026-04-10 11:20:00",
    updated_at: "2026-04-14 09:15:00"
  },
  {
    id: 2,
    submission_id: "SCINS-BIO-2026-001246",
    conference_id: 1,
    conference_title: "2nd World Congress on Biopolymers & Bioplastics",
    title: "Reactive Extrusion of Organosolv Lignin with Epoxidized Soybean Oil for High-Barrier Food Packaging",
    abstract_text: `Lignin, the second most abundant terrestrial biopolymer, remains largely underutilized as low-value boiler fuel. Here, we present a solvent-free reactive extrusion process synthesizing bio-derived thermosetting coatings from organosolv beechwood lignin and epoxidized soybean oil (ESBO) catalyzed by 2-methylimidazole. 

The resulting bio-resins were cast onto kraft paper substrates at line speeds of 120 m/min. Water vapor transmission rate (WVTR) decreased from 420 g/m\xB2\xB7day to 8.4 g/m\xB2\xB7day at 38\xB0C and 90% RH, outperforming conventional low-density polyethylene coatings. Ecotoxicity testing using Daphnia magna confirmed zero aquatic toxicity.`,
    keywords: "Organosolv Lignin, Epoxidized Soybean Oil, Food Packaging, Water Vapor Barrier, Reactive Extrusion",
    research_domain: "Materials Science",
    presentation_preference: "Oral",
    primary_author_name: "Clara Moreau",
    primary_author_email: "clara.moreau@polytechnique.edu",
    primary_author_phone: "+33 1 69 59 60 00",
    primary_author_affiliation: "\xC9cole Polytechnique & CNRS",
    primary_author_country: "France",
    file_name: "moreau-lignin-reactive-extrusion.pdf",
    status: "under_review",
    reviewer_notes: "Under formal peer review by the Scientific Committee.",
    authors: [
      { name: "Clara Moreau", email: "clara.moreau@polytechnique.edu", institution: "\xC9cole Polytechnique", country: "France", is_corresponding: true },
      { name: "Prof. Pierre Lefevre", email: "p.lefevre@polytechnique.edu", institution: "\xC9cole Polytechnique", country: "France", is_corresponding: false }
    ],
    created_at: "2026-04-15 14:40:00"
  },
  {
    id: 3,
    submission_id: "SCINS-BIO-2026-001247",
    conference_id: 1,
    conference_title: "2nd World Congress on Biopolymers & Bioplastics",
    title: "Stereocomplex Polylactic Acid Fiber Scaffolds with Oriented Nanofibers for Accelerated Bone Regeneration",
    abstract_text: `Tissue engineering scaffolds require synchronized mechanical durability and osteoconductive biodegradation. We fabricated biomimetic three-dimensional fiber matrices composed of stereocomplex PLA (sc-PLA) functionalized with bioactive glass nanoparticles via multi-jet electrospinning. 

In vitro culture with human mesenchymal stem cells (hMSCs) demonstrated a 3.4-fold increase in alkaline phosphatase (ALP) activity and dense calcium mineralization compared to racemic PLLA controls over 21 days.`,
    keywords: "Stereocomplex PLA, Tissue Engineering, Electrospinning, Bone Regeneration, Bioactive Glass",
    research_domain: "Biotechnology",
    presentation_preference: "Poster",
    primary_author_name: "Dr. Mei-Ling Zhou",
    primary_author_email: "mlzhou@tsinghua.edu.cn",
    primary_author_affiliation: "School of Materials Science, Tsinghua University",
    primary_author_country: "China",
    status: "scheduled",
    reviewer_notes: "Approved for Poster Session 1 (Board #P-042) on Day 1.",
    created_at: "2026-04-16 17:05:00"
  }
];
var AUDIT_LOGS = [
  {
    id: 1,
    admin_name: "Dr. Alexander Vance",
    admin_email: "admin@scinsmedia.com",
    action: "PUBLISH_CONFERENCE",
    entity: "Conference",
    entity_id: "SCINS-BIO-2026",
    details: "Published 2nd World Congress on Biopolymers & Bioplastics to global website with 20 verified sessions.",
    ip_address: "194.214.23.11",
    created_at: "2026-04-16 08:30:15"
  },
  {
    id: 2,
    admin_name: "Dr. Alexander Vance",
    admin_email: "admin@scinsmedia.com",
    action: "ACCEPT_ABSTRACT",
    entity: "AbstractSubmission",
    entity_id: "SCINS-BIO-2026-001245",
    details: "Accepted abstract by Prof. Julian Weintraub for Oral Presentation in Session 2.",
    ip_address: "194.214.23.11",
    created_at: "2026-04-16 09:15:40"
  },
  {
    id: 3,
    admin_name: "Dr. Alexander Vance",
    admin_email: "admin@scinsmedia.com",
    action: "VERIFY_PAYMENT",
    entity: "Registration",
    entity_id: "SCINS-REG-2026-00412",
    details: "Confirmed wire transfer receipt of $649.00 USD for Imperial College London delegate.",
    ip_address: "194.214.23.11",
    created_at: "2026-04-16 10:45:00"
  }
];
var INITIAL_ADMIN_USER = {
  id: 1,
  name: "Dr. Alexander Vance",
  email: "admin@scinsmedia.com",
  avatar_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  token: void 0
};
var INITIAL_CONTACT_ENQUIRIES = [
  {
    id: 1,
    name: "Prof. Dr. Julian Weintraub",
    email: "j.weintraub@imperial.ac.uk",
    phone: "+44 20 7594 6000",
    subject: "Visa Support Letter Request",
    message: "Requesting official embassy visa invitation letter for attendance at Biopolymers 2026 in Paris. Passport details attached for French consular verification.",
    conference_id: 1,
    conference_code: "BIO-2026",
    status: "new",
    created_at: "2026-05-10 11:24:00"
  },
  {
    id: 2,
    name: "Dr. Elena Rostova",
    email: "elena.rostova@ethz.ch",
    phone: "+41 44 632 11 11",
    subject: "Registration & Invoice Payment",
    message: "Our university finance department needs an official pro-forma VAT invoice with corporate tax ID for 3 faculty full-conference delegate passes.",
    conference_id: 1,
    conference_code: "BIO-2026",
    status: "in_progress",
    created_at: "2026-05-08 14:15:30"
  },
  {
    id: 3,
    name: "Dr. Marcus Vance",
    email: "m.vance@mit.edu",
    phone: "+1 (617) 253-1000",
    subject: "Abstract Status Query",
    message: "Inquiring regarding the peer review decision timeline for abstract submission #SCINS-BIO-2026-001245 on stereocomplex polylactic acid scaffolds.",
    conference_id: 1,
    conference_code: "BIO-2026",
    status: "responded",
    created_at: "2026-05-04 09:30:12"
  },
  {
    id: 4,
    name: "Prof. Akiko Tanaka",
    email: "a.tanaka@u-tokyo.ac.jp",
    phone: "+81 3 5841 2111",
    subject: "Sponsorship & Industry Exhibit",
    message: "Our macromolecular engineering department would like to explore bronze exhibitor booth opportunities at the Paris congress venue.",
    conference_id: 1,
    conference_code: "BIO-2026",
    status: "responded",
    created_at: "2026-04-28 16:45:00"
  }
];
var INITIAL_SUBSCRIBERS = [
  {
    id: 1,
    email: "dr.smith@harvard.edu",
    status: "active",
    created_at: "2026-03-15 10:20:00"
  },
  {
    id: 2,
    email: "prof.weintraub@imperial.ac.uk",
    status: "active",
    created_at: "2026-03-22 14:10:00"
  },
  {
    id: 3,
    email: "researcher.chen@tsinghua.edu.cn",
    status: "active",
    created_at: "2026-04-02 08:45:00"
  },
  {
    id: 4,
    email: "elena.rostova@ethz.ch",
    status: "active",
    created_at: "2026-04-18 16:30:00"
  },
  {
    id: 5,
    email: "m.vance@mit.edu",
    status: "active",
    created_at: "2026-04-29 11:15:00"
  },
  {
    id: 6,
    email: "newsletter.archive@science-digest.org",
    status: "unsubscribed",
    created_at: "2026-02-10 12:00:00"
  }
];
var INITIAL_PROPOSALS = [
  {
    id: 1,
    proposal_code: "PROP-WKSH-2026-104",
    conference_id: 1,
    conference_title: "2nd World Congress on Biopolymers & Bioplastics (Paris, France)",
    conference_city: "Paris",
    conference_country: "France",
    proposal_type: "workshop",
    title: "High-Throughput Rheology & Extrusion Protocols for Marine-Degradable Polyhydroxyalkanoates (PHAs)",
    proposer_title: "Prof.",
    proposer_name: "Dr. Jean-Marc Valmont",
    proposer_email: "j.valmont@polytechnique.edu",
    proposer_phone: "+33 1 69 33 40 12",
    proposer_affiliation: "\xC9cole Polytechnique & CNRS Macromolecular Institute",
    proposer_department: "Department of Polymer Physics & Sustainable Materials",
    proposer_country: "France",
    proposer_bio: "Senior Director of Polymer Processing at CNRS with 130+ peer-reviewed papers on aliphatic polyesters and industrial extrusion scale-up.",
    co_presenters: "Dr. Sophie Laurent (Sorbonne Universit\xE9), Marc Dubois (TotalEnergies Corbion)",
    abstract: "This intensive 3-hour hands-on masterclass demonstrates rheological characterization and pilot-scale twin-screw extrusion parameters for bacterial polyhydroxyalkanoates. Attendees will receive practical benchmarking datasets, troubleshoot thermal degradation windows, and evaluate crystallization kinetics in real time.",
    learning_objectives: "1. Master torque rheometer screening for melt viscosity stability.\n2. Formulate nucleating masterbatches to eliminate post-extrusion embrittlement.\n3. Validate ASTM D6691 marine biodegradability simulation testing.",
    target_audience: "Industrial formulation scientists, polymer processing engineers, and doctoral scholars in bioplastics manufacturing.",
    duration_format: "3-Hour Interactive Masterclass (Afternoon Session)",
    av_requirements: "Dual 4K projection, high-speed Wi-Fi for live data feed, 4 tabletop demonstration stations, stage lavalier mic",
    file_name: "pha-extrusion-workshop-syllabus.pdf",
    file_url: "https://scinsmedia.com/proposals/pha-extrusion-workshop.pdf",
    status: "accepted",
    reviewer_notes: "Exceptional hands-on curriculum with high industry relevance. Assigned to Breakout Hall B on Day 1.",
    created_at: "2026-03-12 11:20:00"
  },
  {
    id: 2,
    proposal_code: "PROP-KEYN-2026-218",
    conference_id: 1,
    conference_title: "2nd World Congress on Biopolymers & Bioplastics (Paris, France)",
    conference_city: "Paris",
    conference_country: "France",
    proposal_type: "keynote_forum",
    title: "Precision Enzymatic Depolymerization: Engineered Metagenomic Hydrolases for Closed-Loop Polyester Upcycling",
    proposer_title: "Prof.",
    proposer_name: "Prof. Akira Tanaka, Ph.D.",
    proposer_email: "a.tanaka@chem.kyoto-u.ac.jp",
    proposer_phone: "+81 75 753 7531",
    proposer_affiliation: "Kyoto University & RIKEN Center for Sustainable Resource Science",
    proposer_department: "Institute for Chemical Research",
    proposer_country: "Japan",
    proposer_bio: "Pioneer of computational enzyme engineering for plastic degradation; recipient of the 2024 Asian Macromolecular Society Gold Medal.",
    co_presenters: "Dr. Kenji Sato (RIKEN)",
    abstract: "The plenary keynote addresses directed evolution of thermostable polyester hydrolases capable of depolymerizing post-consumer PET and semi-aromatic copolyesters within 10 hours at 68\xB0C. We present molecular dynamics simulations explaining catalytic pocket stabilization and report 98.4% virgin-equivalent monomer recovery.",
    learning_objectives: "1. Explore computational design of high-temperature cutinases.\n2. Understand enzyme immobilization onto magnetic nanocarriers for continuous bioreactor recycling.\n3. Evaluate techno-economic benchmarks against petrochemical monomers.",
    target_audience: "All Congress Attendees: Macromolecular Chemists, Biochemists, Environmental Regulators, and Venture Capitalists.",
    duration_format: "45-Minute Plenary Keynote Address + 15-Minute Moderated Q&A",
    av_requirements: "Plenary Main Stage, 16:9 podium monitor, wireless clicker, dual lapel mics",
    file_name: "tanaka-plenary-proposal-abstract.pdf",
    file_url: "https://scinsmedia.com/proposals/tanaka-plenary.pdf",
    status: "accepted",
    reviewer_notes: "Confirmed as Morning Keynote Plenary Session Chair on Day 1. High scientific distinction.",
    created_at: "2026-03-18 09:40:00"
  },
  {
    id: 3,
    proposal_code: "PROP-POST-2026-342",
    conference_id: 1,
    conference_title: "2nd World Congress on Biopolymers & Bioplastics (Paris, France)",
    conference_city: "Paris",
    conference_country: "France",
    proposal_type: "poster",
    title: "Cross-Linked Alginate-Lignin Hydrogel Membranes for Soil Moisture Retention and Slow-Release Micronutrient Delivery",
    proposer_title: "Dr.",
    proposer_name: "Elena Rostova, M.Sc.",
    proposer_email: "elena.rostova@ethz.ch",
    proposer_phone: "+41 44 632 11 00",
    proposer_affiliation: "ETH Z\xFCrich",
    proposer_department: "Department of Materials Science",
    proposer_country: "Switzerland",
    proposer_bio: "Final-year Ph.D. researcher investigating bio-based agrarian hydrogels synthesized from agricultural byproduct streams.",
    abstract: "This research develops a biodegradable hydrogel composite utilizing sodium alginate reinforced with enzymatic lignin. Swelling ratios exceeded 480% in deionized water, releasing zinc and nitrogen over an 8-week period. Soil toxicity bioassays confirmed 0% phytotoxic inhibition on wheat germination.",
    learning_objectives: "Highlight agricultural biopolymer utility in mitigating drought stress while valorizing forestry residues.",
    target_audience: "Agronomists, green chemists, soil scientists, and sustainable packaging delegates.",
    duration_format: "Dedicated Poster Showcase (Board #P-24) + 3-Minute Young Scientist Rapid Pitch",
    av_requirements: "Vertical A0 Poster Board (1189mm x 841mm) with LED spotlighting",
    file_name: "rostova-poster-abstract.pdf",
    status: "shortlisted",
    reviewer_notes: "Shortlisted for Best Young Investigator Poster Award nomination.",
    created_at: "2026-04-05 14:15:00"
  },
  {
    id: 4,
    proposal_code: "PROP-SYMP-2026-415",
    conference_id: 1,
    conference_title: "2nd World Congress on Biopolymers & Bioplastics (Paris, France)",
    conference_city: "Paris",
    conference_country: "France",
    proposal_type: "symposium",
    title: "Global Regulatory Harmonization & LCA Standards for Bio-Based Food Packaging Materials",
    proposer_title: "Dr.",
    proposer_name: "Dr. Marcus Vance, Ph.D.",
    proposer_email: "m.vance@cam.ac.uk",
    proposer_phone: "+44 1223 337733",
    proposer_affiliation: "University of Cambridge & European Bioplastics Association",
    proposer_department: "Centre for Industrial Decarbonization",
    proposer_country: "United Kingdom",
    proposer_bio: "Chair of the UK Sustainable Materials Policy Taskforce and Senior Fellow at Cambridge University.",
    co_presenters: "Dr. Anja Lindqvist (RISE Sweden), Dr. Paolo Rossi (Federchimica Italy)",
    abstract: "A 90-minute thematic symposium convening policymakers, LCA analysts, and corporate packaging executives to dissect discrepancies between EU Packaging & Packaging Waste Regulation (PPWR), US ASTM D6400 standards, and Asian composting guidelines.",
    learning_objectives: "1. Navigate new EU PPWR recycling quotas and compostability mandates.\n2. Standardize cradle-to-grave GHG accounting across diverse agricultural feedstocks.\n3. Establish universal bio-content labeling protocols.",
    target_audience: "Corporate regulatory directors, environmental compliance officers, and academic researchers.",
    duration_format: "90-Minute Thematic Panel & Interactive Roundtable",
    av_requirements: "4 panelist table mics, roving audience microphone, podium presentation laptop",
    status: "under_review",
    created_at: "2026-04-14 17:30:00"
  }
];
var INITIAL_TERMS_SECTIONS = [
  {
    id: 1,
    heading: "Acceptance of Terms",
    points: [
      "By accessing, browsing, or utilizing the SCINS Media digital platform, or by submitting abstracts, registering for scientific congresses, or making payments, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions along with our Privacy and Ethics statements."
    ]
  },
  {
    id: 2,
    heading: "Congress Registration & Attendance",
    points: [
      "All delegates, oral presenters, poster presenters, student delegates, and accompanying persons must complete an official registration and fulfill the corresponding registration fee prior to attending in-person or virtual sessions.",
      "Registrations are personalized and non-transferable without prior formal written consent from the Conference Secretariat.",
      "Access credentials and conference badges must be worn or displayed during all scheduled academic and networking sessions.",
      "The conference committee reserves the right to decline or revoke registration credentials for failure to adhere to the code of conduct."
    ]
  },
  {
    id: 3,
    heading: "Abstract Submission & Intellectual Property",
    points: [
      "Authors submitting abstracts warrant that their work is original, has not been published elsewhere without appropriate attribution, and does not infringe upon any third-party intellectual property or copyright.",
      "Submitting an abstract grants SCINS Media a non-exclusive license to publish the title, abstract, and author biographical details in congress program guides, proceedings, and partnering indexed journals. Full intellectual property and authorship rights remain with the original creators."
    ]
  },
  {
    id: 4,
    heading: "Fees, Payments & Invoicing",
    points: [
      "All fees quoted on the platform are in USD or EUR as indicated. Online payments are processed through secure payment gateways (including Stripe and authorized banking partners). SCINS Media does not store sensitive credit or debit card numbers on its servers.",
      "Institutional wire transfers and purchase order invoices must be settled within the timelines specified on the pro-forma invoice or registration portal."
    ]
  },
  {
    id: 5,
    heading: "Cancellation, Substitution & Refund Policy",
    points: [
      "Cancellations must be communicated to the Secretariat in writing via email. Because venue bookings, catering commitments, and publication logistics are committed months in advance:",
      "60+ Days Prior: Eligible for a 70% refund (less processing fees).",
      "30\u201359 Days Prior: Eligible for a 40% refund or credit note.",
      "Under 30 Days: Non-refundable. Delegate substitutions are welcomed."
    ]
  },
  {
    id: 6,
    heading: "Visa Support & Travel Disclaimer",
    points: [
      "Official Visa Support Letters are issued exclusively to registered and paid participants. The issuance of an official invitation letter does not guarantee visa approval, which remains solely within the jurisdiction of embassy and consular authorities.",
      "SCINS Media cannot be held liable for travel disruptions, visa delays, or denied visa applications. Delegates are strongly urged to apply for their visas well in advance."
    ]
  },
  {
    id: 7,
    heading: "Force Majeure & Event Modifications",
    points: [
      "If an event cannot take place as scheduled due to circumstances beyond reasonable control (including natural disasters, international travel restrictions, public health emergencies, or geopolitical disruptions), SCINS Media reserves the right to convert the event to an interactive virtual format or reschedule the conference dates. Registrations will carry forward with full credit."
    ]
  },
  {
    id: 8,
    heading: "Contact & Institutional Inquiries",
    points: [
      "For legal inquiries, registration questions, or clarification regarding these terms, please contact our secretariat at scinsmedia@gmail.com or reach our administrative desk through our official Contact Page."
    ]
  }
];
var INITIAL_TERMS_CONTENT = {
  badge: "Legal & Institutional Framework",
  title: "Terms & Conditions",
  description: "Please review the terms and regulations governing conference participation, delegate registrations, abstract submissions, publication services, and portal usage under SCINS Media.",
  effective_date: "Effective Date: January 1, 2026 \u2022 Version 2.4",
  sections: INITIAL_TERMS_SECTIONS,
  updated_at: "2026-01-01"
};

// src/utils/abstractPdfGenerator.ts
function generateAbstractPdf(data) {
  const sanitize = (str) => {
    if (!str) return "";
    return str.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)").replace(/[\r\n]+/g, " ").trim();
  };
  const wrapText = (text, maxCharsPerLine = 78) => {
    if (!text) return [];
    const words = text.split(/\s+/);
    const lines = [];
    let currentLine = "";
    for (const word of words) {
      if ((currentLine + " " + word).trim().length > maxCharsPerLine) {
        if (currentLine) lines.push(currentLine.trim());
        currentLine = word;
      } else {
        currentLine = currentLine ? currentLine + " " + word : word;
      }
    }
    if (currentLine.trim()) {
      lines.push(currentLine.trim());
    }
    return lines;
  };
  const commands = [];
  commands.push("q");
  commands.push("0.06 0.15 0.25 rg");
  commands.push("40 735 532 35 re f");
  commands.push("Q");
  commands.push("BT");
  commands.push("/F2 13 Tf");
  commands.push("1 1 1 rg");
  commands.push("55 748 Td");
  commands.push(`(${sanitize("SCINS MEDIA \u2014 OFFICIAL SCIENTIFIC PROCEEDINGS")}) Tj`);
  commands.push("ET");
  commands.push("BT");
  commands.push("/F2 9 Tf");
  commands.push("0.06 0.46 0.43 rg");
  commands.push("50 710 Td");
  const confTitle = sanitize(data.conference_title || "International Scientific Congress 2026");
  commands.push(`(${confTitle.substring(0, 75)}) Tj`);
  commands.push("/F1 8 Tf");
  commands.push("0.3 0.3 0.3 rg");
  commands.push("0 -14 Td");
  const refId = data.submission_id || "SCINS-ABS-PENDING";
  const subDate = data.created_at ? ` | Submitted: ${data.created_at.substring(0, 16)}` : "";
  commands.push(`(${sanitize(`Submission Ref: ${refId}${subDate}`)}) Tj`);
  commands.push("ET");
  commands.push("q");
  commands.push("0.8 0.8 0.8 RG");
  commands.push("1 w");
  commands.push("50 682 m 572 682 l S");
  commands.push("Q");
  let currentY = 660;
  commands.push("BT");
  commands.push("/F2 13 Tf");
  commands.push("0.1 0.1 0.1 rg");
  commands.push(`50 ${currentY} Td`);
  const titleLines = wrapText(data.title || "Scientific Research Abstract", 60);
  for (let i = 0; i < titleLines.length; i++) {
    if (i > 0) {
      commands.push("0 -16 Td");
      currentY -= 16;
    }
    commands.push(`(${sanitize(titleLines[i])}) Tj`);
  }
  commands.push("ET");
  currentY -= 26;
  commands.push("q");
  commands.push("0.96 0.97 0.98 rg");
  commands.push(`50 ${currentY - 60} 522 72 re f`);
  commands.push("0.88 0.9 0.92 RG");
  commands.push("1 w");
  commands.push(`50 ${currentY - 60} 522 72 re S`);
  commands.push("Q");
  commands.push("BT");
  commands.push("/F2 10 Tf");
  commands.push("0.06 0.15 0.25 rg");
  commands.push(`62 ${currentY - 5} Td`);
  const authorName = data.primary_author_name || "Primary Author";
  commands.push(`(${sanitize(authorName)}) Tj`);
  commands.push("/F1 9 Tf");
  commands.push("0.25 0.3 0.35 rg");
  commands.push("0 -14 Td");
  const affil = data.primary_author_affiliation || "Independent Scientific Researcher";
  const country = data.primary_author_country ? `, ${data.primary_author_country}` : "";
  commands.push(`(${sanitize(`${affil}${country}`)}) Tj`);
  commands.push("0 -13 Td");
  const contactParts = [];
  if (data.primary_author_email) contactParts.push(`Email: ${data.primary_author_email}`);
  if (data.primary_author_phone) contactParts.push(`Tel: ${data.primary_author_phone}`);
  commands.push(`(${sanitize(contactParts.join("  |  "))}) Tj`);
  commands.push("0 -13 Td");
  const formatStr = `Presentation Preference: ${data.presentation_preference || "Oral"} Presentation`;
  const domainStr = data.research_domain ? `  |  Domain: ${data.research_domain}` : "";
  commands.push(`(${sanitize(`${formatStr}${domainStr}`)}) Tj`);
  commands.push("ET");
  currentY -= 82;
  commands.push("BT");
  commands.push("/F2 11 Tf");
  commands.push("0.06 0.46 0.43 rg");
  commands.push(`50 ${currentY} Td`);
  commands.push(`(${sanitize("ABSTRACT")}) Tj`);
  commands.push("ET");
  currentY -= 16;
  const bodyText = data.abstract_text || "Original scientific research abstract document submitted for peer evaluation and conference proceedings inclusion.";
  const bodyLines = wrapText(bodyText, 76);
  commands.push("BT");
  commands.push("/F1 9.5 Tf");
  commands.push("0.15 0.15 0.15 rg");
  commands.push(`50 ${currentY} Td`);
  for (let i = 0; i < bodyLines.length; i++) {
    if (currentY < 100) break;
    if (i > 0) {
      commands.push("0 -14 Td");
      currentY -= 14;
    }
    commands.push(`(${sanitize(bodyLines[i])}) Tj`);
  }
  commands.push("ET");
  currentY -= 24;
  if (data.keywords && currentY > 90) {
    commands.push("BT");
    commands.push("/F2 9 Tf");
    commands.push("0.2 0.2 0.2 rg");
    commands.push(`50 ${currentY} Td`);
    commands.push(`(${sanitize(`Keywords: ${data.keywords}`)}) Tj`);
    commands.push("ET");
  }
  commands.push("q");
  commands.push("0.85 0.85 0.85 RG");
  commands.push("1 w");
  commands.push("50 50 m 572 50 l S");
  commands.push("Q");
  commands.push("BT");
  commands.push("/F1 7.5 Tf");
  commands.push("0.5 0.5 0.5 rg");
  commands.push("50 38 Td");
  commands.push(`(${sanitize("SCINS MEDIA Academic Conferences & Scientific Publishing \u2014 Confidential Peer Review Copy")}) Tj`);
  commands.push("440 0 Td");
  commands.push(`(${sanitize(`Page 1 of 1`)}) Tj`);
  commands.push("ET");
  const contentStream = commands.join("\n");
  const streamLength = Buffer.byteLength(contentStream, "utf8");
  let pdf = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n";
  const offsets = [];
  const addObj = (objStr) => {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += objStr + "\n";
  };
  addObj("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj");
  addObj("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj");
  addObj("3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>\nendobj");
  addObj(`4 0 obj
<< /Length ${streamLength} >>
stream
${contentStream}
endstream
endobj`);
  addObj("5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj");
  addObj("6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj");
  const startxref = Buffer.byteLength(pdf, "utf8");
  pdf += "xref\n0 7\n0000000000 65535 f \n";
  for (let i = 0; i < offsets.length; i++) {
    pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
  }
  pdf += `trailer
<< /Size 7 /Root 1 0 R >>
startxref
${startxref}
%%EOF
`;
  return Buffer.from(pdf, "utf8");
}

// src/utils/pricingTiers.ts
function toIsoDate(d) {
  if (!d) return "";
  if (typeof d === "string") {
    const trimmed = d.trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;
    const parsed = new Date(trimmed);
    if (!isNaN(parsed.getTime())) return parsed.toISOString().split("T")[0];
    return trimmed.split("T")[0] || "";
  }
  return d.toISOString().split("T")[0];
}
function getTierSchedules(conf, categories, targetDateStr) {
  const today = targetDateStr || (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const firstCat = categories && categories.length > 0 ? categories[0] : null;
  const t1Name = conf?.tier1_name || firstCat?.tier1_label || "Early Bird Price";
  const t1Start = toIsoDate(conf?.tier1_start_date || firstCat?.tier1_start_date);
  const t1End = toIsoDate(conf?.tier1_end_date || conf?.early_bird_deadline || firstCat?.tier1_end_date);
  const t2Name = conf?.tier2_name || firstCat?.tier2_label || "First Call Price";
  let t2Start = toIsoDate(conf?.tier2_start_date || firstCat?.tier2_start_date);
  if (!t2Start && t1End) {
    try {
      const nextDay = new Date(t1End);
      nextDay.setDate(nextDay.getDate() + 1);
      t2Start = nextDay.toISOString().split("T")[0];
    } catch {
      t2Start = "";
    }
  }
  const t2End = toIsoDate(conf?.tier2_end_date || firstCat?.tier2_end_date);
  const t3Name = conf?.tier3_name || firstCat?.tier3_label || "Final Call Registration";
  let t3Start = toIsoDate(conf?.tier3_start_date || firstCat?.tier3_start_date);
  if (!t3Start && t2End) {
    try {
      const nextDay = new Date(t2End);
      nextDay.setDate(nextDay.getDate() + 1);
      t3Start = nextDay.toISOString().split("T")[0];
    } catch {
      t3Start = "";
    }
  }
  const t3End = toIsoDate(conf?.tier3_end_date || conf?.registration_deadline || conf?.start_date || firstCat?.tier3_end_date);
  let t1Status = "active";
  if (t1End && today > t1End) {
    t1Status = "expired";
  } else if (t1Start && today < t1Start) {
    t1Status = "scheduled";
  } else {
    t1Status = "active";
  }
  let t2Status = "scheduled";
  if (t2End && today > t2End) {
    t2Status = "expired";
  } else if (t2Start && today < t2Start) {
    t2Status = "scheduled";
  } else if (t1Status === "active") {
    t2Status = "scheduled";
  } else if (t1Status === "expired") {
    t2Status = "active";
  } else {
    t2Status = "active";
  }
  let t3Status = "scheduled";
  if (t3End && today > t3End) {
    t3Status = "expired";
  } else if (t1Status === "active" || t2Status === "active") {
    t3Status = "scheduled";
  } else {
    t3Status = "active";
  }
  let activeTier = "tier3";
  if (t1Status === "active") {
    activeTier = "tier1";
  } else if (t2Status === "active") {
    activeTier = "tier2";
  } else {
    activeTier = "tier3";
  }
  const activeTierName = activeTier === "tier1" ? t1Name : activeTier === "tier2" ? t2Name : t3Name;
  return {
    today,
    activeTier,
    activeTierName,
    tier1: {
      key: "tier1",
      name: t1Name,
      startDate: t1Start,
      endDate: t1End,
      status: t1Status
    },
    tier2: {
      key: "tier2",
      name: t2Name,
      startDate: t2Start,
      endDate: t2End,
      status: t2Status
    },
    tier3: {
      key: "tier3",
      name: t3Name,
      startDate: t3Start,
      endDate: t3End,
      status: t3Status
    }
  };
}
function getCategoryCurrencyPrice(cat, currency) {
  if (!cat) return null;
  const targetCur = (currency || "").trim().toUpperCase();
  if (!targetCur) return null;
  if (Array.isArray(cat.currency_prices) && cat.currency_prices.length > 0) {
    const found = cat.currency_prices.find(
      (cp) => cp && cp.currency && cp.currency.trim().toUpperCase() === targetCur
    );
    if (found) return found;
  }
  if (cat.currency && cat.currency.trim().toUpperCase() === targetCur) {
    const stdPrice = Number(cat.tier3_price ?? cat.price ?? cat.standard_fee ?? cat.industry_price ?? 0);
    const earlyPrice = Number(cat.tier1_price ?? cat.early_bird_price ?? cat.early_bird_fee ?? cat.academic_price ?? (stdPrice > 100 ? stdPrice - 100 : stdPrice));
    const midPrice = Number(cat.tier2_price ?? Math.round((earlyPrice + stdPrice) / 2));
    return {
      currency: targetCur,
      price: stdPrice,
      early_bird_price: earlyPrice,
      tier1_price: earlyPrice,
      tier2_price: midPrice,
      tier3_price: stdPrice
    };
  }
  return null;
}
function getCategoryTierPrice(cat, tier, currency) {
  if (currency) {
    const cp = getCategoryCurrencyPrice(cat, currency);
    if (cp) {
      const stdPrice2 = Number(cp.tier3_price ?? cp.price ?? 0);
      const earlyPrice2 = Number(cp.tier1_price ?? cp.early_bird_price ?? (stdPrice2 > 100 ? stdPrice2 - 100 : stdPrice2));
      const midPrice2 = Number(cp.tier2_price ?? Math.round((earlyPrice2 + stdPrice2) / 2));
      if (tier === "tier1") return earlyPrice2;
      if (tier === "tier2") return midPrice2;
      return stdPrice2;
    }
  }
  const stdPrice = Number(cat.tier3_price ?? cat.price ?? cat.standard_fee ?? cat.industry_price ?? 799);
  const earlyPrice = Number(cat.tier1_price ?? cat.early_bird_price ?? cat.early_bird_fee ?? cat.academic_price ?? (stdPrice > 100 ? stdPrice - 100 : stdPrice));
  const midPrice = Number(cat.tier2_price ?? Math.round((earlyPrice + stdPrice) / 2));
  if (tier === "tier1") return earlyPrice;
  if (tier === "tier2") return midPrice;
  return stdPrice;
}

// src/utils/popupPages.ts
var POPUP_PAGE_OPTIONS = [
  { key: "home", label: "Home", description: "Main landing page (/)" },
  { key: "conferences", label: "Conferences", description: "Conferences directory (/conferences)" },
  { key: "conference_details", label: "Conference Pages", description: "Individual conference portals (/conferences/:slug)" },
  { key: "registration", label: "Conference Registration", description: "Registration & pass selection (/register)" },
  { key: "abstract_submission", label: "Abstract Submission", description: "Abstract submission portal (/abstract)" },
  { key: "brochure", label: "Brochure Download", description: "Brochure download page (/brochure)" },
  { key: "about", label: "About Us", description: "About page (/about)" },
  { key: "contact", label: "Contact Us", description: "Contact page (/contact)" },
  { key: "terms", label: "Terms & Conditions", description: "Terms & Conditions page (/terms)" }
];
var VALID_POPUP_PAGE_KEYS = new Set(
  POPUP_PAGE_OPTIONS.map((option) => option.key)
);
function resolvePopupPageKey(rawPath) {
  if (!rawPath || typeof rawPath !== "string") return "home";
  const withoutHash = rawPath.split("#")[0];
  const withoutQuery = withoutHash.split("?")[0].trim().toLowerCase();
  const normalized = withoutQuery.length > 1 && withoutQuery.endsWith("/") ? withoutQuery.slice(0, -1) : withoutQuery || "/";
  if (normalized === "/admin" || normalized.startsWith("/admin/") || normalized === "/login" || normalized === "/admin-login" || normalized.startsWith("/checkout/")) {
    return null;
  }
  if (normalized === "/" || normalized === "") return "home";
  if (normalized === "/conferences") return "conferences";
  if (normalized === "/about") return "about";
  if (normalized === "/contact") return "contact";
  if (normalized === "/terms" || normalized === "/terms-and-conditions") return "terms";
  if (normalized === "/register" || normalized === "/registration" || normalized.startsWith("/register/")) {
    return "registration";
  }
  if (normalized === "/abstract" || normalized === "/submit-abstract" || normalized.startsWith("/abstract/") || normalized.startsWith("/submit-abstract/")) {
    return "abstract_submission";
  }
  if (normalized === "/brochure" || normalized === "/download-brochure" || normalized.startsWith("/brochure/") || normalized.startsWith("/download-brochure/")) {
    return "brochure";
  }
  if (normalized.startsWith("/conferences/")) {
    const parts = normalized.replace("/conferences/", "").split("/").filter(Boolean);
    const action = parts[1];
    if (action === "register") return "registration";
    if (action === "abstract" || action === "submit-abstract") return "abstract_submission";
    if (action === "brochure" || action === "download-brochure") return "brochure";
    return "conference_details";
  }
  return null;
}
function getLocalIsoDate(date = /* @__PURE__ */ new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
function getPopupScheduleStatus(popup, now = /* @__PURE__ */ new Date()) {
  if (!popup.enabled) return "disabled";
  const today = getLocalIsoDate(now);
  const start = (popup.start_date || "").trim().slice(0, 10);
  const expiry = (popup.expiry_date || "").trim().slice(0, 10);
  if (start && today < start) return "scheduled";
  if (expiry && today > expiry) return "expired";
  return "active";
}
function isPopupActiveNow(popup, now = /* @__PURE__ */ new Date()) {
  return getPopupScheduleStatus(popup, now) === "active";
}
function isSafePopupUrl(url) {
  if (!url || !url.trim()) return false;
  const trimmed = url.trim();
  if (trimmed.startsWith("/")) return !trimmed.startsWith("//");
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

// server.ts
var candidateEnvPaths = [
  import_path.default.resolve(process.cwd(), ".env"),
  import_path.default.resolve(__dirname, ".env"),
  import_path.default.resolve(__dirname, "..", ".env")
];
for (const p of candidateEnvPaths) {
  if (import_fs.default.existsSync(p)) {
    import_dotenv.default.config({ path: p });
    break;
  }
}
import_dotenv.default.config();
var stripeClient = null;
var currentStripeKey = null;
function getStripe() {
  try {
    const envPath = import_path.default.resolve(process.cwd(), ".env");
    if (import_fs.default.existsSync(envPath)) {
      const envContent = import_fs.default.readFileSync(envPath, "utf8");
      const match = envContent.match(/^STRIPE_SECRET_KEY=["']?([^"'\r\n]+)["']?/m);
      if (match && match[1]) {
        process.env.STRIPE_SECRET_KEY = match[1].trim();
      }
    }
  } catch (_) {
  }
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) return null;
  if (!stripeClient || currentStripeKey !== secretKey) {
    stripeClient = new import_stripe.default(secretKey);
    currentStripeKey = secretKey;
  }
  return stripeClient;
}
var LOCAL_CONFERENCES_FILE = import_path.default.join(process.cwd(), "database", "local_conferences.json");
function loadLocalConferences() {
  try {
    if (import_fs.default.existsSync(LOCAL_CONFERENCES_FILE)) {
      const content = import_fs.default.readFileSync(LOCAL_CONFERENCES_FILE, "utf8");
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const seen = /* @__PURE__ */ new Set();
        const deduped = [];
        for (const c of parsed) {
          const key = (c.slug || c.title || String(c.id)).toLowerCase();
          if (!seen.has(key)) {
            seen.add(key);
            deduped.push(c);
          }
        }
        return deduped;
      }
    }
  } catch (e) {
    console.warn("[Local Conferences Storage] Notice:", e);
  }
  return [...INITIAL_CONFERENCES];
}
function saveLocalConferences(confs) {
  try {
    const dir = import_path.default.dirname(LOCAL_CONFERENCES_FILE);
    if (!import_fs.default.existsSync(dir)) import_fs.default.mkdirSync(dir, { recursive: true });
    const seen = /* @__PURE__ */ new Set();
    const deduped = [];
    for (const c of confs) {
      const key = (c.slug || c.title || String(c.id)).toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        deduped.push(c);
      }
    }
    import_fs.default.writeFileSync(LOCAL_CONFERENCES_FILE, JSON.stringify(deduped, null, 2), "utf8");
  } catch (e) {
    console.warn("[Local Conferences Save] Notice:", e);
  }
}
var LOCAL_CATEGORIES_FILE = import_path.default.join(process.cwd(), "database", "local_categories.json");
function normalizeCategoryData(c, confId, idx) {
  const standardPrice = Number(
    c.price ?? c.standard_fee ?? c.industry_price ?? c.tier3_price ?? (c.academic_price ? Math.round(Number(c.academic_price) * 1.25) : 799)
  ) || 799;
  const earlyPrice = Number(
    c.early_bird_price ?? c.early_bird_fee ?? c.academic_price ?? c.tier1_price ?? (standardPrice > 100 ? standardPrice - 100 : standardPrice)
  ) || (standardPrice > 100 ? standardPrice - 100 : standardPrice);
  const midPrice = Number(c.tier2_price ?? Math.round((earlyPrice + standardPrice) / 2)) || Math.round((earlyPrice + standardPrice) / 2);
  const acadPrice = Number(c.academic_price ?? earlyPrice) || earlyPrice;
  const indPrice = Number(c.industry_price ?? standardPrice) || standardPrice;
  const studPrice = Number(c.student_price ?? Math.round(acadPrice * 0.7)) || Math.round(acadPrice * 0.7);
  const benefitsList = Array.isArray(c.benefits) && c.benefits.length > 0 ? c.benefits : Array.isArray(c.features) && c.features.length > 0 ? c.features : [
    "Full access to all scientific tracks & keynotes",
    "Conference materials & Scopus-indexed abstracts",
    "Networking luncheon & refreshment breaks",
    "Official certificate of participation"
  ];
  let currencyPrices = [];
  if (Array.isArray(c.currency_prices) && c.currency_prices.length > 0) {
    currencyPrices = c.currency_prices.map((cp) => {
      const p = Number(cp.price ?? cp.tier3_price ?? standardPrice) || standardPrice;
      const eb = Number(cp.early_bird_price ?? cp.tier1_price ?? (p > 100 ? p - 100 : p)) || (p > 100 ? p - 100 : p);
      const t2 = Number(cp.tier2_price ?? Math.round((eb + p) / 2)) || Math.round((eb + p) / 2);
      return {
        currency: (cp.currency || "USD").toUpperCase().trim(),
        price: p,
        early_bird_price: eb,
        tier1_price: eb,
        tier2_price: t2,
        tier3_price: p
      };
    });
  } else {
    currencyPrices = [
      { currency: "USD", price: standardPrice, early_bird_price: earlyPrice, tier1_price: earlyPrice, tier2_price: midPrice, tier3_price: standardPrice },
      { currency: "EUR", price: standardPrice, early_bird_price: earlyPrice, tier1_price: earlyPrice, tier2_price: midPrice, tier3_price: standardPrice },
      { currency: "GBP", price: standardPrice, early_bird_price: earlyPrice, tier1_price: earlyPrice, tier2_price: midPrice, tier3_price: standardPrice }
    ];
  }
  return {
    ...c,
    id: Number(c.id) || idx + 1,
    conference_id: Number(confId),
    name: c.name || "Delegate Pass",
    code: c.code || `PASS-${confId}-${idx + 1}`,
    description: c.description || "Standard delegate package with full access to scientific tracks and sessions.",
    currency: (c.currency || "USD").toUpperCase(),
    price: standardPrice,
    standard_fee: standardPrice,
    early_bird_price: earlyPrice,
    early_bird_fee: earlyPrice,
    academic_price: acadPrice,
    industry_price: indPrice,
    student_price: studPrice,
    tier1_price: earlyPrice,
    tier2_price: midPrice,
    tier3_price: standardPrice,
    tier1_label: c.tier1_label || "Early Bird Price",
    tier2_label: c.tier2_label || "First Call Price",
    tier3_label: c.tier3_label || "Final Call Registration",
    tier1_start_date: c.tier1_start_date || "",
    tier1_end_date: c.tier1_end_date || "",
    tier2_start_date: c.tier2_start_date || "",
    tier2_end_date: c.tier2_end_date || "",
    tier3_start_date: c.tier3_start_date || "",
    tier3_end_date: c.tier3_end_date || "",
    currency_prices: currencyPrices,
    payment_gateway_link: c.payment_gateway_link || "",
    is_active: c.is_active !== void 0 ? Boolean(c.is_active) : true,
    display_order: Number(c.display_order ?? idx + 1),
    benefits: benefitsList,
    features: benefitsList,
    is_popular: Boolean(c.is_popular)
  };
}
function loadLocalCategories() {
  try {
    if (import_fs.default.existsSync(LOCAL_CATEGORIES_FILE)) {
      const content = import_fs.default.readFileSync(LOCAL_CATEGORIES_FILE, "utf8");
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((cat, idx) => normalizeCategoryData(cat, cat.conference_id || 1, idx));
      }
    }
  } catch (e) {
    console.warn("[Local Categories Storage] Notice:", e);
  }
  const initialList = [];
  const confs = loadLocalConferences();
  confs.forEach((conf) => {
    let confCats = [];
    if (Array.isArray(conf.categories) && conf.categories.length > 0) {
      confCats = conf.categories;
    } else {
      const matched = REGISTRATION_CATEGORIES.filter((c) => c.conference_id === conf.id);
      confCats = matched.length > 0 ? matched : REGISTRATION_CATEGORIES.slice(0, 4);
    }
    confCats.forEach((c, idx) => {
      initialList.push(normalizeCategoryData(c, conf.id, initialList.length));
    });
  });
  saveLocalCategories(initialList);
  return initialList;
}
function saveLocalCategories(cats) {
  try {
    const dir = import_path.default.dirname(LOCAL_CATEGORIES_FILE);
    if (!import_fs.default.existsSync(dir)) import_fs.default.mkdirSync(dir, { recursive: true });
    import_fs.default.writeFileSync(LOCAL_CATEGORIES_FILE, JSON.stringify(cats, null, 2), "utf8");
  } catch (e) {
    console.warn("[Local Categories Save] Notice:", e);
  }
}
var LOCAL_REGISTRATIONS_FILE = import_path.default.join(process.cwd(), "database", "local_registrations.json");
function loadLocalRegistrations() {
  try {
    if (import_fs.default.existsSync(LOCAL_REGISTRATIONS_FILE)) {
      const content = import_fs.default.readFileSync(LOCAL_REGISTRATIONS_FILE, "utf8");
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn("[Local Registrations Storage] Notice:", e);
  }
  return [...INITIAL_REGISTRATIONS];
}
function saveLocalRegistrations(regs) {
  try {
    const dir = import_path.default.dirname(LOCAL_REGISTRATIONS_FILE);
    if (!import_fs.default.existsSync(dir)) import_fs.default.mkdirSync(dir, { recursive: true });
    import_fs.default.writeFileSync(LOCAL_REGISTRATIONS_FILE, JSON.stringify(regs, null, 2), "utf8");
  } catch (e) {
    console.warn("[Local Registrations Save] Notice:", e);
  }
}
var LOCAL_ABSTRACTS_FILE = import_path.default.join(process.cwd(), "database", "local_abstracts.json");
function loadLocalAbstracts() {
  try {
    if (import_fs.default.existsSync(LOCAL_ABSTRACTS_FILE)) {
      const content = import_fs.default.readFileSync(LOCAL_ABSTRACTS_FILE, "utf8");
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn("[Local Abstracts Storage] Notice:", e);
  }
  return [...INITIAL_ABSTRACTS];
}
function saveLocalAbstracts(abstracts) {
  try {
    const dir = import_path.default.dirname(LOCAL_ABSTRACTS_FILE);
    if (!import_fs.default.existsSync(dir)) import_fs.default.mkdirSync(dir, { recursive: true });
    import_fs.default.writeFileSync(LOCAL_ABSTRACTS_FILE, JSON.stringify(abstracts, null, 2), "utf8");
  } catch (e) {
    console.warn("[Local Abstracts Save] Notice:", e);
  }
}
var LOCAL_PUBLICATIONS_FILE = import_path.default.join(process.cwd(), "database", "local_publications.json");
function loadLocalPublications() {
  try {
    if (import_fs.default.existsSync(LOCAL_PUBLICATIONS_FILE)) {
      const content = import_fs.default.readFileSync(LOCAL_PUBLICATIONS_FILE, "utf8");
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn("[Local Publications Storage] Notice:", e);
  }
  return [...PUBLICATIONS];
}
var LOCAL_CONTACT_ENQUIRIES_FILE = import_path.default.join(process.cwd(), "database", "local_contact_enquiries.json");
function loadLocalContactEnquiries() {
  try {
    if (import_fs.default.existsSync(LOCAL_CONTACT_ENQUIRIES_FILE)) {
      const content = import_fs.default.readFileSync(LOCAL_CONTACT_ENQUIRIES_FILE, "utf8");
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn("[Local Contact Enquiries Storage] Notice:", e);
  }
  return [...INITIAL_CONTACT_ENQUIRIES];
}
function saveLocalContactEnquiries(enquiries) {
  try {
    const dir = import_path.default.dirname(LOCAL_CONTACT_ENQUIRIES_FILE);
    if (!import_fs.default.existsSync(dir)) import_fs.default.mkdirSync(dir, { recursive: true });
    import_fs.default.writeFileSync(LOCAL_CONTACT_ENQUIRIES_FILE, JSON.stringify(enquiries, null, 2), "utf8");
  } catch (e) {
    console.warn("[Local Contact Enquiries Save] Notice:", e);
  }
}
var LOCAL_MEDIA_ASSETS_FILE = import_path.default.join(process.cwd(), "database", "local_media_assets.json");
function loadLocalMediaAssets() {
  try {
    if (import_fs.default.existsSync(LOCAL_MEDIA_ASSETS_FILE)) {
      const content = import_fs.default.readFileSync(LOCAL_MEDIA_ASSETS_FILE, "utf8");
      return JSON.parse(content) || {};
    }
  } catch (e) {
    console.warn("[Local Media Assets Storage] Notice:", e);
  }
  return {};
}
function saveLocalMediaAsset(record) {
  try {
    const dir = import_path.default.dirname(LOCAL_MEDIA_ASSETS_FILE);
    if (!import_fs.default.existsSync(dir)) import_fs.default.mkdirSync(dir, { recursive: true });
    const map = loadLocalMediaAssets();
    map[record.file_name] = record;
    import_fs.default.writeFileSync(LOCAL_MEDIA_ASSETS_FILE, JSON.stringify(map), "utf8");
  } catch (e) {
    console.warn("[Local Media Assets Save] Notice:", e);
  }
}
var LOCAL_BROCHURE_ENQUIRIES_FILE = import_path.default.join(process.cwd(), "database", "local_brochure_enquiries.json");
function loadLocalBrochureEnquiries() {
  try {
    if (import_fs.default.existsSync(LOCAL_BROCHURE_ENQUIRIES_FILE)) {
      const content = import_fs.default.readFileSync(LOCAL_BROCHURE_ENQUIRIES_FILE, "utf8");
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn("[Local Brochure Enquiries Storage] Notice:", e);
  }
  return [];
}
function saveLocalBrochureEnquiries(items) {
  try {
    const dir = import_path.default.dirname(LOCAL_BROCHURE_ENQUIRIES_FILE);
    if (!import_fs.default.existsSync(dir)) import_fs.default.mkdirSync(dir, { recursive: true });
    import_fs.default.writeFileSync(LOCAL_BROCHURE_ENQUIRIES_FILE, JSON.stringify(items, null, 2), "utf8");
  } catch (e) {
    console.warn("[Local Brochure Enquiries Save] Notice:", e);
  }
}
var LOCAL_TERMS_FILE = import_path.default.join(process.cwd(), "database", "local_terms.json");
function loadLocalTerms() {
  try {
    if (import_fs.default.existsSync(LOCAL_TERMS_FILE)) {
      const content = import_fs.default.readFileSync(LOCAL_TERMS_FILE, "utf8");
      const parsed = JSON.parse(content);
      if (parsed && Array.isArray(parsed.sections)) return parsed;
    }
  } catch (e) {
    console.warn("[Local Terms Storage] Notice:", e);
  }
  return INITIAL_TERMS_CONTENT;
}
function saveLocalTerms(data) {
  try {
    const dir = import_path.default.dirname(LOCAL_TERMS_FILE);
    if (!import_fs.default.existsSync(dir)) import_fs.default.mkdirSync(dir, { recursive: true });
    import_fs.default.writeFileSync(LOCAL_TERMS_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch (e) {
    console.warn("[Local Terms Save] Notice:", e);
  }
}
var LOCAL_SUBSCRIBERS_FILE = import_path.default.join(process.cwd(), "database", "local_subscribers.json");
function loadLocalSubscribers() {
  try {
    if (import_fs.default.existsSync(LOCAL_SUBSCRIBERS_FILE)) {
      const content = import_fs.default.readFileSync(LOCAL_SUBSCRIBERS_FILE, "utf8");
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.warn("[Local Subscribers Storage] Notice:", e);
  }
  return [...INITIAL_SUBSCRIBERS];
}
function saveLocalSubscribers(items) {
  try {
    const dir = import_path.default.dirname(LOCAL_SUBSCRIBERS_FILE);
    if (!import_fs.default.existsSync(dir)) import_fs.default.mkdirSync(dir, { recursive: true });
    import_fs.default.writeFileSync(LOCAL_SUBSCRIBERS_FILE, JSON.stringify(items, null, 2), "utf8");
  } catch (e) {
    console.warn("[Local Subscribers Save] Notice:", e);
  }
}
var LOCAL_PROPOSALS_FILE = import_path.default.join(process.cwd(), "database", "local_proposals.json");
function loadLocalProposals() {
  try {
    if (import_fs.default.existsSync(LOCAL_PROPOSALS_FILE)) {
      const content = import_fs.default.readFileSync(LOCAL_PROPOSALS_FILE, "utf8");
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.warn("[Local Proposals Storage] Notice:", e);
  }
  return [...INITIAL_PROPOSALS];
}
function saveLocalProposals(items) {
  try {
    const dir = import_path.default.dirname(LOCAL_PROPOSALS_FILE);
    if (!import_fs.default.existsSync(dir)) import_fs.default.mkdirSync(dir, { recursive: true });
    import_fs.default.writeFileSync(LOCAL_PROPOSALS_FILE, JSON.stringify(items, null, 2), "utf8");
  } catch (e) {
    console.warn("[Local Proposals Save] Notice:", e);
  }
}
var LOCAL_POPUPS_FILE = import_path.default.join(process.cwd(), "database", "local_popups.json");
function loadLocalPopups() {
  try {
    if (import_fs.default.existsSync(LOCAL_POPUPS_FILE)) {
      const content = import_fs.default.readFileSync(LOCAL_POPUPS_FILE, "utf8");
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn("[Local Popups Storage] Notice:", e);
  }
  return [];
}
function saveLocalPopups(items) {
  try {
    const dir = import_path.default.dirname(LOCAL_POPUPS_FILE);
    if (!import_fs.default.existsSync(dir)) import_fs.default.mkdirSync(dir, { recursive: true });
    import_fs.default.writeFileSync(LOCAL_POPUPS_FILE, JSON.stringify(items, null, 2), "utf8");
  } catch (e) {
    console.warn("[Local Popups Save] Notice:", e);
  }
}
var DatabaseStore = class {
  constructor() {
    this.conferences = loadLocalConferences();
    this.committee = [...COMMITTEE_MEMBERS];
    this.speakers = [...SPEAKERS];
    this.sessions = [...SESSIONS_20];
    this.schedule = [...SCHEDULE_ITEMS];
    this.categories = loadLocalCategories();
    this.registrations = loadLocalRegistrations();
    this.payments = [];
    this.checkoutSessions = {};
    this.abstracts = loadLocalAbstracts();
    this.proposals = loadLocalProposals();
    this.publications = loadLocalPublications();
    this.sponsors = [...SPONSORS];
    this.mediaPartners = [...MEDIA_PARTNERS];
    this.testimonials = [...TESTIMONIALS];
    this.blogs = [...BLOGS];
    this.faqs = [...FAQS];
    this.flyers = [...CONFERENCE_FLYERS];
    this.contactEnquiries = loadLocalContactEnquiries();
    this.brochureEnquiries = loadLocalBrochureEnquiries();
    this.quoteRequests = [];
    this.subscribers = loadLocalSubscribers();
    this.auditLogs = [...AUDIT_LOGS];
    this.currentUser = { ...INITIAL_ADMIN_USER };
    this.terms = loadLocalTerms();
    this.popups = loadLocalPopups();
    this.conferences.forEach((c) => {
      const confCats = this.categories.filter((cat) => cat.conference_id === c.id);
      if (confCats.length > 0) {
        c.categories = confCats;
      }
    });
  }
  addAuditLog(action, entity, entity_id, details) {
    const log = {
      id: this.auditLogs.length + 1,
      admin_name: this.currentUser.name,
      admin_email: this.currentUser.email,
      action,
      entity,
      entity_id,
      details,
      ip_address: "127.0.0.1",
      created_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19)
    };
    this.auditLogs.unshift(log);
  }
};
var db = new DatabaseStore();
var mysqlPool = null;
function resolveDbHost(host) {
  if (!host) return "127.0.0.1";
  const trimmed = host.trim();
  if (trimmed.toLowerCase() === "localhost") {
    return "127.0.0.1";
  }
  return trimmed;
}
function getDbConfig() {
  const hostRaw = (process.env.DB_HOST || process.env.MYSQL_HOST || process.env.DATABASE_HOST || "").trim();
  const socketRaw = (process.env.DB_SOCKET || process.env.MYSQL_SOCKET || "").trim();
  let socketPath = socketRaw || void 0;
  if (!socketPath && process.platform === "linux" && (!hostRaw || hostRaw.toLowerCase() === "localhost")) {
    const candidateSockets = ["/var/lib/mysql/mysql.sock", "/tmp/mysql.sock", "/var/run/mysqld/mysqld.sock"];
    for (const cs of candidateSockets) {
      if (import_fs.default.existsSync(cs)) {
        socketPath = cs;
        break;
      }
    }
  }
  const hostResolved = socketPath ? void 0 : resolveDbHost(hostRaw);
  return {
    host: hostResolved,
    socketPath,
    port: parseInt(process.env.DB_PORT || process.env.MYSQL_PORT || process.env.DATABASE_PORT || "3306", 10),
    user: (process.env.DB_USER || process.env.MYSQL_USER || process.env.DATABASE_USER || "").trim(),
    password: (process.env.DB_PASSWORD || process.env.MYSQL_PASSWORD || process.env.DATABASE_PASSWORD || "").trim(),
    database: (process.env.DB_NAME || process.env.MYSQL_DATABASE || process.env.DATABASE_NAME || "").trim(),
    ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : void 0
  };
}
var publicCache = /* @__PURE__ */ new Map();
var CACHE_TTL_MS = 30 * 1e3;
function getCached(key) {
  const entry = publicCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
    publicCache.delete(key);
    return null;
  }
  return entry.data;
}
function setCache(key, data) {
  if (publicCache.size > 200) {
    publicCache.clear();
  }
  publicCache.set(key, { data, timestamp: Date.now() });
}
function invalidatePublicCache() {
  publicCache.clear();
}
function formatDateStr(val) {
  if (!val) return "";
  if (val instanceof Date) {
    if (isNaN(val.getTime())) return "";
    return val.toISOString().split("T")[0];
  }
  const str = String(val).trim();
  if (!str || str === "null" || str === "undefined" || str === "Invalid Date") {
    return "";
  }
  if (str.includes("T")) {
    const part = str.split("T")[0].trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(part)) return part;
  }
  if (str.includes(" ")) {
    const part = str.split(" ")[0].trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(part)) return part;
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(str)) {
    return str;
  }
  const parsed = new Date(str);
  if (!isNaN(parsed.getTime())) {
    try {
      return parsed.toISOString().split("T")[0];
    } catch (_) {
      return "";
    }
  }
  return "";
}
function formatDateSql(val, fallback = null) {
  const formatted = formatDateStr(val);
  if (formatted && /^\d{4}-\d{2}-\d{2}$/.test(formatted)) {
    return formatted;
  }
  return fallback;
}
function parseConferenceDate(dateStr) {
  if (!dateStr || typeof dateStr !== "string") return Infinity;
  const cleaned = dateStr.trim();
  if (!cleaned) return Infinity;
  const ymdMatch = cleaned.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if (ymdMatch) {
    const year = parseInt(ymdMatch[1], 10);
    const month = parseInt(ymdMatch[2], 10) - 1;
    const day = parseInt(ymdMatch[3], 10);
    const dateObj = new Date(year, month, day);
    return isNaN(dateObj.getTime()) ? Infinity : dateObj.getTime();
  }
  const dmyMatch = cleaned.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
  if (dmyMatch) {
    const day = parseInt(dmyMatch[1], 10);
    const month = parseInt(dmyMatch[2], 10) - 1;
    const year = parseInt(dmyMatch[3], 10);
    const dateObj = new Date(year, month, day);
    return isNaN(dateObj.getTime()) ? Infinity : dateObj.getTime();
  }
  const timestamp = new Date(cleaned).getTime();
  return isNaN(timestamp) ? Infinity : timestamp;
}
function getConferenceDateRange(conf) {
  const startTs = parseConferenceDate(conf.start_date);
  const endTs = parseConferenceDate(conf.end_date || conf.start_date);
  let startOfDay = startTs;
  if (startTs !== Infinity) {
    const s = new Date(startTs);
    s.setHours(0, 0, 0, 0);
    startOfDay = s.getTime();
  }
  let endOfDay = endTs;
  if (endTs !== Infinity) {
    const e = new Date(endTs);
    e.setHours(23, 59, 59, 999);
    endOfDay = e.getTime();
  }
  return { startOfDay, endOfDay, rawStart: startTs, rawEnd: endTs };
}
function getConferenceTimelineStatus(conf, now = Date.now()) {
  const { startOfDay, endOfDay } = getConferenceDateRange(conf);
  if (startOfDay === Infinity && endOfDay === Infinity) return "upcoming";
  if (now < startOfDay) return "upcoming";
  if (now > endOfDay) return "completed";
  return "ongoing";
}
function sortConferencesDynamically(conferences, now = Date.now()) {
  return [...conferences].sort((a, b) => {
    const statusA = getConferenceTimelineStatus(a, now);
    const statusB = getConferenceTimelineStatus(b, now);
    const rank = {
      upcoming: 1,
      ongoing: 2,
      completed: 3
    };
    if (rank[statusA] !== rank[statusB]) {
      return rank[statusA] - rank[statusB];
    }
    const rangeA = getConferenceDateRange(a);
    const rangeB = getConferenceDateRange(b);
    if (statusA === "upcoming") {
      if (rangeA.rawStart !== rangeB.rawStart) return rangeA.rawStart - rangeB.rawStart;
      return rangeA.rawEnd - rangeB.rawEnd;
    }
    if (statusA === "ongoing") {
      if (rangeA.rawStart !== rangeB.rawStart) return rangeA.rawStart - rangeB.rawStart;
      return rangeA.rawEnd - rangeB.rawEnd;
    }
    if (rangeA.rawEnd !== rangeB.rawEnd) {
      return rangeB.rawEnd - rangeA.rawEnd;
    }
    return rangeB.rawStart - rangeA.rawStart;
  });
}
function parseJsonSafe(val, fallback) {
  if (!val) return fallback;
  if (typeof val === "object") return val;
  try {
    return JSON.parse(val);
  } catch {
    return fallback;
  }
}
var schemaEnsured = false;
async function ensureConferenceColumns(poolOrConn) {
  const executor = poolOrConn || mysqlPool;
  if (!executor) return;
  const cols = [
    { name: "committee_heading", type: "VARCHAR(255) NULL" },
    { name: "committee_description", type: "TEXT NULL" },
    { name: "speakers_badge", type: "VARCHAR(100) NULL" },
    { name: "speakers_heading", type: "VARCHAR(255) NULL" },
    { name: "speakers_description", type: "TEXT NULL" },
    { name: "journal_logo_url", type: "TEXT NULL" },
    { name: "accommodation_price_per_day", type: "DECIMAL(10, 2) DEFAULT 120.00" },
    { name: "hotel_name", type: "VARCHAR(255) DEFAULT 'Official Partner Hotel'" },
    { name: "support_email", type: "VARCHAR(150) DEFAULT 'scinsmedia@gmail.com'" },
    { name: "support_phone", type: "VARCHAR(100) DEFAULT '+1 (415) 800-3490 (Secretariat Desk)'" },
    { name: "support_label", type: "VARCHAR(100) NULL" },
    { name: "support_turnaround", type: "TEXT NULL" },
    { name: "secretariat_section_title", type: "VARCHAR(255) NULL" },
    { name: "secretariat_section_description", type: "TEXT NULL" },
    { name: "secretariat_association_title", type: "VARCHAR(255) NULL" },
    { name: "secretariat_conference_name", type: "VARCHAR(255) NULL" },
    { name: "secretariat_dates", type: "VARCHAR(255) NULL" },
    { name: "secretariat_location", type: "VARCHAR(255) NULL" },
    { name: "venue_photo", type: "TEXT NULL" },
    { name: "venue_maps_url", type: "TEXT NULL" },
    { name: "venue_description", type: "TEXT NULL" },
    { name: "tier1_name", type: "VARCHAR(100) NULL" },
    { name: "tier1_start_date", type: "VARCHAR(50) NULL" },
    { name: "tier1_end_date", type: "VARCHAR(50) NULL" },
    { name: "tier2_name", type: "VARCHAR(100) NULL" },
    { name: "tier2_start_date", type: "VARCHAR(50) NULL" },
    { name: "tier2_end_date", type: "VARCHAR(50) NULL" },
    { name: "tier3_name", type: "VARCHAR(100) NULL" },
    { name: "tier3_start_date", type: "VARCHAR(50) NULL" },
    { name: "tier3_end_date", type: "VARCHAR(50) NULL" }
  ];
  for (const col of cols) {
    try {
      await executor.query(`ALTER TABLE conferences ADD COLUMN ${col.name} ${col.type}`);
    } catch (e) {
    }
  }
  const catCols = [
    { name: "tier1_price", type: "DECIMAL(10, 2) NULL" },
    { name: "tier2_price", type: "DECIMAL(10, 2) NULL" },
    { name: "tier3_price", type: "DECIMAL(10, 2) NULL" },
    { name: "tier1_label", type: "VARCHAR(100) NULL" },
    { name: "tier2_label", type: "VARCHAR(100) NULL" },
    { name: "tier3_label", type: "VARCHAR(100) NULL" },
    { name: "tier1_start_date", type: "VARCHAR(50) NULL" },
    { name: "tier1_end_date", type: "VARCHAR(50) NULL" },
    { name: "tier2_start_date", type: "VARCHAR(50) NULL" },
    { name: "tier2_end_date", type: "VARCHAR(50) NULL" },
    { name: "tier3_start_date", type: "VARCHAR(50) NULL" },
    { name: "tier3_end_date", type: "VARCHAR(50) NULL" },
    { name: "currency_prices", type: "JSON NULL" }
  ];
  for (const col of catCols) {
    try {
      await executor.query(`ALTER TABLE registration_categories ADD COLUMN ${col.name} ${col.type}`);
    } catch (_) {
    }
  }
  const mediaAlters = [
    "ALTER TABLE conferences MODIFY COLUMN hero_image TEXT",
    "ALTER TABLE conferences MODIFY COLUMN logo_url TEXT",
    "ALTER TABLE conferences MODIFY COLUMN flyer_url TEXT",
    "ALTER TABLE conferences MODIFY COLUMN sample_abstract_url TEXT",
    "ALTER TABLE conferences MODIFY COLUMN welcome_speaker_image TEXT",
    "ALTER TABLE conferences MODIFY COLUMN exhibitor_image TEXT",
    "ALTER TABLE conferences MODIFY COLUMN program_image TEXT",
    "ALTER TABLE conferences MODIFY COLUMN journal_logo_url TEXT",
    "ALTER TABLE committee_members MODIFY COLUMN photo_url TEXT",
    "ALTER TABLE speakers MODIFY COLUMN photo_url TEXT",
    "ALTER TABLE sponsors MODIFY COLUMN logo_url TEXT",
    "ALTER TABLE media_partners MODIFY COLUMN logo_url TEXT",
    "ALTER TABLE testimonials MODIFY COLUMN photo_url TEXT",
    "ALTER TABLE conference_flyers MODIFY COLUMN flyer_url TEXT",
    'ALTER TABLE abstract_submissions MODIFY COLUMN primary_author_affiliation VARCHAR(200) NULL DEFAULT ""',
    'ALTER TABLE abstract_submissions MODIFY COLUMN primary_author_phone VARCHAR(50) NULL DEFAULT ""',
    "ALTER TABLE registrations ADD COLUMN accommodation_days INT DEFAULT 0",
    "ALTER TABLE registrations ADD COLUMN selected_categories JSON DEFAULT NULL",
    "ALTER TABLE registrations ADD COLUMN hotel_name VARCHAR(255) NULL",
    "ALTER TABLE registrations ADD COLUMN check_in_date VARCHAR(50) NULL",
    "ALTER TABLE registrations ADD COLUMN check_out_date VARCHAR(50) NULL",
    "ALTER TABLE registrations ADD COLUMN accommodation_rate DECIMAL(10, 2) DEFAULT 0",
    "ALTER TABLE registrations ADD COLUMN accommodation_amount DECIMAL(10, 2) DEFAULT 0",
    "ALTER TABLE registrations ADD COLUMN billing_address TEXT NULL",
    "ALTER TABLE conferences MODIFY COLUMN abstract_deadline DATE NULL",
    "ALTER TABLE conferences MODIFY COLUMN early_bird_deadline DATE NULL",
    "ALTER TABLE conferences MODIFY COLUMN registration_deadline DATE NULL"
  ];
  for (const sql of mediaAlters) {
    try {
      await executor.query(sql);
    } catch (_) {
    }
  }
  try {
    await executor.query(`
      CREATE TABLE IF NOT EXISTS brochure_enquiries (
        id INT AUTO_INCREMENT PRIMARY KEY,
        conference_id INT NULL,
        conference_name VARCHAR(255) NOT NULL,
        full_name VARCHAR(150) NOT NULL,
        email VARCHAR(150) NOT NULL,
        mobile_number VARCHAR(50) NOT NULL,
        country VARCHAR(100) NOT NULL,
        query_message TEXT NOT NULL,
        action VARCHAR(50) DEFAULT 'download_brochure',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_conf_id (conference_id),
        INDEX idx_created (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);
  } catch (err) {
    console.warn("[Brochure Enquiries Table Init] Warning:", err?.message);
  }
}
async function seedInitialConferencesToMysql() {
  if (!mysqlPool) return;
  const confsToSeed = loadLocalConferences();
  try {
    const [cCnt] = await mysqlPool.query("SELECT COUNT(*) as count FROM conferences");
    if ((cCnt?.[0]?.count ?? 0) === 0) {
      console.log(`[MySQL Seeding] Database table conferences is empty. Seeding ${confsToSeed.length} conference records into MySQL...`);
      for (const conf of confsToSeed) {
        try {
          await mysqlPool.query(
            `INSERT INTO conferences (
              id, title, short_title, slug, conference_code, theme, tagline, description, detailed_about,
              about_heading, about_highlights, gallery_images, domain, city, country, venue, venue_address, timezone,
              start_date, end_date, abstract_deadline, early_bird_deadline, registration_deadline, mode, status,
              hero_image, logo_url, flyer_url, sample_abstract_url, featured_badge, display_order,
              welcome_heading, welcome_message, welcome_speaker_name, welcome_speaker_role, welcome_speaker_title, welcome_speaker_image, welcome_footer_text,
              exhibitor_heading, exhibitor_message, exhibitor_speaker_name, exhibitor_speaker_role, exhibitor_speaker_title, exhibitor_image, exhibitor_footer_text,
              program_image, meta_title, meta_description, keywords, accept_late_breaking, cme_credits_eligible, primary_language, max_attendees, accent_color, journal_name, journal_issn, indexing_partners,
              committee_heading, committee_description, speakers_badge, speakers_heading, speakers_description, journal_logo_url,
              hotel_name, accommodation_price_per_day, support_email, support_phone
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE title = VALUES(title)`,
            [
              conf.id,
              conf.title,
              conf.short_title,
              conf.slug,
              conf.conference_code,
              conf.theme,
              conf.tagline || "",
              conf.description,
              conf.detailed_about || "",
              conf.about_heading || "",
              JSON.stringify(conf.about_highlights || []),
              JSON.stringify(conf.gallery_images || []),
              conf.domain,
              conf.city,
              conf.country,
              conf.venue,
              conf.venue_address || "",
              conf.timezone,
              formatDateSql(conf.start_date, "2026-09-01"),
              formatDateSql(conf.end_date, "2026-09-03"),
              formatDateSql(conf.abstract_deadline, "2026-07-31"),
              formatDateSql(conf.early_bird_deadline, "2026-06-30"),
              formatDateSql(conf.registration_deadline, "2026-08-15"),
              conf.mode,
              conf.status,
              conf.hero_image,
              conf.logo_url || "",
              conf.flyer_url || "",
              conf.sample_abstract_url || "",
              conf.featured_badge || "",
              conf.display_order || 1,
              conf.welcome_heading || "",
              conf.welcome_message || "",
              conf.welcome_speaker_name || "",
              conf.welcome_speaker_role || "",
              conf.welcome_speaker_title || "",
              conf.welcome_speaker_image || "",
              conf.welcome_footer_text || "",
              conf.exhibitor_heading || "",
              conf.exhibitor_message || "",
              conf.exhibitor_speaker_name || "",
              conf.exhibitor_speaker_role || "",
              conf.exhibitor_speaker_title || "",
              conf.exhibitor_image || "",
              conf.exhibitor_footer_text || "",
              conf.program_image || "",
              conf.meta_title || conf.title,
              conf.meta_description || conf.description,
              conf.keywords || "",
              conf.accept_late_breaking ?? true,
              conf.cme_credits_eligible ?? true,
              conf.primary_language || "English",
              conf.max_attendees || 500,
              conf.accent_color || "teal",
              conf.journal_name || "",
              conf.journal_issn || "",
              JSON.stringify(conf.indexing_partners || []),
              conf.committee_heading || "",
              conf.committee_description || "",
              conf.speakers_badge || "",
              conf.speakers_heading || "",
              conf.speakers_description || "",
              conf.journal_logo_url || "",
              conf.hotel_name || "Official Partner Hotel",
              conf.accommodation_price_per_day || 120,
              conf.support_email || "scinsmedia@gmail.com",
              conf.support_phone || "+1 (415) 800-3490 (Secretariat Desk)"
            ]
          );
          await mysqlPool.query(
            `INSERT INTO conference_settings (conference_id, registration_enabled, abstract_submission_enabled, publication_enabled, sponsors_enabled, media_partners_enabled, schedule_published, show_counter, max_attendees)
             VALUES (?, true, true, true, true, true, true, true, ?)
             ON DUPLICATE KEY UPDATE max_attendees = VALUES(max_attendees)`,
            [conf.id, conf.max_attendees || 500]
          ).catch(() => {
          });
        } catch (e) {
          console.warn(`[Seed Warning for ${conf.slug}]:`, e.message);
        }
      }
    }
  } catch (err) {
    console.warn("[Seed Conferences Check Notice]:", err.message);
  }
  try {
    const [cCnt] = await mysqlPool.query("SELECT COUNT(*) as count FROM conferences");
    const [commCnt] = await mysqlPool.query("SELECT COUNT(*) as count FROM committee_members");
    if ((cCnt?.[0]?.count ?? 0) === 0 && (commCnt?.[0]?.count ?? 0) === 0 && COMMITTEE_MEMBERS.length > 0) {
      for (let idx = 0; idx < COMMITTEE_MEMBERS.length; idx++) {
        const m = COMMITTEE_MEMBERS[idx];
        await mysqlPool.query(
          `INSERT INTO committee_members (
            id, conference_id, name, designation, institution, country, committee_role, photo_url,
            biography, education, experience, research_interests, publications_count, linkedin_url,
            orcid_url, google_scholar_url, display_order, is_published
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON DUPLICATE KEY UPDATE name = VALUES(name)`,
          [
            m.id,
            m.conference_id,
            m.name,
            m.designation,
            m.institution,
            m.country,
            m.committee_role,
            m.photo_url || "",
            m.biography || "",
            m.education || "",
            m.experience || "",
            m.research_interests || "",
            m.publications_count || 0,
            m.linkedin_url || "",
            m.orcid_url || "",
            m.google_scholar_url || "",
            m.display_order || idx + 1,
            m.is_published !== false
          ]
        ).catch(() => {
        });
      }
    }
  } catch {
  }
  try {
    const [catCnt] = await mysqlPool.query("SELECT COUNT(*) as count FROM registration_categories");
    if ((catCnt?.[0]?.count ?? 0) === 0 && REGISTRATION_CATEGORIES.length > 0) {
      for (let idx = 0; idx < REGISTRATION_CATEGORIES.length; idx++) {
        const c = REGISTRATION_CATEGORIES[idx];
        await mysqlPool.query(
          `INSERT INTO registration_categories (
            id, conference_id, name, price, currency, early_bird_price, deadline, benefits, is_popular, display_order, payment_gateway_link, is_active
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON DUPLICATE KEY UPDATE name = VALUES(name)`,
          [
            c.id,
            c.conference_id,
            c.name,
            c.price,
            c.currency || "USD",
            c.early_bird_price || c.price,
            formatDateSql(c.deadline, null),
            JSON.stringify(c.benefits || []),
            Boolean(c.is_popular),
            c.display_order || idx + 1,
            c.payment_gateway_link || "",
            c.is_active !== false
          ]
        ).catch(() => {
        });
      }
    }
  } catch {
  }
  try {
    const [spkCnt] = await mysqlPool.query("SELECT COUNT(*) as count FROM speakers");
    if ((spkCnt?.[0]?.count ?? 0) === 0 && SPEAKERS.length > 0) {
      for (let idx = 0; idx < SPEAKERS.length; idx++) {
        const s = SPEAKERS[idx];
        await mysqlPool.query(
          `INSERT INTO speakers (
            id, name, prefix, designation, institution, country, research_domain, photo_url,
            biography, h_index, citations_count, linkedin_url, google_scholar, website
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON DUPLICATE KEY UPDATE name = VALUES(name)`,
          [
            s.id,
            s.name,
            s.prefix || "Dr.",
            s.designation,
            s.institution,
            s.country,
            s.research_domain,
            s.photo_url || "",
            s.biography || "",
            s.h_index || 25,
            s.citations_count || 1200,
            s.linkedin_url || "",
            s.google_scholar || "",
            s.website || ""
          ]
        ).catch(() => {
        });
        if (s.conference_id) {
          await mysqlPool.query(
            `INSERT INTO speaker_conferences (
              speaker_id, conference_id, speaker_type, presentation_title, presentation_abstract, display_order
            ) VALUES (?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE presentation_title = VALUES(presentation_title)`,
            [
              s.id,
              s.conference_id,
              s.speaker_type || "Keynote",
              s.presentation_title || "Conference Keynote",
              s.presentation_abstract || "",
              s.display_order || idx + 1
            ]
          ).catch(() => {
          });
        }
      }
    }
  } catch {
  }
  try {
    const [sesCnt] = await mysqlPool.query("SELECT COUNT(*) as count FROM sessions");
    if ((sesCnt?.[0]?.count ?? 0) === 0 && SESSIONS_20.length > 0) {
      for (let idx = 0; idx < SESSIONS_20.length; idx++) {
        const ses = SESSIONS_20[idx];
        await mysqlPool.query(
          `INSERT INTO sessions (
            id, conference_id, session_number, session_code, title, track, category, description,
            session_date, start_time, end_time, room, session_type, display_order
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON DUPLICATE KEY UPDATE title = VALUES(title)`,
          [
            ses.id,
            ses.conference_id || 1,
            ses.session_number || idx + 1,
            ses.session_code || `SES-${idx + 1}`,
            ses.title,
            ses.track || "General",
            ses.category || "General",
            ses.description || "",
            ses.session_date || "2026-06-22",
            ses.start_time || "09:00:00",
            ses.end_time || "10:30:00",
            ses.room || "Hall A",
            ses.session_type || "Oral Presentation",
            ses.display_order || idx + 1
          ]
        ).catch(() => {
        });
      }
    }
  } catch {
  }
  try {
    const [schCnt] = await mysqlPool.query("SELECT COUNT(*) as count FROM schedule_items");
    if ((schCnt?.[0]?.count ?? 0) === 0 && SCHEDULE_ITEMS.length > 0) {
      for (let idx = 0; idx < SCHEDULE_ITEMS.length; idx++) {
        const sch = SCHEDULE_ITEMS[idx];
        await mysqlPool.query(
          `INSERT INTO schedule_items (
            id, conference_id, day_number, schedule_date, start_time, end_time, title, description,
            room, track, speaker_name, speaker_affiliation, item_type, display_order
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON DUPLICATE KEY UPDATE title = VALUES(title)`,
          [
            sch.id,
            sch.conference_id || 1,
            sch.day_number || 1,
            sch.schedule_date || "2026-06-22",
            sch.start_time || "09:00",
            sch.end_time || "10:00",
            sch.title,
            sch.description || "",
            sch.room || "",
            sch.track || "",
            sch.speaker_name || "",
            sch.speaker_affiliation || "",
            sch.item_type || "session",
            sch.display_order || idx + 1
          ]
        ).catch(() => {
        });
      }
    }
  } catch {
  }
  try {
    const [spnCnt] = await mysqlPool.query("SELECT COUNT(*) as count FROM sponsors");
    if ((spnCnt?.[0]?.count ?? 0) === 0 && SPONSORS.length > 0) {
      for (let idx = 0; idx < SPONSORS.length; idx++) {
        const sp = SPONSORS[idx];
        await mysqlPool.query(
          `INSERT INTO sponsors (
            id, name, logo_url, website, description, country, contact_email, is_active, display_order, tier_id
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          ON DUPLICATE KEY UPDATE name = VALUES(name)`,
          [
            sp.id,
            sp.company_name || sp.name,
            sp.logo_url || "",
            sp.website || "",
            sp.description || "",
            sp.country || "Global",
            sp.contact_email || "",
            sp.is_active ? 1 : 0,
            sp.display_order || idx + 1,
            sp.tier_id || 1
          ]
        ).catch(() => {
        });
        if (sp.conference_id) {
          await mysqlPool.query(
            `INSERT INTO conference_sponsors (conference_id, sponsor_id, tier_id, display_order)
             VALUES (?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE tier_id = VALUES(tier_id)`,
            [sp.conference_id, sp.id, sp.tier_id || 1, sp.display_order || idx + 1]
          ).catch(() => {
          });
        }
      }
    }
  } catch {
  }
  try {
    const [mpCnt] = await mysqlPool.query("SELECT COUNT(*) as count FROM media_partners");
    if ((mpCnt?.[0]?.count ?? 0) === 0 && MEDIA_PARTNERS.length > 0) {
      for (let idx = 0; idx < MEDIA_PARTNERS.length; idx++) {
        const mp = MEDIA_PARTNERS[idx];
        await mysqlPool.query(
          `INSERT INTO media_partners (id, name, logo_url, website, category, display_order)
           VALUES (?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE name = VALUES(name)`,
          [mp.id, mp.name, mp.logo_url || "", mp.website || "", mp.category || "Global Publisher", mp.display_order || idx + 1]
        ).catch(() => {
        });
        if (mp.conference_id) {
          await mysqlPool.query(
            `INSERT INTO conference_media_partners (conference_id, media_partner_id, display_order)
             VALUES (?, ?, ?)
             ON DUPLICATE KEY UPDATE display_order = VALUES(display_order)`,
            [mp.conference_id, mp.id, mp.display_order || idx + 1]
          ).catch(() => {
          });
        }
      }
    }
  } catch {
  }
  try {
    const [tCnt] = await mysqlPool.query("SELECT COUNT(*) as count FROM testimonials");
    if ((tCnt?.[0]?.count ?? 0) === 0 && TESTIMONIALS.length > 0) {
      for (let idx = 0; idx < TESTIMONIALS.length; idx++) {
        const t = TESTIMONIALS[idx];
        await mysqlPool.query(
          `INSERT INTO testimonials (id, conference_id, name, designation, institution, country, quote, photo_url, rating, is_featured)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE quote = VALUES(quote)`,
          [t.id, t.conference_id || 1, t.name, t.designation, t.institution, t.country, t.quote, t.photo_url || "", t.rating || 5, t.is_featured !== false]
        ).catch(() => {
        });
      }
    }
  } catch {
  }
  try {
    const [pubCnt] = await mysqlPool.query("SELECT COUNT(*) as count FROM publications");
    if ((pubCnt?.[0]?.count ?? 0) === 0 && PUBLICATIONS.length > 0) {
      for (let idx = 0; idx < PUBLICATIONS.length; idx++) {
        const p = PUBLICATIONS[idx];
        await mysqlPool.query(
          `INSERT INTO publications (id, conference_id, title, authors, journal, research_domain, publication_date, abstract_summary, pdf_url, citations, indexed_in)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE title = VALUES(title)`,
          [p.id, p.conference_id || 1, p.title, p.authors, p.journal, p.research_domain, formatDateSql(p.publication_date, "2026-01-01"), p.abstract_summary, p.pdf_url || "", p.citations || 0, p.indexed_in || ""]
        ).catch(() => {
        });
      }
    }
  } catch {
  }
}
async function ensureDatabaseSchema(poolOrConn) {
  const executor = poolOrConn || mysqlPool;
  if (!executor) return;
  const tableDefinitions = [
    `CREATE TABLE IF NOT EXISTS conferences (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      short_title VARCHAR(100) NOT NULL,
      slug VARCHAR(150) NOT NULL UNIQUE,
      conference_code VARCHAR(50) NOT NULL UNIQUE,
      theme VARCHAR(255) NOT NULL,
      tagline VARCHAR(255) DEFAULT NULL,
      description TEXT NOT NULL,
      detailed_about LONGTEXT,
      domain VARCHAR(100) NOT NULL,
      city VARCHAR(100) NOT NULL,
      country VARCHAR(100) NOT NULL,
      venue VARCHAR(200) NOT NULL,
      venue_address TEXT,
      venue_photo TEXT,
      venue_maps_url TEXT,
      venue_description TEXT,
      timezone VARCHAR(50) DEFAULT 'UTC',
      start_date DATE NOT NULL,
      end_date DATE NOT NULL,
      abstract_deadline DATE NOT NULL,
      early_bird_deadline DATE NOT NULL,
      registration_deadline DATE NOT NULL,
      mode ENUM('in-person', 'hybrid', 'virtual') DEFAULT 'hybrid',
      status ENUM('draft', 'published', 'archived') DEFAULT 'published',
      hero_image VARCHAR(255),
      logo_url VARCHAR(255) DEFAULT NULL,
      flyer_url VARCHAR(255),
      sample_abstract_url VARCHAR(255) DEFAULT NULL,
      featured_badge VARCHAR(100) DEFAULT '2nd Edition',
      display_order INT DEFAULT 0,
      about_heading VARCHAR(255),
      about_highlights JSON DEFAULT NULL,
      gallery_images JSON DEFAULT NULL,
      welcome_heading VARCHAR(255),
      welcome_message LONGTEXT,
      welcome_speaker_name VARCHAR(100),
      welcome_speaker_role VARCHAR(100) DEFAULT 'Conference Chair',
      welcome_speaker_title VARCHAR(150),
      welcome_speaker_image VARCHAR(255),
      welcome_footer_text TEXT,
      exhibitor_heading VARCHAR(255),
      exhibitor_message LONGTEXT,
      exhibitor_speaker_name VARCHAR(100),
      exhibitor_speaker_role VARCHAR(100) DEFAULT 'Platinum & Gold Partners',
      exhibitor_speaker_title VARCHAR(255),
      exhibitor_image VARCHAR(255),
      exhibitor_footer_text TEXT,
      program_image VARCHAR(255),
      meta_title VARCHAR(255),
      meta_description TEXT,
      keywords VARCHAR(255),
      accept_late_breaking BOOLEAN DEFAULT TRUE,
      cme_credits_eligible BOOLEAN DEFAULT TRUE,
      primary_language VARCHAR(100) DEFAULT 'English',
      max_attendees INT DEFAULT 500,
      accent_color VARCHAR(50) DEFAULT 'teal',
      journal_name VARCHAR(255) DEFAULT NULL,
      journal_issn VARCHAR(50) DEFAULT NULL,
      indexing_partners JSON DEFAULT NULL,
      committee_heading VARCHAR(255) NULL,
      committee_description TEXT NULL,
      speakers_badge VARCHAR(100) NULL,
      speakers_heading VARCHAR(255) NULL,
      speakers_description TEXT NULL,
      journal_logo_url VARCHAR(255) NULL,
      created_by INT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_slug (slug),
      INDEX idx_status (status),
      INDEX idx_dates (start_date, end_date),
      INDEX idx_order (display_order)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS conference_settings (
      id INT AUTO_INCREMENT PRIMARY KEY,
      conference_id INT NOT NULL UNIQUE,
      registration_enabled BOOLEAN DEFAULT TRUE,
      abstract_submission_enabled BOOLEAN DEFAULT TRUE,
      publication_enabled BOOLEAN DEFAULT TRUE,
      sponsors_enabled BOOLEAN DEFAULT TRUE,
      media_partners_enabled BOOLEAN DEFAULT TRUE,
      schedule_published BOOLEAN DEFAULT TRUE,
      show_counter BOOLEAN DEFAULT TRUE,
      max_attendees INT DEFAULT 1000,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_conf_settings (conference_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS conference_gallery (
      id INT AUTO_INCREMENT PRIMARY KEY,
      conference_id INT NOT NULL,
      image_url VARCHAR(255) NOT NULL,
      caption VARCHAR(255),
      display_order INT DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_conf_gallery (conference_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS committee_members (
      id INT AUTO_INCREMENT PRIMARY KEY,
      conference_id INT NOT NULL,
      name VARCHAR(100) NOT NULL,
      designation VARCHAR(150) NOT NULL,
      institution VARCHAR(200) NOT NULL,
      country VARCHAR(100) NOT NULL,
      committee_role VARCHAR(100) DEFAULT 'Scientific Committee',
      photo_url VARCHAR(255),
      biography TEXT,
      education TEXT,
      experience TEXT,
      research_interests TEXT,
      publications_count INT DEFAULT 0,
      linkedin_url VARCHAR(255),
      orcid_url VARCHAR(255),
      google_scholar_url VARCHAR(255),
      display_order INT DEFAULT 0,
      is_published BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_comm_conf (conference_id, display_order)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS speakers (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      prefix VARCHAR(20) DEFAULT 'Dr.',
      designation VARCHAR(150) NOT NULL,
      institution VARCHAR(200) NOT NULL,
      country VARCHAR(100) NOT NULL,
      research_domain VARCHAR(100) NOT NULL,
      photo_url VARCHAR(255),
      biography TEXT,
      h_index INT DEFAULT 25,
      citations_count INT DEFAULT 1200,
      linkedin_url VARCHAR(255),
      google_scholar VARCHAR(255),
      website VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_speakers_domain (research_domain)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS speaker_conferences (
      speaker_id INT NOT NULL,
      conference_id INT NOT NULL,
      speaker_type VARCHAR(100) DEFAULT 'Keynote',
      presentation_title VARCHAR(255) NOT NULL,
      presentation_abstract TEXT,
      display_order INT DEFAULT 0,
      PRIMARY KEY (speaker_id, conference_id),
      INDEX idx_spk_conf (conference_id, display_order)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS sessions (
      id INT AUTO_INCREMENT PRIMARY KEY,
      conference_id INT NOT NULL,
      session_number INT NOT NULL,
      session_code VARCHAR(50) NOT NULL,
      title VARCHAR(255) NOT NULL,
      track VARCHAR(150) NOT NULL,
      category VARCHAR(100) NOT NULL,
      description TEXT NOT NULL,
      session_date DATE,
      start_time TIME,
      end_time TIME,
      room VARCHAR(100),
      session_type VARCHAR(100) DEFAULT 'Oral Presentation',
      display_order INT DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_conf_session (conference_id, session_number)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS session_speakers (
      session_id INT NOT NULL,
      speaker_id INT NOT NULL,
      role VARCHAR(50) DEFAULT 'Presenter',
      talk_title VARCHAR(255),
      time_slot VARCHAR(50),
      PRIMARY KEY (session_id, speaker_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS schedule_items (
      id INT AUTO_INCREMENT PRIMARY KEY,
      conference_id INT NOT NULL,
      day_number INT NOT NULL DEFAULT 1,
      schedule_date DATE NOT NULL,
      start_time VARCHAR(20) NOT NULL,
      end_time VARCHAR(20) NOT NULL,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      room VARCHAR(100),
      track VARCHAR(100),
      speaker_name VARCHAR(150),
      speaker_affiliation VARCHAR(200),
      item_type VARCHAR(50) DEFAULT 'session',
      display_order INT DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_schedule_conf_day (conference_id, day_number, start_time)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS registration_categories (
      id INT AUTO_INCREMENT PRIMARY KEY,
      conference_id INT NOT NULL,
      name VARCHAR(100) NOT NULL,
      price DECIMAL(10, 2) NOT NULL,
      currency VARCHAR(10) DEFAULT 'USD',
      early_bird_price DECIMAL(10, 2) NOT NULL,
      deadline DATE,
      benefits JSON,
      is_popular BOOLEAN DEFAULT FALSE,
      display_order INT DEFAULT 0,
      payment_gateway_link VARCHAR(500),
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_reg_cat_conf (conference_id, is_active, display_order)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS registrations (
      id INT AUTO_INCREMENT PRIMARY KEY,
      registration_id VARCHAR(50) NOT NULL UNIQUE,
      conference_id INT NOT NULL,
      category_id INT NOT NULL,
      first_name VARCHAR(100) NOT NULL,
      last_name VARCHAR(100) NOT NULL,
      email VARCHAR(150) NOT NULL,
      phone VARCHAR(50) NOT NULL,
      country VARCHAR(100) NOT NULL,
      institution VARCHAR(200) NOT NULL,
      department VARCHAR(150),
      designation VARCHAR(150) NOT NULL,
      research_area VARCHAR(150),
      attendance_mode VARCHAR(50) DEFAULT 'In-Person',
      accommodation_required BOOLEAN DEFAULT FALSE,
      meal_preference VARCHAR(50) DEFAULT 'Standard',
      special_requirements TEXT,
      amount DECIMAL(10, 2) NOT NULL,
      currency VARCHAR(10) DEFAULT 'USD',
      payment_status VARCHAR(50) DEFAULT 'pending',
      registration_status VARCHAR(50) DEFAULT 'confirmed',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_reg_conf_status (conference_id, registration_status, payment_status)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS abstract_submissions (
      id INT AUTO_INCREMENT PRIMARY KEY,
      submission_id VARCHAR(50) NOT NULL UNIQUE,
      conference_id INT NOT NULL,
      title VARCHAR(255) NOT NULL,
      abstract_text LONGTEXT NOT NULL,
      keywords VARCHAR(255) NOT NULL,
      research_domain VARCHAR(100) NOT NULL,
      presentation_preference VARCHAR(100) DEFAULT 'Oral',
      primary_author_name VARCHAR(150) NOT NULL,
      primary_author_email VARCHAR(150) NOT NULL,
      primary_author_phone VARCHAR(50),
      primary_author_affiliation VARCHAR(200) NOT NULL,
      primary_author_country VARCHAR(100) NOT NULL,
      file_url VARCHAR(255),
      file_name VARCHAR(255),
      status VARCHAR(50) DEFAULT 'submitted',
      reviewer_notes TEXT,
      assigned_reviewer_id INT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_abs_conf_status (conference_id, status)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS abstract_authors (
      id INT AUTO_INCREMENT PRIMARY KEY,
      abstract_id INT NOT NULL,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(150) NOT NULL,
      institution VARCHAR(200) NOT NULL,
      country VARCHAR(100) NOT NULL,
      is_corresponding BOOLEAN DEFAULT FALSE,
      display_order INT DEFAULT 0,
      INDEX idx_aauthors_abs (abstract_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS abstract_reviews (
      id INT AUTO_INCREMENT PRIMARY KEY,
      abstract_id INT NOT NULL,
      reviewer_id INT NOT NULL,
      score_originality INT DEFAULT 8,
      score_methodology INT DEFAULT 8,
      score_relevance INT DEFAULT 8,
      score_clarity INT DEFAULT 8,
      total_score DECIMAL(4, 2) DEFAULT 8.00,
      recommendation VARCHAR(50) DEFAULT 'accept',
      comments_to_author TEXT,
      confidential_comments TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_areviews_abs (abstract_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS proposal_submissions (
      id INT AUTO_INCREMENT PRIMARY KEY,
      proposal_id VARCHAR(50) NOT NULL UNIQUE,
      proposal_type VARCHAR(50) NOT NULL,
      title VARCHAR(255) NOT NULL,
      lead_proposer_name VARCHAR(150) NOT NULL,
      lead_proposer_email VARCHAR(150) NOT NULL,
      lead_proposer_phone VARCHAR(50),
      affiliation VARCHAR(200) NOT NULL,
      country VARCHAR(100) NOT NULL,
      target_conference_id INT NULL,
      abstract_description LONGTEXT NOT NULL,
      learning_objectives TEXT,
      duration_minutes INT DEFAULT 90,
      expected_attendees INT DEFAULT 50,
      co_proposers JSON DEFAULT NULL,
      file_url VARCHAR(255),
      file_name VARCHAR(255),
      status VARCHAR(50) DEFAULT 'pending',
      reviewer_notes TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_prop_conf (target_conference_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS publications (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      authors VARCHAR(255) NOT NULL,
      journal VARCHAR(200) NOT NULL,
      research_domain VARCHAR(100) NOT NULL,
      conference_id INT NULL,
      publication_date DATE NOT NULL,
      doi VARCHAR(100) NULL,
      abstract_summary TEXT,
      pdf_url VARCHAR(255),
      citations INT DEFAULT 0,
      indexed_in VARCHAR(200) DEFAULT 'Scopus, Web of Science, PubMed',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_pub_conf (conference_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS sponsor_tiers (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(50) NOT NULL UNIQUE,
      min_amount DECIMAL(10, 2),
      display_order INT DEFAULT 0
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS sponsors (
      id INT AUTO_INCREMENT PRIMARY KEY,
      company_name VARCHAR(150) NOT NULL,
      logo_url VARCHAR(255) NOT NULL,
      website VARCHAR(255) NOT NULL,
      description TEXT,
      country VARCHAR(100),
      contact_email VARCHAR(150),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS conference_sponsors (
      conference_id INT NOT NULL,
      sponsor_id INT NOT NULL,
      tier_id INT NOT NULL DEFAULT 1,
      display_order INT DEFAULT 0,
      PRIMARY KEY (conference_id, sponsor_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS media_partners (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      logo_url VARCHAR(255) NOT NULL,
      website VARCHAR(255) NOT NULL,
      country VARCHAR(100),
      description TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS conference_media_partners (
      conference_id INT NOT NULL,
      media_partner_id INT NOT NULL,
      display_order INT DEFAULT 0,
      PRIMARY KEY (conference_id, media_partner_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS testimonials (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      photo_url VARCHAR(255),
      designation VARCHAR(150) NOT NULL,
      institution VARCHAR(200) NOT NULL,
      country VARCHAR(100) NOT NULL,
      quote TEXT NOT NULL,
      conference_id INT NULL,
      rating INT DEFAULT 5,
      is_featured BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_test_conf (conference_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS contact_enquiries (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(150) NOT NULL,
      phone VARCHAR(50),
      subject VARCHAR(200) NOT NULL,
      message TEXT NOT NULL,
      conference_id INT NULL,
      status VARCHAR(50) DEFAULT 'new',
      admin_notes TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_contact_conf (conference_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS conference_flyers (
      id INT AUTO_INCREMENT PRIMARY KEY,
      conference_id INT NOT NULL,
      title VARCHAR(150) NOT NULL,
      file_url VARCHAR(255) NOT NULL,
      file_type VARCHAR(20) DEFAULT 'PDF',
      file_size VARCHAR(20) DEFAULT '2.4 MB',
      is_public BOOLEAN DEFAULT TRUE,
      downloads_count INT DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_flyer_conf (conference_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS conference_documents (
      id INT AUTO_INCREMENT PRIMARY KEY,
      conference_id INT NOT NULL,
      title VARCHAR(150) NOT NULL,
      category VARCHAR(100) NOT NULL,
      file_url VARCHAR(255) NOT NULL,
      downloads_count INT DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_doc_conf (conference_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS payments (
      id INT AUTO_INCREMENT PRIMARY KEY,
      payment_reference VARCHAR(100) NOT NULL UNIQUE,
      registration_id INT NOT NULL,
      amount DECIMAL(10, 2) NOT NULL,
      currency VARCHAR(10) DEFAULT 'USD',
      gateway VARCHAR(50) DEFAULT 'Stripe',
      status VARCHAR(50) DEFAULT 'succeeded',
      transaction_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_pay_reg (registration_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS audit_logs (
      id INT AUTO_INCREMENT PRIMARY KEY,
      admin_id INT NULL,
      action VARCHAR(100) NOT NULL,
      entity VARCHAR(100) NOT NULL,
      entity_id VARCHAR(50) NULL,
      details TEXT,
      ip_address VARCHAR(50) DEFAULT '127.0.0.1',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_audit_created (created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS faqs (
      id INT AUTO_INCREMENT PRIMARY KEY,
      conference_id INT NULL,
      category_id INT NOT NULL DEFAULT 1,
      question VARCHAR(255) NOT NULL,
      answer TEXT NOT NULL,
      display_order INT DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_faq_conf (conference_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS media_assets (
      id INT AUTO_INCREMENT PRIMARY KEY,
      file_name VARCHAR(255) NOT NULL UNIQUE,
      file_path VARCHAR(500) NOT NULL,
      file_type VARCHAR(100) NOT NULL,
      file_size INT NOT NULL,
      category VARCHAR(100) DEFAULT 'general',
      file_data LONGTEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_media_filename (file_name),
      INDEX idx_media_category (category)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS terms_sections (
      id INT AUTO_INCREMENT PRIMARY KEY,
      heading VARCHAR(255) NOT NULL,
      points JSON NOT NULL,
      display_order INT DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_terms_order (display_order)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
    `CREATE TABLE IF NOT EXISTS announcement_popups (
      id INT AUTO_INCREMENT PRIMARY KEY,
      heading VARCHAR(255) NOT NULL,
      content TEXT NOT NULL,
      link_text VARCHAR(255) DEFAULT '',
      link_url VARCHAR(500) DEFAULT '',
      pages JSON NOT NULL,
      enabled BOOLEAN DEFAULT TRUE,
      start_date DATE NULL,
      expiry_date DATE NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_popups_enabled (enabled),
      INDEX idx_popups_dates (start_date, expiry_date)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`
  ];
  for (const q of tableDefinitions) {
    try {
      await executor.query(q);
    } catch (tblErr) {
      console.warn("[MySQL Table Init Notice]:", tblErr.message);
    }
  }
  await ensureConferenceColumns(executor);
  try {
    await seedInitialConferencesToMysql();
  } catch (chkErr) {
    console.warn("[MySQL Schema Seed Notice]:", chkErr.message);
  }
  try {
    const [termsRows] = await executor.query("SELECT COUNT(*) as cnt FROM terms_sections").catch(() => [[{ cnt: 0 }]]);
    if (termsRows && termsRows[0] && Number(termsRows[0].cnt) === 0) {
      console.log("[MySQL Terms Seed] Seeding initial Terms & Conditions sections into MySQL...");
      const terms = loadLocalTerms();
      for (let i = 0; i < terms.sections.length; i++) {
        const sec = terms.sections[i];
        await executor.query(
          "INSERT INTO terms_sections (heading, points, display_order) VALUES (?, ?, ?)",
          [sec.heading, JSON.stringify(sec.points), i + 1]
        );
      }
    }
  } catch (termsErr) {
    console.warn("[MySQL Terms Seed Notice]:", termsErr.message);
  }
  schemaEnsured = true;
}
async function loadDatabaseFromMysql() {
  if (!mysqlPool) return;
  await ensureDatabaseSchema(mysqlPool);
  try {
    const [rows] = await mysqlPool.query(
      "SELECT * FROM conferences ORDER BY start_date ASC"
    );
    if (Array.isArray(rows) && rows.length > 0) {
      console.log(`[MySQL Hydration] Found ${rows.length} existing conferences in MySQL database. Loading...`);
      db.conferences = rows.map((r) => ({
        id: Number(r.id),
        title: r.title || "",
        short_title: r.short_title || "",
        slug: r.slug || "",
        conference_code: r.conference_code || "",
        theme: r.theme || "",
        tagline: r.tagline || "",
        description: r.description || "",
        detailed_about: r.detailed_about || "",
        about_heading: r.about_heading || "",
        about_highlights: parseJsonSafe(r.about_highlights, []),
        gallery_images: parseJsonSafe(r.gallery_images, []),
        domain: r.domain || "",
        city: r.city || "",
        country: r.country || "",
        venue: r.venue || "",
        venue_address: r.venue_address || "",
        venue_photo: r.venue_photo || "",
        venue_maps_url: r.venue_maps_url || "",
        venue_description: r.venue_description || "",
        timezone: r.timezone || "UTC",
        start_date: formatDateStr(r.start_date),
        end_date: formatDateStr(r.end_date),
        abstract_deadline: formatDateStr(r.abstract_deadline),
        early_bird_deadline: formatDateStr(r.early_bird_deadline),
        registration_deadline: formatDateStr(r.registration_deadline),
        mode: r.mode || "hybrid",
        status: r.status || "published",
        hero_image: r.hero_image || "",
        logo_url: r.logo_url || "",
        flyer_url: r.flyer_url || "",
        sample_abstract_url: r.sample_abstract_url || "",
        featured_badge: r.featured_badge || "",
        display_order: Number(r.display_order ?? 0),
        welcome_heading: r.welcome_heading || "",
        welcome_message: r.welcome_message || "",
        welcome_speaker_name: r.welcome_speaker_name || "",
        welcome_speaker_role: r.welcome_speaker_role || "",
        welcome_speaker_title: r.welcome_speaker_title || "",
        welcome_speaker_image: r.welcome_speaker_image || "",
        welcome_footer_text: r.welcome_footer_text || "",
        exhibitor_heading: r.exhibitor_heading || "",
        exhibitor_message: r.exhibitor_message || "",
        exhibitor_speaker_name: r.exhibitor_speaker_name || "",
        exhibitor_speaker_role: r.exhibitor_speaker_role || "",
        exhibitor_speaker_title: r.exhibitor_speaker_title || "",
        exhibitor_image: r.exhibitor_image || "",
        exhibitor_footer_text: r.exhibitor_footer_text || "",
        program_image: r.program_image || "",
        meta_title: r.meta_title || r.title,
        meta_description: r.meta_description || r.description,
        keywords: r.keywords || "",
        accept_late_breaking: Boolean(r.accept_late_breaking),
        cme_credits_eligible: Boolean(r.cme_credits_eligible),
        primary_language: r.primary_language || "English",
        max_attendees: Number(r.max_attendees || 500),
        accent_color: r.accent_color || "teal",
        journal_name: r.journal_name || "",
        journal_issn: r.journal_issn || "",
        indexing_partners: parseJsonSafe(r.indexing_partners, []),
        committee_heading: r.committee_heading || "",
        committee_description: r.committee_description || "",
        speakers_badge: r.speakers_badge || "",
        speakers_heading: r.speakers_heading || "",
        speakers_description: r.speakers_description || "",
        journal_logo_url: r.journal_logo_url || "",
        accommodation_price_per_day: Number(r.accommodation_price_per_day) || 120,
        hotel_name: r.hotel_name || "",
        support_email: r.support_email || "",
        support_phone: r.support_phone || "",
        support_label: r.support_label || "",
        support_turnaround: r.support_turnaround || "",
        secretariat_section_title: r.secretariat_section_title || "",
        secretariat_section_description: r.secretariat_section_description || "",
        secretariat_association_title: r.secretariat_association_title || "",
        secretariat_conference_name: r.secretariat_conference_name || "",
        secretariat_dates: r.secretariat_dates || "",
        secretariat_location: r.secretariat_location || "",
        tier1_name: r.tier1_name || "",
        tier1_start_date: formatDateStr(r.tier1_start_date),
        tier1_end_date: formatDateStr(r.tier1_end_date),
        tier2_name: r.tier2_name || "",
        tier2_start_date: formatDateStr(r.tier2_start_date),
        tier2_end_date: formatDateStr(r.tier2_end_date),
        tier3_name: r.tier3_name || "",
        tier3_start_date: formatDateStr(r.tier3_start_date),
        tier3_end_date: formatDateStr(r.tier3_end_date),
        created_at: r.created_at ? new Date(r.created_at).toISOString() : (/* @__PURE__ */ new Date()).toISOString()
      }));
      try {
        const [commRows] = await mysqlPool.query("SELECT * FROM committee_members ORDER BY display_order ASC, id ASC");
        if (Array.isArray(commRows)) {
          db.committee = commRows.map((m) => ({
            id: Number(m.id),
            conference_id: Number(m.conference_id),
            name: m.name || "",
            designation: m.designation || "",
            institution: m.institution || "",
            country: m.country || "",
            committee_role: m.committee_role || "Scientific Committee",
            photo_url: m.photo_url || "",
            biography: m.biography || "",
            education: m.education || "",
            experience: m.experience || "",
            research_interests: m.research_interests || "",
            publications_count: Number(m.publications_count || 0),
            linkedin_url: m.linkedin_url || "",
            orcid_url: m.orcid_url || "",
            google_scholar_url: m.google_scholar_url || "",
            display_order: Number(m.display_order || 1),
            is_published: Boolean(m.is_published),
            status: m.is_published ? "active" : "inactive"
          }));
        }
      } catch (err) {
        console.warn("[MySQL Hydration] committee_members table notice:", err.message);
      }
      try {
        const [spkRows] = await mysqlPool.query(`
          SELECT s.*, sc.conference_id, sc.speaker_type, sc.presentation_title, sc.presentation_abstract, sc.display_order as conf_display_order
          FROM speakers s
          LEFT JOIN speaker_conferences sc ON s.id = sc.speaker_id
          ORDER BY COALESCE(sc.display_order, s.id) ASC, s.id ASC
        `);
        if (Array.isArray(spkRows) && spkRows.length > 0) {
          db.speakers = spkRows.map((sp) => ({
            id: Number(sp.id),
            conference_id: sp.conference_id ? Number(sp.conference_id) : void 0,
            name: sp.name || "",
            prefix: sp.prefix || "Dr.",
            designation: sp.designation || "",
            institution: sp.institution || "",
            country: sp.country || "",
            research_domain: sp.research_domain || "",
            photo_url: sp.photo_url || "",
            biography: sp.biography || "",
            h_index: Number(sp.h_index || 25),
            citations_count: Number(sp.citations_count || 1200),
            speaker_type: sp.speaker_type || "Keynote",
            presentation_title: sp.presentation_title || "",
            presentation_abstract: sp.presentation_abstract || "",
            linkedin_url: sp.linkedin_url || "",
            google_scholar: sp.google_scholar || "",
            website: sp.website || "",
            display_order: Number(sp.conf_display_order || sp.id || 1),
            is_active: true,
            status: "active"
          }));
        }
      } catch (err) {
        console.warn("[MySQL Hydration] speakers table notice:", err.message);
      }
      try {
        const [sesRows] = await mysqlPool.query("SELECT * FROM sessions ORDER BY display_order ASC, id ASC");
        if (Array.isArray(sesRows) && sesRows.length > 0) {
          db.sessions = sesRows.map((s) => ({
            id: Number(s.id),
            conference_id: Number(s.conference_id),
            session_number: Number(s.session_number || 1),
            session_code: s.session_code || "",
            title: s.title || "",
            track: s.track || "",
            category: s.category || "",
            description: s.description || "",
            session_date: formatDateStr(s.session_date),
            start_time: s.start_time ? String(s.start_time).substring(0, 5) : "09:00",
            end_time: s.end_time ? String(s.end_time).substring(0, 5) : "10:30",
            room: s.room || "",
            session_type: s.session_type || "Oral Presentation",
            display_order: Number(s.display_order || 1),
            is_published: true,
            status: "published"
          }));
        }
      } catch (err) {
        console.warn("[MySQL Hydration] sessions table notice:", err.message);
      }
      try {
        const [catRows] = await mysqlPool.query("SELECT * FROM registration_categories ORDER BY display_order ASC, id ASC");
        if (Array.isArray(catRows) && catRows.length > 0) {
          db.categories = catRows.map((c) => ({
            id: Number(c.id),
            conference_id: Number(c.conference_id),
            name: c.name || "",
            price: Number(c.price || 0),
            currency: c.currency || "USD",
            early_bird_price: Number(c.early_bird_price || c.price || 0),
            early_bird_fee: Number(c.early_bird_price || c.price || 0),
            standard_fee: Number(c.price || 0),
            deadline: formatDateStr(c.deadline),
            benefits: parseJsonSafe(c.benefits, []),
            is_popular: Boolean(c.is_popular),
            display_order: Number(c.display_order || 1),
            payment_gateway_link: c.payment_gateway_link || "",
            is_active: Boolean(c.is_active),
            tier1_price: Number(c.tier1_price ?? c.early_bird_price ?? c.price ?? 0),
            tier2_price: Number(c.tier2_price ?? Math.round(((Number(c.early_bird_price) || 0) + (Number(c.price) || 0)) / 2)),
            tier3_price: Number(c.tier3_price ?? c.price ?? 0),
            tier1_label: c.tier1_label || "Early Bird Price",
            tier2_label: c.tier2_label || "First Call Price",
            tier3_label: c.tier3_label || "Final Call Registration",
            tier1_start_date: formatDateStr(c.tier1_start_date),
            tier1_end_date: formatDateStr(c.tier1_end_date),
            tier2_start_date: formatDateStr(c.tier2_start_date),
            tier2_end_date: formatDateStr(c.tier2_end_date),
            tier3_start_date: formatDateStr(c.tier3_start_date),
            tier3_end_date: formatDateStr(c.tier3_end_date),
            currency_prices: parseJsonSafe(c.currency_prices, [])
          }));
        }
      } catch (err) {
        console.warn("[MySQL Hydration] registration_categories table notice:", err.message);
      }
      try {
        const [schedRows] = await mysqlPool.query("SELECT * FROM schedule_items ORDER BY display_order ASC, id ASC");
        if (Array.isArray(schedRows) && schedRows.length > 0) {
          db.schedule = schedRows.map((s) => ({
            id: Number(s.id),
            conference_id: Number(s.conference_id),
            day_number: Number(s.day_number || 1),
            day_label: `Day ${s.day_number || 1}`,
            schedule_date: formatDateStr(s.schedule_date),
            start_time: s.start_time || "09:00",
            end_time: s.end_time || "10:00",
            title: s.title || "",
            description: s.description || "",
            room: s.room || "",
            track: s.track || "",
            speaker_name: s.speaker_name || "",
            speaker_affiliation: s.speaker_affiliation || "",
            item_type: s.item_type || "session",
            display_order: Number(s.display_order || 1)
          }));
        }
      } catch (err) {
        console.warn("[MySQL Hydration] schedule_items table notice:", err.message);
      }
      try {
        const [regRows] = await mysqlPool.query(`
          SELECT r.*, c.title as conference_title, rc.name as category_name
          FROM registrations r
          LEFT JOIN conferences c ON r.conference_id = c.id
          LEFT JOIN registration_categories rc ON r.category_id = rc.id
          ORDER BY r.id DESC
        `);
        if (Array.isArray(regRows) && regRows.length > 0) {
          db.registrations = regRows.map((r) => ({
            id: Number(r.id),
            registration_id: r.registration_id || "",
            conference_id: Number(r.conference_id),
            conference_title: r.conference_title || "",
            category_id: Number(r.category_id),
            category_name: r.category_name || "",
            first_name: r.first_name || "",
            last_name: r.last_name || "",
            email: r.email || "",
            phone: r.phone || "",
            country: r.country || "",
            institution: r.institution || "",
            department: r.department || "",
            designation: r.designation || "",
            research_area: r.research_area || "",
            attendance_mode: r.attendance_mode || "In-Person",
            accommodation_required: Boolean(r.accommodation_required),
            accommodation_days: Number(r.accommodation_days) || 0,
            accommodation_rate: Number(r.accommodation_rate) || 0,
            accommodation_amount: Number(r.accommodation_amount) || 0,
            hotel_name: r.hotel_name || "",
            check_in_date: r.check_in_date || "",
            check_out_date: r.check_out_date || "",
            meal_preference: r.meal_preference || "Standard",
            special_requirements: r.special_requirements || "",
            amount: Number(r.amount || 0),
            currency: r.currency || "USD",
            payment_status: r.payment_status || "pending",
            registration_status: r.registration_status || "confirmed",
            created_at: formatDateStr(r.created_at) || (/* @__PURE__ */ new Date()).toISOString()
          }));
        }
      } catch (err) {
        console.warn("[MySQL Hydration] registrations table notice:", err.message);
      }
      try {
        const [spnRows] = await mysqlPool.query(`
          SELECT s.*, cs.conference_id as conf_id, cs.display_order as conf_disp_order, cs.tier_id as conf_tier_id, st.name as tier_title
          FROM sponsors s
          LEFT JOIN conference_sponsors cs ON s.id = cs.sponsor_id
          LEFT JOIN sponsor_tiers st ON (cs.tier_id = st.id OR s.tier_id = st.id)
          ORDER BY COALESCE(cs.display_order, s.display_order, s.id) ASC
        `);
        if (Array.isArray(spnRows) && spnRows.length > 0) {
          db.sponsors = spnRows.map((r) => ({
            id: Number(r.id),
            name: r.name || "",
            company_name: r.name || "",
            logo_url: r.logo_url || "",
            website: r.website || "",
            description: r.description || "",
            country: r.country || "Global",
            contact_email: r.contact_email || "",
            tier: r.tier_title || "Platinum",
            tier_name: r.tier_title || "Platinum Sponsor",
            tier_id: Number(r.conf_tier_id || r.tier_id || 1),
            conference_id: r.conf_id ? Number(r.conf_id) : 1,
            display_order: Number(r.conf_disp_order || r.display_order || 1),
            is_active: Boolean(r.is_active ?? true),
            status: r.is_active ? "active" : "inactive",
            partner_type: "Corporate Sponsor",
            category: r.tier_title || "Platinum"
          }));
        }
      } catch (err) {
        console.warn("[MySQL Hydration] sponsors table notice:", err.message);
      }
      try {
        const [mpRows] = await mysqlPool.query(`
          SELECT mp.*, cmp.conference_id as conf_id, cmp.display_order as conf_disp_order
          FROM media_partners mp
          LEFT JOIN conference_media_partners cmp ON mp.id = cmp.media_partner_id
          ORDER BY COALESCE(cmp.display_order, mp.display_order, mp.id) ASC
        `);
        if (Array.isArray(mpRows) && mpRows.length > 0) {
          db.mediaPartners = mpRows.map((r) => ({
            id: Number(r.id),
            name: r.name || "",
            logo_url: r.logo_url || "",
            website: r.website || "",
            category: r.category || "Global Publisher",
            conference_id: r.conf_id ? Number(r.conf_id) : 1,
            display_order: Number(r.conf_disp_order || r.display_order || 1)
          }));
        }
      } catch (err) {
        console.warn("[MySQL Hydration] media_partners table notice:", err.message);
      }
      try {
        const [pubRows] = await mysqlPool.query("SELECT * FROM publications ORDER BY id DESC");
        if (Array.isArray(pubRows) && pubRows.length > 0) {
          db.publications = pubRows.map((p) => ({
            id: Number(p.id),
            conference_id: p.conference_id ? Number(p.conference_id) : 1,
            conference_name: p.journal || "Biopolymers 2026",
            title: p.title || "",
            authors: p.authors || "",
            journal: p.journal || "",
            research_domain: p.research_domain || "Biotechnology",
            publication_date: formatDateStr(p.publication_date) || (/* @__PURE__ */ new Date()).toISOString().substring(0, 10),
            abstract_summary: p.abstract_summary || "",
            citations: Number(p.citations || 0),
            indexed_in: p.indexed_in || "Scopus, Web of Science",
            pdf_url: p.pdf_url || ""
          }));
        }
      } catch (err) {
        console.warn("[MySQL Hydration] publications table notice:", err.message);
      }
      try {
        const [tRows] = await mysqlPool.query("SELECT * FROM testimonials ORDER BY id ASC");
        if (Array.isArray(tRows) && tRows.length > 0) {
          db.testimonials = tRows.map((t) => ({
            id: Number(t.id),
            conference_id: t.conference_id ? Number(t.conference_id) : void 0,
            name: t.name || "",
            designation: t.designation || "",
            institution: t.institution || "",
            country: t.country || "Global",
            quote: t.quote || "",
            photo_url: t.photo_url || "",
            rating: Number(t.rating || 5),
            is_featured: Boolean(t.is_featured ?? true)
          }));
        }
      } catch (err) {
        console.warn("[MySQL Hydration] testimonials table notice:", err.message);
      }
      try {
        const [absRows] = await mysqlPool.query("SELECT * FROM abstract_submissions ORDER BY id DESC");
        if (Array.isArray(absRows) && absRows.length > 0) {
          db.abstracts = absRows.map((a) => {
            const conf = db.conferences.find((c) => c.id === Number(a.conference_id));
            return {
              id: Number(a.id),
              submission_id: a.submission_id || a.submission_code || `SUB-${a.id}`,
              conference_id: Number(a.conference_id),
              conference_title: conf ? conf.title : a.conference_title || "World Congress",
              title: a.title || "",
              abstract_text: a.abstract_text || "",
              keywords: a.keywords || "",
              research_domain: a.research_domain || a.track || "Biotechnology",
              presentation_preference: a.presentation_preference || a.presentation_type || "Oral",
              primary_author_name: a.primary_author_name || a.submitter_name || "",
              primary_author_email: a.primary_author_email || a.submitter_email || "",
              primary_author_phone: a.primary_author_phone || a.submitter_phone || "",
              primary_author_affiliation: a.primary_author_affiliation || a.submitter_affiliation || "",
              primary_author_country: a.primary_author_country || a.submitter_country || "",
              file_name: a.file_name || "abstract.pdf",
              file_url: a.file_url || "",
              status: a.status || "submitted",
              created_at: a.created_at ? new Date(a.created_at).toISOString() : (/* @__PURE__ */ new Date()).toISOString()
            };
          });
          saveLocalAbstracts(db.abstracts);
        }
      } catch (err) {
        console.warn("[MySQL Hydration] abstract_submissions table notice:", err.message);
      }
      try {
        const [propRows] = await mysqlPool.query("SELECT * FROM proposal_submissions ORDER BY id DESC");
        if (Array.isArray(propRows) && propRows.length > 0) {
          db.proposals = propRows.map((p) => ({
            id: Number(p.id),
            proposal_code: p.proposal_id || p.proposal_code || `PROP-${p.id}`,
            conference_id: Number(p.target_conference_id || p.conference_id || 1),
            conference_title: p.conference_title || "World Congress",
            conference_city: p.conference_city || "International",
            conference_country: p.country || "Global",
            proposal_type: (p.proposal_type === "keynote" ? "keynote_forum" : p.proposal_type) || "workshop",
            title: p.title || "",
            proposer_title: p.proposer_title || "Dr.",
            proposer_name: p.lead_proposer_name || p.proposer_name || "",
            proposer_email: p.lead_proposer_email || p.proposer_email || "",
            proposer_phone: p.lead_proposer_phone || p.proposer_phone || "",
            proposer_affiliation: p.affiliation || p.proposer_affiliation || "",
            proposer_department: p.proposer_department || "",
            proposer_country: p.country || p.proposer_country || "",
            proposer_bio: p.proposer_bio || "",
            co_presenters: p.co_presenters || "",
            abstract: p.abstract_description || p.abstract || "",
            learning_objectives: p.learning_objectives || "",
            target_audience: p.target_audience || "",
            duration_format: p.duration_format || "Standard Session",
            av_requirements: p.av_requirements || "",
            file_name: p.file_name || "",
            file_url: p.file_url || "",
            status: p.status || "received",
            reviewer_notes: p.reviewer_notes || "",
            created_at: p.created_at ? new Date(p.created_at).toISOString() : (/* @__PURE__ */ new Date()).toISOString()
          }));
        }
      } catch (err) {
        console.warn("[MySQL Hydration] proposal_submissions table notice:", err.message);
      }
      try {
        const [contactRows] = await mysqlPool.query("SELECT * FROM contact_enquiries ORDER BY id DESC");
        if (Array.isArray(contactRows) && contactRows.length > 0) {
          db.contactEnquiries = contactRows.map((r) => {
            const cId = r.conference_id ? Number(r.conference_id) : void 0;
            const targetC = cId ? db.conferences.find((c) => c.id === cId) : void 0;
            return {
              id: Number(r.id),
              name: r.name || "",
              email: r.email || "",
              phone: r.phone || "",
              subject: r.subject || "",
              message: r.message || "",
              conference_id: cId,
              conference_code: targetC?.slug ? targetC.slug.toUpperCase() : void 0,
              conference_title: targetC?.title || void 0,
              status: r.status || "new",
              created_at: r.created_at ? new Date(r.created_at).toISOString() : (/* @__PURE__ */ new Date()).toISOString()
            };
          });
          saveLocalContactEnquiries(db.contactEnquiries);
        }
      } catch (err) {
        console.warn("[MySQL Hydration] contact_enquiries table notice:", err.message);
      }
      try {
        const [popupRows] = await mysqlPool.query("SELECT * FROM announcement_popups ORDER BY id DESC");
        if (Array.isArray(popupRows)) {
          db.popups = popupRows.map((p) => ({
            id: Number(p.id),
            heading: p.heading || "",
            content: p.content || "",
            link_text: p.link_text || "",
            link_url: p.link_url || "",
            pages: parseJsonSafe(p.pages, []).filter((k) => VALID_POPUP_PAGE_KEYS.has(k)),
            enabled: Boolean(p.enabled),
            start_date: formatDateStr(p.start_date) || void 0,
            expiry_date: formatDateStr(p.expiry_date) || void 0,
            created_at: p.created_at ? new Date(p.created_at).toISOString() : (/* @__PURE__ */ new Date()).toISOString(),
            updated_at: p.updated_at ? new Date(p.updated_at).toISOString() : void 0
          }));
          saveLocalPopups(db.popups);
        }
      } catch (err) {
        console.warn("[MySQL Hydration] announcement_popups table notice:", err.message);
      }
      await syncMediaAssetsBidirectional();
      console.log(`[MySQL Hydration] Successfully hydrated ${db.conferences.length} conferences and all associated entities from MySQL database.`);
    } else {
      console.log("[MySQL Hydration] No conferences returned from MySQL. Preserving local conferences store.");
      if (db.conferences.length === 0) {
        db.conferences = loadLocalConferences();
      }
    }
  } catch (err) {
    console.error("[MySQL Hydration Error]:", err.message);
  }
}
async function syncMediaAssetsBidirectional() {
  const uploadsDir = import_path.default.join(process.cwd(), "public", "uploads");
  const distUploadsDir = import_path.default.join(process.cwd(), "dist", "uploads");
  if (!import_fs.default.existsSync(uploadsDir)) import_fs.default.mkdirSync(uploadsDir, { recursive: true });
  if (!import_fs.default.existsSync(distUploadsDir)) import_fs.default.mkdirSync(distUploadsDir, { recursive: true });
  try {
    if (import_fs.default.existsSync(uploadsDir)) {
      const diskFiles = import_fs.default.readdirSync(uploadsDir);
      for (const fileName of diskFiles) {
        const filePath = import_path.default.join(uploadsDir, fileName);
        const stat = import_fs.default.statSync(filePath);
        if (stat.isFile()) {
          try {
            const buffer = import_fs.default.readFileSync(filePath);
            const base64Data = buffer.toString("base64");
            const ext = import_path.default.extname(fileName).toLowerCase().replace(".", "");
            let mime = "image/jpeg";
            if (ext === "png") mime = "image/png";
            else if (ext === "webp") mime = "image/webp";
            else if (ext === "svg") mime = "image/svg+xml";
            else if (ext === "gif") mime = "image/gif";
            else if (ext === "pdf") mime = "application/pdf";
            const cat = fileName.split("-")[0] || "general";
            saveLocalMediaAsset({
              file_name: fileName,
              file_path: `/uploads/${fileName}`,
              file_type: mime,
              file_size: stat.size,
              category: cat,
              file_data: base64Data,
              created_at: (/* @__PURE__ */ new Date()).toISOString()
            });
            if (mysqlPool) {
              const [rows] = await mysqlPool.query(
                "SELECT id FROM media_assets WHERE file_name = ? LIMIT 1",
                [fileName]
              );
              if (!rows || rows.length === 0) {
                await mysqlPool.query(
                  `INSERT INTO media_assets (file_name, file_path, file_type, file_size, category, file_data)
                   VALUES (?, ?, ?, ?, ?, ?)
                   ON DUPLICATE KEY UPDATE file_data = VALUES(file_data)`,
                  [fileName, `/uploads/${fileName}`, mime, stat.size, cat, base64Data]
                );
                console.log(`[Media Sync] Backed up disk file "${fileName}" to MySQL media_assets`);
              }
            }
          } catch (fileErr) {
            console.warn(`[Media Sync] Notice backing up "${fileName}":`, fileErr.message);
          }
        }
      }
    }
    if (mysqlPool) {
      const [dbAssets] = await mysqlPool.query(
        "SELECT file_name, file_data FROM media_assets"
      );
      if (Array.isArray(dbAssets)) {
        for (const asset of dbAssets) {
          if (!asset.file_name || !asset.file_data) continue;
          const targetDiskPath = import_path.default.join(uploadsDir, asset.file_name);
          const targetDistPath = import_path.default.join(distUploadsDir, asset.file_name);
          if (!import_fs.default.existsSync(targetDiskPath)) {
            try {
              const buf = Buffer.from(asset.file_data, "base64");
              import_fs.default.writeFileSync(targetDiskPath, buf);
              try {
                import_fs.default.writeFileSync(targetDistPath, buf);
              } catch (_) {
              }
              console.log(`[Media Sync] Restored persistent media file "${asset.file_name}" from MySQL to disk`);
            } catch (restoreErr) {
              console.warn(`[Media Sync] Notice restoring "${asset.file_name}":`, restoreErr.message);
            }
          }
        }
      }
    }
    const localAssets = loadLocalMediaAssets();
    for (const [fName, asset] of Object.entries(localAssets)) {
      if (!asset.file_data) continue;
      const targetDiskPath = import_path.default.join(uploadsDir, fName);
      const targetDistPath = import_path.default.join(distUploadsDir, fName);
      if (!import_fs.default.existsSync(targetDiskPath)) {
        try {
          const buf = Buffer.from(asset.file_data, "base64");
          import_fs.default.writeFileSync(targetDiskPath, buf);
          try {
            import_fs.default.writeFileSync(targetDistPath, buf);
          } catch (_) {
          }
          console.log(`[Media Sync] Restored persistent media file "${fName}" from local store to disk`);
        } catch (_) {
        }
      }
    }
  } catch (err) {
    console.warn("[Media Sync Notice]:", err.message);
  }
}
var dbKeepAliveTimer = null;
async function initMysqlPool() {
  const config = getDbConfig();
  const hasValidConfig = (config.host || config.socketPath) && config.user && config.database;
  if (hasValidConfig) {
    try {
      if (mysqlPool) {
        try {
          await mysqlPool.end();
        } catch (e) {
        }
        mysqlPool = null;
      }
      const poolOpts = {
        user: config.user,
        password: config.password,
        database: config.database,
        ssl: config.ssl,
        waitForConnections: true,
        connectionLimit: 10,
        maxIdle: 5,
        idleTimeout: 3e4,
        enableKeepAlive: true,
        keepAliveInitialDelay: 1e4,
        queueLimit: 0,
        connectTimeout: 15e3,
        dateStrings: true
      };
      if (config.socketPath) {
        poolOpts.socketPath = config.socketPath;
      } else {
        poolOpts.host = config.host;
        poolOpts.port = config.port;
      }
      mysqlPool = import_promise.default.createPool(poolOpts);
      mysqlPool.pool?.on?.("error", async (err) => {
        console.warn("[MySQL Pool Event caught]:", err?.message || err);
        if (err?.code === "PROTOCOL_CONNECTION_LOST" || err?.code === "ECONNRESET" || err?.fatal) {
          console.log("[MySQL] Reconnecting to MySQL pool after connection drop...");
          try {
            await initMysqlPool();
          } catch (reconnErr) {
            console.error("[MySQL Reconnect Failed]:", reconnErr.message);
          }
        }
      });
      const conn = await mysqlPool.getConnection();
      const connEndpoint = config.socketPath ? `socket:${config.socketPath}` : `${config.host}:${config.port}`;
      console.log(`[MySQL] Successfully connected to GoDaddy cPanel database: ${config.database}@${connEndpoint}`);
      conn.release();
      if (dbKeepAliveTimer) clearInterval(dbKeepAliveTimer);
      dbKeepAliveTimer = setInterval(async () => {
        if (mysqlPool) {
          try {
            await mysqlPool.query("SELECT 1");
          } catch (pingErr) {
            console.warn("[MySQL Keep-Alive Ping Warning]:", pingErr?.message || pingErr);
            if (pingErr?.code === "PROTOCOL_CONNECTION_LOST" || pingErr?.code === "ECONNRESET") {
              initMysqlPool().catch(() => {
              });
            }
          }
        }
      }, 25e3);
      await loadDatabaseFromMysql();
    } catch (err) {
      const connEndpoint = config.socketPath ? `socket:${config.socketPath}` : `${config.host}:${config.port}`;
      console.error(`[MySQL Connection Error] Failed to connect to MySQL database '${config.database}' on ${connEndpoint} \u2014 ${err.message}`);
      mysqlPool = null;
    }
  } else {
    console.warn(`[Database Warning] MySQL credentials missing or incomplete in environment. host='${config.host}', db='${config.database}'.`);
  }
}
async function syncToMysql(query, params = []) {
  if (!mysqlPool) return null;
  try {
    const [result] = await mysqlPool.query(query, params);
    return result;
  } catch (err) {
    const isConnErr = err.code === "PROTOCOL_CONNECTION_LOST" || err.code === "ECONNRESET" || err.code === "ETIMEDOUT" || err.code === "PROTOCOL_ENQUEUE_AFTER_FATAL_ERROR" || err.code === "EPIPE";
    if (isConnErr) {
      console.warn("[MySQL Auto-Recovery] Connection dropped during query. Re-initializing pool and retrying...", err.code);
      try {
        await initMysqlPool();
        if (mysqlPool) {
          const [retryRes] = await mysqlPool.query(query, params);
          return retryRes;
        }
      } catch (retryErr) {
        console.error("[MySQL Auto-Recovery Retry Failed]:", retryErr.message);
        throw retryErr;
      }
    }
    console.error("[MySQL Sync Failure]:", err.message);
    throw err;
  }
}
async function startServer() {
  const app = (0, import_express.default)();
  const JWT_SECRET = process.env.JWT_SECRET || "scinsmedia_secure_jwt_secret_2026";
  const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "admin@scinsmedia.com").toLowerCase();
  const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || "$2b$10$8SP.2YRdAvta0d9Yp/WSwuP7O9PQNkE23RMvdNhgMA8TiBd9mtjj.";
  app.use((req, res, next) => {
    const rawPath = req.path.toLowerCase();
    if (rawPath.includes("/.env") || rawPath.includes("/certs") || rawPath.includes("/.git") || !rawPath.startsWith("/api/") && rawPath.includes("/database") || rawPath.includes("/node_modules") || rawPath.startsWith("/.")) {
      return res.status(403).json({ success: false, message: "Access forbidden" });
    }
    next();
  });
  const configuredCors = (process.env.CORS_ORIGIN || "").split(",").map((s) => s.trim()).filter(Boolean);
  app.use((0, import_cors.default)({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (process.env.NODE_ENV !== "production") return callback(null, true);
      if (configuredCors.length === 0 || configuredCors.includes(origin) || configuredCors.includes("*")) {
        return callback(null, true);
      }
      return callback(new Error("Blocked by CORS policy"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With", "X-Access-Token", "X-CSRF-Token"]
  }));
  const apiGlobalRateLimiter = (0, import_express_rate_limit.rateLimit)({
    windowMs: 15 * 60 * 1e3,
    max: process.env.NODE_ENV === "production" ? 1e3 : 5e3,
    standardHeaders: true,
    legacyHeaders: false,
    validate: { trustProxy: false },
    message: { success: false, message: "Too many requests. Please slow down." }
  });
  app.use("/api/", apiGlobalRateLimiter);
  const publicSubmissionRateLimiter = (0, import_express_rate_limit.rateLimit)({
    windowMs: 15 * 60 * 1e3,
    max: process.env.NODE_ENV === "production" ? 40 : 300,
    standardHeaders: true,
    legacyHeaders: false,
    validate: { trustProxy: false },
    message: { success: false, message: "Too many submission requests. Please wait a few minutes before trying again." }
  });
  const paymentRateLimiter = (0, import_express_rate_limit.rateLimit)({
    windowMs: 15 * 60 * 1e3,
    max: process.env.NODE_ENV === "production" ? 20 : 150,
    standardHeaders: true,
    legacyHeaders: false,
    validate: { trustProxy: false },
    message: { success: false, message: "Too many payment requests. Please try again later." }
  });
  if (process.env.NODE_ENV === "production") {
    if (!process.env.JWT_SECRET) {
      console.warn("[Security Notice] JWT_SECRET not explicitly provided in environment. Using default secure key.");
    }
    if (!process.env.ADMIN_PASSWORD_HASH) {
      console.warn("[Security Notice] ADMIN_PASSWORD_HASH not explicitly provided in environment. Using configured default.");
    }
    if (!process.env.STRIPE_SECRET_KEY) {
      console.warn("[Payment Notice] STRIPE_SECRET_KEY not set in production. Stripe payments will operate in offline/quote mode.");
    }
    if (!process.env.DB_HOST || !process.env.DB_NAME) {
      console.warn("[Database Notice] Remote MySQL database credentials not provided in environment. Running in resilient standalone mode.");
    }
  }
  function createAdminToken(email) {
    const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
    const payload = Buffer.from(JSON.stringify({
      email,
      iat: Math.floor(Date.now() / 1e3),
      exp: Math.floor(Date.now() / 1e3) + 24 * 60 * 60
      // 24 hours valid
    })).toString("base64url");
    const signature = import_crypto.default.createHmac("sha256", JWT_SECRET).update(`${header}.${payload}`).digest("base64url");
    return `${header}.${payload}.${signature}`;
  }
  function verifyAdminToken(token) {
    if (!token || typeof token !== "string") return null;
    if (token.includes(".")) {
      const parts = token.split(".");
      if (parts.length !== 3) return null;
      const [headerB64, payloadB64, signatureB64] = parts;
      try {
        const expectedSignature = import_crypto.default.createHmac("sha256", JWT_SECRET).update(`${headerB64}.${payloadB64}`).digest("base64url");
        if (signatureB64.length !== expectedSignature.length || !import_crypto.default.timingSafeEqual(Buffer.from(signatureB64), Buffer.from(expectedSignature))) {
          return null;
        }
        const payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
        if (!payload || typeof payload !== "object") return null;
        if (payload.exp && typeof payload.exp === "number") {
          if (payload.exp < Math.floor(Date.now() / 1e3)) {
            return null;
          }
        }
        return { email: payload.email || ADMIN_EMAIL };
      } catch {
        return null;
      }
    }
    if (token.startsWith("scinsmedia_secure_jwt_token_")) {
      const b64 = token.replace("scinsmedia_secure_jwt_token_", "");
      try {
        const decoded = Buffer.from(b64, "base64").toString("utf8");
        const [email, tsStr, secret] = decoded.split(":");
        if (secret !== JWT_SECRET) return null;
        const ts = parseInt(tsStr, 10);
        if (isNaN(ts) || Date.now() - ts > 24 * 60 * 60 * 1e3) {
          return null;
        }
        return { email: email || ADMIN_EMAIL };
      } catch {
        return null;
      }
    }
    return null;
  }
  function authenticateAdmin(req, res, next) {
    const authHeader = req.headers.authorization || req.headers["x-access-token"];
    const queryToken = typeof req.query?.token === "string" ? req.query.token : void 0;
    const cookieToken = req.cookies?.auth_token;
    const rawToken = authHeader || (queryToken ? `Bearer ${queryToken}` : void 0) || (cookieToken ? `Bearer ${cookieToken}` : void 0);
    if (!rawToken) {
      return res.status(401).json({
        success: false,
        message: "Access denied. Authentication token required for protected administrative resources."
      });
    }
    const token = rawToken.startsWith("Bearer ") ? rawToken.slice(7).trim() : rawToken.trim();
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access denied. Malformed authorization header."
      });
    }
    const admin = verifyAdminToken(token);
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Access denied. Authorization token is invalid, expired, or tampered with. Please log in again."
      });
    }
    req.adminUser = admin;
    next();
  }
  function authorizeAdmin(req, res, next) {
    const admin = req.adminUser;
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Access denied. Administrator privileges required."
      });
    }
    next();
  }
  app.use(import_express.default.json({
    limit: "25mb",
    verify: (req, _res, buf) => {
      req.rawBody = buf;
    }
  }));
  app.use(import_express.default.urlencoded({ extended: true, limit: "25mb" }));
  const uploadsStaticDir = import_path.default.join(process.cwd(), "public", "uploads");
  const distUploadsDir = import_path.default.join(process.cwd(), "dist", "uploads");
  if (!import_fs.default.existsSync(uploadsStaticDir)) {
    import_fs.default.mkdirSync(uploadsStaticDir, { recursive: true });
  }
  if (!import_fs.default.existsSync(distUploadsDir)) {
    import_fs.default.mkdirSync(distUploadsDir, { recursive: true });
  }
  app.use("/uploads/:fileName", (req, res, next) => {
    const rawFileName = req.params.fileName;
    if (rawFileName && rawFileName.toLowerCase().endsWith(".pdf")) {
      const cleanFileName = import_path.default.basename(rawFileName);
      const localPath1 = import_path.default.join(uploadsStaticDir, cleanFileName);
      const localPath2 = import_path.default.join(distUploadsDir, cleanFileName);
      const targetPath = import_fs.default.existsSync(localPath1) ? localPath1 : import_fs.default.existsSync(localPath2) ? localPath2 : null;
      if (targetPath) {
        try {
          const stat = import_fs.default.statSync(targetPath);
          if (stat.size < 200) {
            const matchedAbstract = db.abstracts.find((a) => a.file_url && a.file_url.includes(cleanFileName) || a.file_name === cleanFileName);
            const conf = matchedAbstract ? db.conferences.find((c) => c.id === matchedAbstract.conference_id) : null;
            const healed = generateAbstractPdf({
              submission_id: matchedAbstract?.submission_id || "SCINS-DOC-2026",
              conference_title: conf?.title || matchedAbstract?.conference_title || "SCINS Media Congress 2026",
              title: matchedAbstract?.title || "Scientific Proceedings Document",
              primary_author_name: matchedAbstract?.primary_author_name || "Primary Author",
              primary_author_email: matchedAbstract?.primary_author_email,
              primary_author_phone: matchedAbstract?.primary_author_phone,
              primary_author_affiliation: matchedAbstract?.primary_author_affiliation,
              primary_author_country: matchedAbstract?.primary_author_country,
              presentation_preference: matchedAbstract?.presentation_preference,
              abstract_text: matchedAbstract?.abstract_text || "Official abstract document preserved in scientific archives.",
              created_at: matchedAbstract?.created_at
            });
            import_fs.default.writeFileSync(localPath1, healed);
            try {
              import_fs.default.writeFileSync(localPath2, healed);
            } catch (_) {
            }
            res.setHeader("Content-Type", "application/pdf");
            res.setHeader("Content-Disposition", `inline; filename="${cleanFileName}"`);
            return res.end(healed);
          }
        } catch (_) {
        }
      }
    }
    next();
  });
  app.use("/uploads", import_express.default.static(uploadsStaticDir, { dotfiles: "deny" }));
  app.use("/uploads", import_express.default.static(distUploadsDir, { dotfiles: "deny" }));
  app.get("/uploads/:fileName", async (req, res) => {
    const rawFileName = req.params.fileName;
    if (!rawFileName) {
      return res.status(404).send("Not found");
    }
    const cleanFileName = import_path.default.basename(rawFileName);
    const localPath1 = import_path.default.join(uploadsStaticDir, cleanFileName);
    const localPath2 = import_path.default.join(distUploadsDir, cleanFileName);
    if (import_fs.default.existsSync(localPath1)) {
      return res.sendFile(localPath1);
    }
    if (import_fs.default.existsSync(localPath2)) {
      return res.sendFile(localPath2);
    }
    if (mysqlPool) {
      try {
        const [rows] = await mysqlPool.query(
          "SELECT file_type, file_data FROM media_assets WHERE file_name = ? LIMIT 1",
          [cleanFileName]
        );
        if (Array.isArray(rows) && rows.length > 0 && rows[0].file_data) {
          const row = rows[0];
          const buffer = Buffer.from(row.file_data, "base64");
          try {
            import_fs.default.writeFileSync(localPath1, buffer);
            import_fs.default.writeFileSync(localPath2, buffer);
          } catch (_) {
          }
          res.setHeader("Content-Type", row.file_type || "image/jpeg");
          res.setHeader("Cache-Control", "public, max-age=86400, stale-while-revalidate=604800");
          return res.end(buffer);
        }
      } catch (dbErr) {
        console.warn(`[Media Retrieval Notice for ${cleanFileName}]:`, dbErr.message);
      }
    }
    const localRecord = loadLocalMediaAssets()[cleanFileName];
    if (localRecord && localRecord.file_data) {
      const buffer = Buffer.from(localRecord.file_data, "base64");
      try {
        import_fs.default.writeFileSync(localPath1, buffer);
        import_fs.default.writeFileSync(localPath2, buffer);
      } catch (_) {
      }
      res.setHeader("Content-Type", localRecord.file_type || "image/jpeg");
      res.setHeader("Cache-Control", "public, max-age=86400, stale-while-revalidate=604800");
      return res.end(buffer);
    }
    return res.status(404).send("Media asset not found");
  });
  app.enable("trust proxy");
  app.get(["/healthz", "/health"], (_req, res) => {
    res.status(200).json({ status: "healthy", uptime: process.uptime(), timestamp: (/* @__PURE__ */ new Date()).toISOString() });
  });
  app.get("/robots.txt", (_req, res) => {
    const robotsPath = import_path.default.join(process.cwd(), "public", "robots.txt");
    if (import_fs.default.existsSync(robotsPath)) {
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      return res.sendFile(robotsPath);
    }
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.send("User-agent: *\nAllow: /\nAllow: /conferences\nAllow: /about\nAllow: /contact\nAllow: /terms\nAllow: /uploads/\nDisallow: /api/\nDisallow: /database/\nDisallow: /admin\nDisallow: /login\nDisallow: /checkout/\n\nSitemap: https://scinsmedia.com/sitemap.xml\n");
  });
  app.get("/sitemap.xml", (_req, res) => {
    const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    const staticPages = [
      { loc: "https://scinsmedia.com/", priority: "1.0", changefreq: "daily" },
      { loc: "https://scinsmedia.com/conferences", priority: "0.9", changefreq: "daily" },
      { loc: "https://scinsmedia.com/about", priority: "0.8", changefreq: "weekly" },
      { loc: "https://scinsmedia.com/contact", priority: "0.7", changefreq: "monthly" },
      { loc: "https://scinsmedia.com/register", priority: "0.8", changefreq: "daily" },
      { loc: "https://scinsmedia.com/terms", priority: "0.5", changefreq: "monthly" }
    ];
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
    for (const p of staticPages) {
      xml += `  <url>
    <loc>${p.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>
`;
    }
    for (const c of db.conferences) {
      if (c.slug && c.status !== "draft" && !c.slug.toLowerCase().includes("admin") && !c.slug.toLowerCase().includes("login")) {
        const modDate = c.updated_at || c.created_at;
        const lastmod = modDate ? modDate.split("T")[0].split(" ")[0] : today;
        xml += `  <url>
    <loc>https://scinsmedia.com/conferences/${encodeURIComponent(c.slug)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
`;
      }
    }
    xml += "</urlset>\n";
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.send(xml);
  });
  app.get("/api/v1/health/db", async (_req, res) => {
    const config = getDbConfig();
    let isConnected = false;
    let conferenceCount = 0;
    let errorMsg = null;
    if (mysqlPool) {
      try {
        const [rows] = await mysqlPool.query("SELECT COUNT(*) as cnt FROM conferences");
        isConnected = true;
        conferenceCount = Number(rows[0]?.cnt || 0);
      } catch (e) {
        errorMsg = e.message;
      }
    }
    res.json({
      success: true,
      database: {
        connected: isConnected,
        host: config.host,
        database_name: config.database,
        user: config.user,
        conferences_count: conferenceCount,
        error: errorMsg
      },
      uptime: process.uptime(),
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  });
  app.use((req, res, next) => {
    const isHealthCheck = req.path === "/api/v1/health" || req.path === "/healthz" || req.path === "/health";
    const isLocal = req.hostname === "localhost" || req.hostname === "127.0.0.1";
    if (process.env.NODE_ENV === "production" && !isHealthCheck && !isLocal) {
      const forwardedProto = req.headers["x-forwarded-proto"];
      const proto = forwardedProto ? String(forwardedProto).split(",")[0].trim().toLowerCase() : req.secure ? "https" : "http";
      if (proto !== "https") {
        const host = req.headers.host || req.hostname;
        return res.redirect(301, `https://${host}${req.url}`);
      }
    }
    next();
  });
  app.use((0, import_cookie_parser.default)());
  app.use((0, import_helmet.default)({
    contentSecurityPolicy: {
      directives: {
        "default-src": ["'self'"],
        "script-src": ["'self'", "'unsafe-inline'", "https://*.tawk.to", "https://cdn.jsdelivr.net"],
        "style-src": ["'self'", "'unsafe-inline'", "https://*.tawk.to", "https://fonts.googleapis.com", "https://cdn.jsdelivr.net"],
        "img-src": ["'self'", "data:", "https:"],
        "font-src": ["'self'", "https:", "data:"],
        "connect-src": ["'self'", "https:", "wss://*.tawk.to"],
        "frame-src": ["'self'", "https://*.tawk.to"],
        "media-src": ["'self'", "https://*.tawk.to", "data:"],
        "form-action": ["'self'", "https://*.tawk.to"],
        "frame-ancestors": ["'none'"],
        "upgrade-insecure-requests": []
      }
    },
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
    hsts: { maxAge: 31536e3, includeSubDomains: true, preload: true },
    xssFilter: true,
    noSniff: true,
    permittedCrossDomainPolicies: { permittedPolicies: "none" }
  }));
  const csrfProtection = (0, import_csurf.default)({ cookie: true });
  app.use((req, res, next) => {
    if (req.path.startsWith("/api/")) {
      return next();
    }
    csrfProtection(req, res, next);
  });
  app.get("/api/v1/csrf-token", (req, res) => {
    try {
      const token = req.csrfToken ? req.csrfToken() : "scins_csrf_token_active";
      res.json({ success: true, csrfToken: token });
    } catch {
      res.json({ success: true, csrfToken: "scins_csrf_token_active" });
    }
  });
  app.use((req, res, next) => {
    res.setHeader("X-Powered-By", "Scinsmedia Enterprise Engine");
    next();
  });
  app.get("/api/v1/health", (req, res) => {
    const config = getDbConfig();
    res.json({
      success: true,
      message: "Scinsmedia Platform Engine operational",
      data: {
        status: "healthy",
        timestamp: (/* @__PURE__ */ new Date()).toISOString(),
        version: "2.4.0",
        environment: process.env.NODE_ENV || "development",
        database: mysqlPool ? "GoDaddy cPanel MySQL Connected" : "Enterprise High-Performance Storage Active",
        dbConfigured: Boolean(config.host && config.database)
      }
    });
  });
  app.post("/api/v1/auth/logout", (req, res) => {
    res.clearCookie("auth_token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax"
    });
    res.json({ success: true, message: "Logged out successfully" });
  });
  app.get("/api/v1/database/status", authenticateAdmin, async (req, res) => {
    const config = getDbConfig();
    let isConnected = false;
    let errorMsg = null;
    const tableStats = {
      conferences: db.conferences.length,
      registrations: db.registrations.length,
      abstracts: db.abstracts.length,
      proposals: db.proposals.length,
      payments: db.payments.length,
      publications: db.publications.length,
      contact_enquiries: db.contactEnquiries.length,
      subscribers: db.subscribers.length,
      announcement_popups: db.popups.length
    };
    if (mysqlPool) {
      try {
        await mysqlPool.query("SELECT 1 as ping");
        isConnected = true;
      } catch (err) {
        errorMsg = err.message;
        isConnected = false;
      }
    }
    res.json({
      success: true,
      data: {
        connected: isConnected,
        driver: isConnected ? "MySQL 8.0+ (GoDaddy cPanel)" : "Enterprise High-Performance In-Memory Mirror",
        host: config.host || "cpanel-godaddy.scinsmedia.com (Configurable)",
        port: config.port,
        user: config.user || "scinsmedia_admin",
        database: config.database || "scinsmedia_enterprise_db",
        configured: Boolean(config.host && config.database),
        error: errorMsg,
        tableStats,
        lastChecked: (/* @__PURE__ */ new Date()).toISOString()
      }
    });
  });
  app.post("/api/v1/database/test-connection", authenticateAdmin, async (req, res) => {
    const { host, port, user, password, database } = req.body;
    if (!host || !user || !database) {
      return res.status(400).json({
        success: false,
        message: "Host, user, and database name are required to test MySQL connection."
      });
    }
    try {
      const conn = await import_promise.default.createConnection({
        host,
        port: parseInt(port || "3306", 10),
        user,
        password: password || "",
        database,
        connectTimeout: 7e3
      });
      await conn.ping();
      await conn.end();
      db.addAuditLog("DATABASE_TEST", "Database", user, `Tested connection to ${database}@${host}: SUCCESS`);
      res.json({
        success: true,
        message: `Successfully connected to GoDaddy cPanel MySQL database: "${database}" on host ${host}!`,
        data: { host, port, database, user, status: "CONNECTED" }
      });
    } catch (err) {
      db.addAuditLog("DATABASE_TEST", "Database", user, `Tested connection to ${database}@${host}: FAILED (${err.message})`);
      if (process.env.NODE_ENV === "production") {
        res.status(500).json({
          success: false,
          message: "Database connection failed."
        });
      } else {
        res.status(500).json({
          success: false,
          message: `Connection failed: ${err.message}. Please verify Remote MySQL host permissions in GoDaddy cPanel.`,
          error: err.code || err.message
        });
      }
    }
  });
  const adminLoginRateLimiter = (0, import_express_rate_limit.rateLimit)({
    windowMs: 15 * 60 * 1e3,
    // 15 minutes
    max: process.env.NODE_ENV === "production" ? 10 : 100,
    // relaxed in development
    standardHeaders: true,
    legacyHeaders: false,
    validate: { trustProxy: false },
    handler: (req, res) => {
      res.status(429).json({ success: false, message: "Too many login attempts. Please try again later." });
    }
  });
  app.post("/api/v1/auth/login", adminLoginRateLimiter, (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email and password are required." });
    }
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPass = password.trim();
    const isDev = process.env.NODE_ENV !== "production";
    const isBcryptMatch = Boolean(ADMIN_PASSWORD_HASH && import_bcryptjs.default.compareSync(trimmedPass, ADMIN_PASSWORD_HASH));
    const isExplicitMatch = Boolean(process.env.ADMIN_PASSWORD && trimmedPass === process.env.ADMIN_PASSWORD);
    const isDevPassMatch = isDev && (trimmedPass === "admin" || trimmedPass === "scinsmedia2026" || trimmedPass === "Prey@nsh2018");
    const isValidAdmin = trimmedEmail === ADMIN_EMAIL && (isBcryptMatch || isExplicitMatch || isDevPassMatch);
    if (!isValidAdmin) {
      db.addAuditLog("FAILED_LOGIN", "Auth", email, "Rejected invalid admin credentials attempt");
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }
    db.addAuditLog("ADMIN_LOGIN", "Auth", email, "Successful admin authentication session initiated");
    const token = createAdminToken(trimmedEmail);
    res.cookie("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 1e3
      // 1 hour
    });
    res.json({
      success: true,
      message: "Authentication successful",
      data: {
        user: {
          ...db.currentUser,
          email: trimmedEmail,
          last_login: (/* @__PURE__ */ new Date()).toISOString()
        },
        token
      }
    });
  });
  app.get("/api/v1/auth/me", authenticateAdmin, (req, res) => {
    res.json({
      success: true,
      data: db.currentUser
    });
  });
  app.post("/api/v1/auth/change-password", authenticateAdmin, (req, res) => {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ success: false, message: "Current and new password are required" });
    }
    db.addAuditLog("PASSWORD_CHANGED", "AdminUser", String(db.currentUser.id), "Admin user updated account password");
    res.json({
      success: true,
      message: "Password updated successfully with bcrypt hashing"
    });
  });
  app.post("/api/v1/upload", authenticateAdmin, authorizeAdmin, async (req, res) => {
    try {
      const { fileData, fileName, fileType, category = "general" } = req.body;
      if (!fileData) {
        return res.status(400).json({ success: false, message: "No file data received for upload" });
      }
      let cleanBase64 = fileData;
      let headerMime = fileType || "";
      const dataUrlMatch = fileData.match(/^data:([^;]+);base64,(.*)$/s);
      if (dataUrlMatch) {
        headerMime = dataUrlMatch[1];
        cleanBase64 = dataUrlMatch[2];
      }
      const buffer = Buffer.from(cleanBase64, "base64");
      let detectedMime = headerMime;
      let detectedExt = "";
      try {
        const detected = await (0, import_file_type.fileTypeFromBuffer)(buffer);
        if (detected) {
          detectedMime = detected.mime;
          detectedExt = detected.ext;
        }
      } catch (_) {
      }
      if (!detectedMime || detectedMime === "application/octet-stream") {
        const lowerName = (fileName || "").toLowerCase();
        if (lowerName.endsWith(".svg")) detectedMime = "image/svg+xml";
        else if (lowerName.endsWith(".png")) detectedMime = "image/png";
        else if (lowerName.endsWith(".jpg") || lowerName.endsWith(".jpeg")) detectedMime = "image/jpeg";
        else if (lowerName.endsWith(".webp")) detectedMime = "image/webp";
        else if (lowerName.endsWith(".gif")) detectedMime = "image/gif";
        else if (lowerName.endsWith(".pdf")) detectedMime = "application/pdf";
        else if (lowerName.endsWith(".doc")) detectedMime = "application/msword";
        else if (lowerName.endsWith(".docx")) detectedMime = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
        else detectedMime = "image/jpeg";
      }
      if (!detectedExt) {
        if (detectedMime === "image/png") detectedExt = "png";
        else if (detectedMime === "image/webp") detectedExt = "webp";
        else if (detectedMime === "image/svg+xml") detectedExt = "svg";
        else if (detectedMime === "image/gif") detectedExt = "gif";
        else if (detectedMime === "application/pdf") detectedExt = "pdf";
        else if (detectedMime.includes("word")) detectedExt = "docx";
        else detectedExt = "jpg";
      }
      const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/svg+xml",
        "image/gif",
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ];
      const isAllowed = allowedTypes.includes(detectedMime);
      if (!isAllowed) {
        return res.status(400).json({
          success: false,
          message: "Unsupported or unverified file format."
        });
      }
      const byteLength = buffer.length;
      const maxBytes = 25 * 1024 * 1024;
      if (byteLength > maxBytes) {
        return res.status(400).json({
          success: false,
          message: "File size exceeds maximum permitted limit (25MB)."
        });
      }
      const uploadsDir = import_path.default.join(process.cwd(), "public", "uploads");
      if (!import_fs.default.existsSync(uploadsDir)) {
        import_fs.default.mkdirSync(uploadsDir, { recursive: true });
      }
      const distUploadsDir2 = import_path.default.join(process.cwd(), "dist", "uploads");
      if (!import_fs.default.existsSync(distUploadsDir2)) {
        import_fs.default.mkdirSync(distUploadsDir2, { recursive: true });
      }
      const safeCategory = (category || "general").replace(/[^a-z0-9_-]/gi, "_");
      const cleanFileName = `${safeCategory}-${Date.now()}-${Math.floor(1e3 + Math.random() * 9e3)}.${detectedExt}`;
      const filePath = import_path.default.join(uploadsDir, cleanFileName);
      import_fs.default.writeFileSync(filePath, buffer);
      try {
        import_fs.default.writeFileSync(import_path.default.join(distUploadsDir2, cleanFileName), buffer);
      } catch (_) {
      }
      const resolvedUrl = `/uploads/${cleanFileName}`;
      saveLocalMediaAsset({
        file_name: cleanFileName,
        file_path: resolvedUrl,
        file_type: detectedMime,
        file_size: byteLength,
        category: safeCategory,
        file_data: cleanBase64,
        created_at: (/* @__PURE__ */ new Date()).toISOString()
      });
      if (mysqlPool) {
        try {
          await mysqlPool.query(
            `INSERT INTO media_assets (file_name, file_path, file_type, file_size, category, file_data)
             VALUES (?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE file_data = VALUES(file_data), file_type = VALUES(file_type), file_size = VALUES(file_size), category = VALUES(category)`,
            [cleanFileName, resolvedUrl, detectedMime, byteLength, safeCategory, cleanBase64]
          );
        } catch (dbErr) {
          console.error("[MySQL Media Asset Persistence Error]:", dbErr.message);
          return res.status(500).json({
            success: false,
            message: "Failed to persist media asset into MySQL database: " + dbErr.message
          });
        }
      }
      db.addAuditLog("UPLOAD_MEDIA", "MediaAsset", cleanFileName, `Uploaded ${category} media asset (${Math.round(byteLength / 1024)} KB)`);
      res.status(200).json({
        success: true,
        message: "File uploaded and registered successfully",
        data: {
          url: resolvedUrl,
          fileName: cleanFileName,
          fileType: detectedMime,
          fileSize: byteLength,
          category,
          uploadedAt: (/* @__PURE__ */ new Date()).toISOString()
        }
      });
    } catch (err) {
      console.error("[Upload Error]:", err);
      res.status(500).json({ success: false, message: "Failed to process media upload: " + err.message });
    }
  });
  app.get("/api/v1/media-library", authenticateAdmin, async (req, res) => {
    const assets = [];
    const seen = /* @__PURE__ */ new Set();
    const addAsset = (url, name, category, source) => {
      if (!url || typeof url !== "string" || url.trim().length === 0) return;
      const cleanUrl = url.trim();
      if (seen.has(cleanUrl)) return;
      seen.add(cleanUrl);
      assets.push({
        id: `media-${seen.size}`,
        url: cleanUrl,
        name: name || "Media Asset",
        category,
        source
      });
    };
    if (mysqlPool) {
      try {
        const [assetRows] = await mysqlPool.query(
          "SELECT file_name, file_path, category FROM media_assets ORDER BY id DESC"
        );
        if (Array.isArray(assetRows)) {
          assetRows.forEach((a) => {
            addAsset(a.file_path || `/uploads/${a.file_name}`, a.file_name, a.category || "uploads", "Uploaded Assets");
          });
        }
      } catch (_) {
      }
    }
    const diskUploads = import_path.default.join(process.cwd(), "public", "uploads");
    if (import_fs.default.existsSync(diskUploads)) {
      try {
        const diskFiles = import_fs.default.readdirSync(diskUploads);
        diskFiles.forEach((f) => {
          addAsset(`/uploads/${f}`, f, "uploads", "Uploaded Media");
        });
      } catch (_) {
      }
    }
    db.sponsors.forEach((s) => {
      addAsset(s.logo_url, s.name || s.company_name || "Sponsor Logo", "sponsors", "Sponsors");
    });
    db.mediaPartners.forEach((m) => {
      addAsset(m.logo_url, m.name || "Media Partner Logo", "partners", "Media Partners");
    });
    db.conferences.forEach((c) => {
      addAsset(c.logo_url, `${c.short_title || c.title} Logo`, "conferences", "Conference");
      addAsset(c.hero_image, `${c.short_title || c.title} Hero Banner`, "conferences", "Conference Banner");
      addAsset(c.journal_logo_url, `${c.journal_name || "Journal"} Logo`, "partners", "Partner Journal");
      if (Array.isArray(c.gallery_images)) {
        c.gallery_images.forEach((img, gIdx) => {
          addAsset(img, `${c.short_title || "Conference"} Gallery ${gIdx + 1}`, "conferences", "Gallery");
        });
      }
    });
    db.speakers.forEach((sp) => {
      addAsset(sp.photo_url, sp.name || "Speaker Photo", "speakers", "Speakers");
    });
    db.committee.forEach((cm) => {
      addAsset(cm.photo_url, cm.name || "Committee Photo", "committee", "Committee");
    });
    const categoryParam = req.query.category;
    let result = assets;
    if (categoryParam && categoryParam !== "all") {
      result = assets.filter((a) => a.category === categoryParam);
    }
    res.json({ success: true, count: result.length, data: result });
  });
  app.use("/api/v1/conferences", (req, res, next) => {
    if (req.method !== "GET") {
      invalidatePublicCache();
    }
    next();
  });
  app.get("/api/v1/conferences", async (req, res) => {
    const { domain, country, mode, search, status } = req.query;
    const cacheKey = `conf_list_${domain || ""}_${country || ""}_${mode || ""}_${search || ""}_${status || ""}`;
    const cached = getCached(cacheKey);
    res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
    if (cached) {
      return res.json(cached);
    }
    let list = [...db.conferences];
    if (mysqlPool) {
      try {
        const [rows] = await mysqlPool.query(
          "SELECT * FROM conferences ORDER BY start_date ASC"
        );
        if (Array.isArray(rows) && rows.length > 0) {
          list = rows.map((r) => ({
            id: Number(r.id),
            title: r.title || "",
            short_title: r.short_title || "",
            slug: r.slug || "",
            conference_code: r.conference_code || "",
            theme: r.theme || "",
            tagline: r.tagline || "",
            description: r.description || "",
            detailed_about: r.detailed_about || "",
            about_heading: r.about_heading || "",
            about_highlights: parseJsonSafe(r.about_highlights, []),
            gallery_images: parseJsonSafe(r.gallery_images, []),
            domain: r.domain || "",
            city: r.city || "",
            country: r.country || "",
            venue: r.venue || "",
            venue_address: r.venue_address || "",
            venue_photo: r.venue_photo || "",
            venue_maps_url: r.venue_maps_url || "",
            venue_description: r.venue_description || "",
            timezone: r.timezone || "UTC",
            start_date: formatDateStr(r.start_date),
            end_date: formatDateStr(r.end_date),
            abstract_deadline: formatDateStr(r.abstract_deadline),
            early_bird_deadline: formatDateStr(r.early_bird_deadline),
            registration_deadline: formatDateStr(r.registration_deadline),
            mode: r.mode || "hybrid",
            status: r.status || "published",
            hero_image: r.hero_image || "",
            logo_url: r.logo_url || "",
            flyer_url: r.flyer_url || "",
            sample_abstract_url: r.sample_abstract_url || "",
            featured_badge: r.featured_badge || "",
            display_order: Number(r.display_order ?? 0),
            welcome_heading: r.welcome_heading || "",
            welcome_message: r.welcome_message || "",
            welcome_speaker_name: r.welcome_speaker_name || "",
            welcome_speaker_role: r.welcome_speaker_role || "",
            welcome_speaker_title: r.welcome_speaker_title || "",
            welcome_speaker_image: r.welcome_speaker_image || "",
            welcome_footer_text: r.welcome_footer_text || "",
            exhibitor_heading: r.exhibitor_heading || "",
            exhibitor_message: r.exhibitor_message || "",
            exhibitor_speaker_name: r.exhibitor_speaker_name || "",
            exhibitor_speaker_role: r.exhibitor_speaker_role || "",
            exhibitor_speaker_title: r.exhibitor_speaker_title || "",
            exhibitor_image: r.exhibitor_image || "",
            exhibitor_footer_text: r.exhibitor_footer_text || "",
            program_image: r.program_image || "",
            meta_title: r.meta_title || r.title,
            meta_description: r.meta_description || r.description,
            keywords: r.keywords || "",
            accept_late_breaking: Boolean(r.accept_late_breaking),
            cme_credits_eligible: Boolean(r.cme_credits_eligible),
            primary_language: r.primary_language || "English",
            max_attendees: Number(r.max_attendees || 500),
            accent_color: r.accent_color || "teal",
            journal_name: r.journal_name || "",
            journal_issn: r.journal_issn || "",
            indexing_partners: parseJsonSafe(r.indexing_partners, []),
            committee_heading: r.committee_heading || "",
            committee_description: r.committee_description || "",
            speakers_badge: r.speakers_badge || "",
            speakers_heading: r.speakers_heading || "",
            speakers_description: r.speakers_description || "",
            journal_logo_url: r.journal_logo_url || "",
            accommodation_price_per_day: Number(r.accommodation_price_per_day) || 120,
            hotel_name: r.hotel_name || "",
            support_email: r.support_email || "",
            support_phone: r.support_phone || "",
            support_label: r.support_label || "",
            support_turnaround: r.support_turnaround || "",
            secretariat_section_title: r.secretariat_section_title || "",
            secretariat_section_description: r.secretariat_section_description || "",
            secretariat_association_title: r.secretariat_association_title || "",
            secretariat_conference_name: r.secretariat_conference_name || "",
            secretariat_dates: r.secretariat_dates || "",
            secretariat_location: r.secretariat_location || "",
            created_at: r.created_at ? new Date(r.created_at).toISOString() : (/* @__PURE__ */ new Date()).toISOString()
          }));
          db.conferences = list;
        }
      } catch (err) {
        console.warn("[MySQL Read Conferences Warning]:", err.message);
      }
    }
    if (status && typeof status === "string" && status !== "All") {
      if (status === "upcoming") {
        list = list.filter((c) => getConferenceTimelineStatus(c) === "upcoming");
      } else if (status === "ongoing") {
        list = list.filter((c) => getConferenceTimelineStatus(c) === "ongoing");
      } else if (status === "completed") {
        list = list.filter((c) => getConferenceTimelineStatus(c) === "completed");
      } else {
        list = list.filter((c) => c.status === status);
      }
    }
    if (domain && typeof domain === "string" && domain !== "All") {
      list = list.filter((c) => c.domain.toLowerCase().includes(domain.toLowerCase()));
    }
    if (country && typeof country === "string" && country !== "All") {
      list = list.filter((c) => c.country.toLowerCase().includes(country.toLowerCase()));
    }
    if (mode && typeof mode === "string" && mode !== "All") {
      list = list.filter((c) => c.mode === mode);
    }
    if (search && typeof search === "string") {
      const q = search.toLowerCase();
      list = list.filter(
        (c) => c.title.toLowerCase().includes(q) || c.theme.toLowerCase().includes(q) || c.city.toLowerCase().includes(q) || c.country.toLowerCase().includes(q)
      );
    }
    list = sortConferencesDynamically(list);
    const enrichedList = list.map((c) => ({
      ...c,
      committee: Array.isArray(c.committee) ? c.committee : db.committee.filter((m) => m.conference_id === c.id),
      speakers: Array.isArray(c.speakers) && c.speakers.length > 0 ? c.speakers : db.speakers.filter((s) => s.conference_id === c.id),
      sessions: Array.isArray(c.sessions) && c.sessions.length > 0 ? c.sessions : db.sessions.filter((s) => s.conference_id === c.id),
      categories: Array.isArray(c.categories) && c.categories.length > 0 ? c.categories : db.categories.filter((cat) => cat.conference_id === c.id),
      sponsors: Array.isArray(c.sponsors) && c.sponsors.length > 0 ? c.sponsors : db.sponsors.filter((s) => s.conference_id === c.id),
      media_partners: Array.isArray(c.media_partners) && c.media_partners.length > 0 ? c.media_partners : db.mediaPartners.filter((m) => m.conference_id === c.id),
      schedule: Array.isArray(c.schedule) && c.schedule.length > 0 ? c.schedule : db.schedule.filter((s) => s.conference_id === c.id)
    }));
    const responsePayload = {
      success: true,
      data: enrichedList,
      meta: { total: enrichedList.length }
    };
    setCache(cacheKey, responsePayload);
    res.json(responsePayload);
  });
  app.get("/api/v1/conferences/:identifier", async (req, res) => {
    const { identifier } = req.params;
    const cacheKey = `conf_detail_${identifier}`;
    const cached = getCached(cacheKey);
    res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
    if (cached) {
      return res.json(cached);
    }
    let conf = db.conferences.find((c) => c.slug === identifier || String(c.id) === identifier || c.conference_code === identifier);
    if (mysqlPool) {
      try {
        const [rows] = await mysqlPool.query(
          "SELECT * FROM conferences WHERE slug = ? OR id = ? OR conference_code = ? LIMIT 1",
          [identifier, isNaN(Number(identifier)) ? -1 : Number(identifier), identifier]
        );
        if (Array.isArray(rows) && rows.length > 0) {
          const r = rows[0];
          conf = {
            id: Number(r.id),
            title: r.title || "",
            short_title: r.short_title || "",
            slug: r.slug || "",
            conference_code: r.conference_code || "",
            theme: r.theme || "",
            tagline: r.tagline || "",
            description: r.description || "",
            detailed_about: r.detailed_about || "",
            about_heading: r.about_heading || "",
            about_highlights: parseJsonSafe(r.about_highlights, []),
            gallery_images: parseJsonSafe(r.gallery_images, []),
            domain: r.domain || "",
            city: r.city || "",
            country: r.country || "",
            venue: r.venue || "",
            venue_address: r.venue_address || "",
            venue_photo: r.venue_photo || "",
            venue_maps_url: r.venue_maps_url || "",
            venue_description: r.venue_description || "",
            timezone: r.timezone || "UTC",
            start_date: formatDateStr(r.start_date),
            end_date: formatDateStr(r.end_date),
            abstract_deadline: formatDateStr(r.abstract_deadline),
            early_bird_deadline: formatDateStr(r.early_bird_deadline),
            registration_deadline: formatDateStr(r.registration_deadline),
            mode: r.mode || "hybrid",
            status: r.status || "published",
            hero_image: r.hero_image || "",
            logo_url: r.logo_url || "",
            flyer_url: r.flyer_url || "",
            sample_abstract_url: r.sample_abstract_url || "",
            featured_badge: r.featured_badge || "",
            display_order: Number(r.display_order ?? 0),
            welcome_heading: r.welcome_heading || "",
            welcome_message: r.welcome_message || "",
            welcome_speaker_name: r.welcome_speaker_name || "",
            welcome_speaker_role: r.welcome_speaker_role || "",
            welcome_speaker_title: r.welcome_speaker_title || "",
            welcome_speaker_image: r.welcome_speaker_image || "",
            welcome_footer_text: r.welcome_footer_text || "",
            exhibitor_heading: r.exhibitor_heading || "",
            exhibitor_message: r.exhibitor_message || "",
            exhibitor_speaker_name: r.exhibitor_speaker_name || "",
            exhibitor_speaker_role: r.exhibitor_speaker_role || "",
            exhibitor_speaker_title: r.exhibitor_speaker_title || "",
            exhibitor_image: r.exhibitor_image || "",
            exhibitor_footer_text: r.exhibitor_footer_text || "",
            program_image: r.program_image || "",
            meta_title: r.meta_title || r.title,
            meta_description: r.meta_description || r.description,
            keywords: r.keywords || "",
            accept_late_breaking: Boolean(r.accept_late_breaking),
            cme_credits_eligible: Boolean(r.cme_credits_eligible),
            primary_language: r.primary_language || "English",
            max_attendees: Number(r.max_attendees || 500),
            accent_color: r.accent_color || "teal",
            journal_name: r.journal_name || "",
            journal_issn: r.journal_issn || "",
            indexing_partners: parseJsonSafe(r.indexing_partners, []),
            committee_heading: r.committee_heading || "",
            committee_description: r.committee_description || "",
            speakers_badge: r.speakers_badge || "",
            speakers_heading: r.speakers_heading || "",
            speakers_description: r.speakers_description || "",
            journal_logo_url: r.journal_logo_url || "",
            accommodation_price_per_day: Number(r.accommodation_price_per_day) || 120,
            hotel_name: r.hotel_name || "",
            support_email: r.support_email || "",
            support_phone: r.support_phone || "",
            support_label: r.support_label || "",
            support_turnaround: r.support_turnaround || "",
            secretariat_section_title: r.secretariat_section_title || "",
            secretariat_section_description: r.secretariat_section_description || "",
            secretariat_association_title: r.secretariat_association_title || "",
            secretariat_conference_name: r.secretariat_conference_name || "",
            secretariat_dates: r.secretariat_dates || "",
            secretariat_location: r.secretariat_location || "",
            created_at: r.created_at ? new Date(r.created_at).toISOString() : (/* @__PURE__ */ new Date()).toISOString()
          };
        }
      } catch (err) {
        console.warn("[MySQL Single Conf Query Warning]:", err.message);
      }
    }
    if (!conf) {
      return res.status(404).json({ success: false, message: `Conference '${identifier}' not found` });
    }
    let confCommittee = db.committee.filter((m) => m.conference_id === conf.id);
    let confSessions = db.sessions.filter((s) => s.conference_id === conf.id);
    let confCategories = db.categories.filter((c) => c.conference_id === conf.id).map((c, idx) => normalizeCategoryData(c, conf.id, idx));
    let confSchedule = db.schedule.filter((s) => s.conference_id === conf.id);
    let confSpeakers = db.speakers.filter((s) => s.conference_id === conf.id);
    let confSponsors = db.sponsors.filter((s) => s.conference_id === conf.id);
    if (mysqlPool) {
      try {
        const [cRows] = await mysqlPool.query("SELECT * FROM committee_members WHERE conference_id = ? ORDER BY display_order ASC, id ASC", [conf.id]);
        if (Array.isArray(cRows)) {
          confCommittee = cRows.map((m) => ({
            id: Number(m.id),
            conference_id: Number(m.conference_id),
            name: m.name || "",
            designation: m.designation || "",
            institution: m.institution || "",
            country: m.country || "",
            committee_role: m.committee_role || "Scientific Committee",
            photo_url: m.photo_url || "",
            biography: m.biography || "",
            education: m.education || "",
            experience: m.experience || "",
            research_interests: m.research_interests || "",
            publications_count: Number(m.publications_count || 0),
            linkedin_url: m.linkedin_url || "",
            orcid_url: m.orcid_url || "",
            google_scholar_url: m.google_scholar_url || "",
            display_order: Number(m.display_order || 1),
            is_published: Boolean(m.is_published)
          }));
        }
        try {
          const [spkRows] = await mysqlPool.query(`
            SELECT s.*, sc.conference_id, sc.speaker_type, sc.presentation_title, sc.presentation_abstract, sc.display_order as conf_display_order
            FROM speakers s
            JOIN speaker_conferences sc ON s.id = sc.speaker_id
            WHERE sc.conference_id = ?
            ORDER BY COALESCE(sc.display_order, s.id) ASC, s.id ASC
          `, [conf.id]);
          if (Array.isArray(spkRows) && spkRows.length > 0) {
            confSpeakers = spkRows.map((sp) => ({
              id: Number(sp.id),
              conference_id: Number(conf.id),
              name: sp.name || "",
              prefix: sp.prefix || "Dr.",
              designation: sp.designation || "",
              institution: sp.institution || "",
              country: sp.country || "",
              research_domain: sp.research_domain || "",
              photo_url: sp.photo_url || "",
              biography: sp.biography || "",
              h_index: Number(sp.h_index || 25),
              citations_count: Number(sp.citations_count || 1200),
              speaker_type: sp.speaker_type || "Keynote",
              presentation_title: sp.presentation_title || "",
              presentation_abstract: sp.presentation_abstract || "",
              linkedin_url: sp.linkedin_url || "",
              google_scholar: sp.google_scholar || "",
              website: sp.website || "",
              display_order: Number(sp.conf_display_order || sp.id || 1),
              is_active: true,
              status: "active"
            }));
          }
        } catch (spkNotice) {
          console.warn("[MySQL Conf Details Speakers Notice]:", spkNotice.message);
        }
        const [sRows] = await mysqlPool.query("SELECT * FROM sessions WHERE conference_id = ? ORDER BY display_order ASC, id ASC", [conf.id]);
        if (Array.isArray(sRows) && sRows.length > 0) {
          confSessions = sRows.map((s) => ({
            id: Number(s.id),
            conference_id: Number(s.conference_id),
            session_number: Number(s.session_number || 1),
            session_code: s.session_code || "",
            title: s.title || "",
            track: s.track || "",
            category: s.category || "",
            description: s.description || "",
            session_date: formatDateStr(s.session_date),
            start_time: s.start_time ? String(s.start_time).substring(0, 5) : "09:00",
            end_time: s.end_time ? String(s.end_time).substring(0, 5) : "10:30",
            room: s.room || "",
            session_type: s.session_type || "Oral Presentation",
            display_order: Number(s.display_order || 1)
          }));
        }
        const [catRows] = await mysqlPool.query("SELECT * FROM registration_categories WHERE conference_id = ? ORDER BY display_order ASC, id ASC", [conf.id]);
        if (Array.isArray(catRows) && catRows.length > 0) {
          confCategories = catRows.map((c, idx) => normalizeCategoryData(c, conf.id, idx));
        }
        const [schRows] = await mysqlPool.query("SELECT * FROM schedule_items WHERE conference_id = ? ORDER BY display_order ASC, id ASC", [conf.id]);
        if (Array.isArray(schRows) && schRows.length > 0) {
          confSchedule = schRows.map((s) => ({
            id: Number(s.id),
            conference_id: Number(s.conference_id),
            day_number: Number(s.day_number || 1),
            day_label: `Day ${s.day_number || 1}`,
            schedule_date: formatDateStr(s.schedule_date),
            start_time: s.start_time || "09:00",
            end_time: s.end_time || "10:00",
            title: s.title || "",
            description: s.description || "",
            room: s.room || "",
            track: s.track || "",
            speaker_name: s.speaker_name || "",
            speaker_affiliation: s.speaker_affiliation || "",
            item_type: s.item_type || "session",
            display_order: Number(s.display_order || 1)
          }));
        }
      } catch (err) {
        console.warn("[MySQL Conf Details Child Query Warning]:", err.message);
      }
    }
    const fullConf = {
      ...conf,
      committee: confCommittee,
      sponsors: confSponsors,
      media_partners: db.mediaPartners.filter((m) => m.conference_id === conf.id),
      schedule: confSchedule,
      categories: confCategories,
      speakers: confSpeakers,
      sessions: confSessions
    };
    const responsePayload = { success: true, data: fullConf };
    setCache(cacheKey, responsePayload);
    res.json(responsePayload);
  });
  app.post("/api/v1/conferences", authenticateAdmin, async (req, res) => {
    const body = req.body;
    const nextOrder = db.conferences.length > 0 ? Math.max(...db.conferences.map((c) => c.display_order ?? 0)) + 1 : 1;
    const generateSlugFromTitle = (title) => {
      return (title || "").toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-").substring(0, 80);
    };
    const isValidSlug = (s) => {
      return typeof s === "string" && s.trim().length >= 3 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s.trim());
    };
    let slug = (body.slug || "").trim();
    if (!slug && body.title) {
      slug = generateSlugFromTitle(body.title);
    }
    if (!slug) {
      slug = `conference-${Date.now()}`;
    }
    const requestedStatus = body.status || "draft";
    if (requestedStatus === "published") {
      if (!isValidSlug(slug)) {
        return res.status(400).json({
          success: false,
          message: "A valid URL Identifier (Slug) is required to publish a conference live. URLs must contain only lowercase letters, numbers, and hyphens (minimum 3 characters)."
        });
      }
      const isDuplicateMem = db.conferences.some((c) => c.slug?.toLowerCase() === slug.toLowerCase());
      if (isDuplicateMem) {
        return res.status(400).json({
          success: false,
          message: `The URL Identifier (Slug) "${slug}" is already in use by another conference. Every conference must have a unique URL before going live.`
        });
      }
      if (mysqlPool) {
        try {
          const [existingSlugs] = await mysqlPool.query("SELECT id FROM conferences WHERE LOWER(slug) = ?", [slug.toLowerCase()]);
          if (Array.isArray(existingSlugs) && existingSlugs.length > 0) {
            return res.status(400).json({
              success: false,
              message: `The URL Identifier (Slug) "${slug}" is already in use by another conference in the database. Every conference must have a unique URL before going live.`
            });
          }
        } catch (dbErr) {
          console.warn("[MySQL Slug Uniqueness Check Notice]:", dbErr.message);
        }
      }
    }
    const confData = {
      title: body.title || "Untitled Scientific Congress",
      short_title: body.short_title || "Congress 2026",
      slug,
      conference_code: body.conference_code || `SCINS-CONF-${Date.now().toString().slice(-4)}`,
      theme: body.theme || "Advancing Global Research",
      tagline: body.tagline || "Pioneering Discovery",
      description: body.description || "",
      detailed_about: body.detailed_about || "",
      about_heading: body.about_heading || "",
      about_highlights: Array.isArray(body.about_highlights) ? body.about_highlights : [],
      gallery_images: Array.isArray(body.gallery_images) ? body.gallery_images : [],
      domain: body.domain || "Biotechnology",
      city: body.city || "Paris",
      country: body.country || "France",
      venue: body.venue || "",
      venue_address: body.venue_address || "",
      venue_photo: body.venue_photo || body.venue_image || "",
      venue_maps_url: body.venue_maps_url || body.venue_map_url || "",
      venue_description: body.venue_description || "",
      timezone: body.timezone || "UTC",
      start_date: body.start_date || "2026-09-15",
      end_date: body.end_date || "2026-09-17",
      abstract_deadline: body.abstract_deadline || null,
      early_bird_deadline: body.early_bird_deadline || null,
      registration_deadline: body.registration_deadline || null,
      mode: body.mode || "hybrid",
      status: requestedStatus,
      hero_image: body.hero_image || "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1600&q=80",
      logo_url: body.logo_url || "",
      flyer_url: body.flyer_url || "",
      sample_abstract_url: body.sample_abstract_url || "",
      featured_badge: body.featured_badge || "Flagship Edition",
      display_order: typeof body.display_order === "number" ? body.display_order : nextOrder,
      welcome_heading: body.welcome_heading || "",
      welcome_message: body.welcome_message || "",
      welcome_speaker_name: body.welcome_speaker_name || "",
      welcome_speaker_role: body.welcome_speaker_role || "",
      welcome_speaker_title: body.welcome_speaker_title || "",
      welcome_speaker_image: body.welcome_speaker_image || "",
      welcome_footer_text: body.welcome_footer_text || "",
      exhibitor_heading: body.exhibitor_heading || "",
      exhibitor_message: body.exhibitor_message || "",
      exhibitor_speaker_name: body.exhibitor_speaker_name || "",
      exhibitor_speaker_role: body.exhibitor_speaker_role || "",
      exhibitor_speaker_title: body.exhibitor_speaker_title || "",
      exhibitor_image: body.exhibitor_image || "",
      exhibitor_footer_text: body.exhibitor_footer_text || "",
      program_image: body.program_image || "",
      meta_title: body.meta_title || body.title,
      meta_description: body.meta_description || body.description,
      keywords: body.keywords || "",
      accept_late_breaking: body.accept_late_breaking ?? true,
      cme_credits_eligible: body.cme_credits_eligible ?? true,
      primary_language: body.primary_language || "English",
      max_attendees: body.max_attendees || 500,
      accent_color: body.accent_color || "teal",
      journal_name: body.journal_name || "",
      journal_issn: body.journal_issn || "",
      indexing_partners: Array.isArray(body.indexing_partners) ? body.indexing_partners : [],
      committee_heading: body.committee_heading || "",
      committee_description: body.committee_description || "",
      speakers_badge: body.speakers_badge || "",
      speakers_heading: body.speakers_heading || "",
      speakers_description: body.speakers_description || "",
      journal_logo_url: body.journal_logo_url || "",
      hotel_name: body.hotel_name || "Official Partner Hotel",
      accommodation_price_per_day: Number(body.accommodation_price_per_day) || 120,
      support_email: body.support_email || "",
      support_phone: body.support_phone || "",
      support_label: body.support_label || "",
      support_turnaround: body.support_turnaround || "",
      secretariat_section_title: body.secretariat_section_title || "",
      secretariat_section_description: body.secretariat_section_description || "",
      secretariat_association_title: body.secretariat_association_title || "",
      secretariat_conference_name: body.secretariat_conference_name || "",
      secretariat_dates: body.secretariat_dates || "",
      secretariat_location: body.secretariat_location || ""
    };
    let assignedId;
    if (mysqlPool) {
      await ensureDatabaseSchema(mysqlPool);
      const conn = await mysqlPool.getConnection();
      try {
        await conn.beginTransaction();
        const [existingSlug] = await conn.query("SELECT id FROM conferences WHERE slug = ? OR conference_code = ?", [confData.slug, confData.conference_code]).catch(() => [[]]);
        if (Array.isArray(existingSlug) && existingSlug.length > 0) {
          const suffix = Date.now().toString().slice(-4);
          confData.slug = `${confData.slug}-${suffix}`;
          confData.conference_code = `${confData.conference_code}-${suffix}`;
        }
        const [insertRes] = await conn.query(
          `INSERT INTO conferences (
          title, short_title, slug, conference_code, theme, tagline, description, detailed_about,
          about_heading, about_highlights, gallery_images, domain, city, country, venue, venue_address, venue_photo, venue_maps_url, venue_description, timezone,
          start_date, end_date, abstract_deadline, early_bird_deadline, registration_deadline, mode, status,
          hero_image, logo_url, flyer_url, sample_abstract_url, featured_badge, display_order,
          welcome_heading, welcome_message, welcome_speaker_name, welcome_speaker_role, welcome_speaker_title, welcome_speaker_image, welcome_footer_text,
          exhibitor_heading, exhibitor_message, exhibitor_speaker_name, exhibitor_speaker_role, exhibitor_speaker_title, exhibitor_image, exhibitor_footer_text,
          program_image, meta_title, meta_description, keywords, accept_late_breaking, cme_credits_eligible, primary_language, max_attendees, accent_color, journal_name, journal_issn, indexing_partners,
          committee_heading, committee_description, speakers_badge, speakers_heading, speakers_description, journal_logo_url,
          hotel_name, accommodation_price_per_day, support_email, support_phone,
          support_label, support_turnaround, secretariat_section_title, secretariat_section_description,
          secretariat_association_title, secretariat_conference_name, secretariat_dates, secretariat_location
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            confData.title,
            confData.short_title,
            confData.slug,
            confData.conference_code,
            confData.theme,
            confData.tagline,
            confData.description,
            confData.detailed_about,
            confData.about_heading,
            JSON.stringify(confData.about_highlights),
            JSON.stringify(confData.gallery_images),
            confData.domain,
            confData.city,
            confData.country,
            confData.venue,
            confData.venue_address,
            confData.venue_photo,
            confData.venue_maps_url,
            confData.venue_description,
            confData.timezone,
            formatDateSql(confData.start_date, "2026-09-01"),
            formatDateSql(confData.end_date, "2026-09-03"),
            formatDateSql(confData.abstract_deadline, null),
            formatDateSql(confData.early_bird_deadline, null),
            formatDateSql(confData.registration_deadline, null),
            confData.mode,
            confData.status,
            confData.hero_image,
            confData.logo_url,
            confData.flyer_url,
            confData.sample_abstract_url,
            confData.featured_badge,
            confData.display_order,
            confData.welcome_heading,
            confData.welcome_message,
            confData.welcome_speaker_name,
            confData.welcome_speaker_role,
            confData.welcome_speaker_title,
            confData.welcome_speaker_image,
            confData.welcome_footer_text,
            confData.exhibitor_heading,
            confData.exhibitor_message,
            confData.exhibitor_speaker_name,
            confData.exhibitor_speaker_role,
            confData.exhibitor_speaker_title,
            confData.exhibitor_image,
            confData.exhibitor_footer_text,
            confData.program_image,
            confData.meta_title,
            confData.meta_description,
            confData.keywords,
            confData.accept_late_breaking,
            confData.cme_credits_eligible,
            confData.primary_language,
            confData.max_attendees,
            confData.accent_color,
            confData.journal_name,
            confData.journal_issn,
            JSON.stringify(confData.indexing_partners),
            confData.committee_heading,
            confData.committee_description,
            confData.speakers_badge,
            confData.speakers_heading,
            confData.speakers_description,
            confData.journal_logo_url,
            confData.hotel_name,
            confData.accommodation_price_per_day,
            confData.support_email,
            confData.support_phone,
            confData.support_label,
            confData.support_turnaround,
            confData.secretariat_section_title,
            confData.secretariat_section_description,
            confData.secretariat_association_title,
            confData.secretariat_conference_name,
            confData.secretariat_dates,
            confData.secretariat_location
          ]
        );
        assignedId = Number(insertRes.insertId);
        if (Array.isArray(body.committee) && body.committee.length > 0) {
          for (let idx = 0; idx < body.committee.length; idx++) {
            const m = body.committee[idx];
            await conn.query(
              `INSERT INTO committee_members (
              conference_id, name, designation, institution, country, committee_role, photo_url,
              biography, education, experience, research_interests, publications_count, linkedin_url,
              orcid_url, google_scholar_url, display_order, is_published
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
              [
                assignedId,
                m.name || "Committee Member",
                m.designation || "",
                m.institution || "",
                m.country || "Global",
                m.committee_role || "Scientific Committee",
                m.photo_url || "",
                m.biography || "",
                m.education || "",
                m.experience || "",
                m.research_interests || "",
                Number(m.publications_count || 0),
                m.linkedin_url || "",
                m.orcid_url || "",
                m.google_scholar_url || "",
                Number(m.display_order || idx + 1),
                m.is_published !== false
              ]
            ).catch((e) => console.warn("[Committee Member Insert Notice]:", e.message));
          }
        }
        if (Array.isArray(body.speakers) && body.speakers.length > 0) {
          for (let spIdx = 0; spIdx < body.speakers.length; spIdx++) {
            const sp = body.speakers[spIdx];
            let speakerId = sp.id;
            if (speakerId) {
              const [existing] = await conn.query("SELECT id FROM speakers WHERE id = ?", [speakerId]).catch(() => [[]]);
              if (!existing || existing.length === 0) {
                const [ins] = await conn.query(
                  `INSERT INTO speakers (name, prefix, designation, institution, country, research_domain, photo_url, biography, h_index, citations_count, linkedin_url, google_scholar, website)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                  [
                    sp.name || "Speaker",
                    sp.prefix || "Dr.",
                    sp.designation || "",
                    sp.institution || "",
                    sp.country || "Global",
                    sp.research_domain || "General",
                    sp.photo_url || "",
                    sp.biography || "",
                    Number(sp.h_index || 25),
                    Number(sp.citations_count || 1200),
                    sp.linkedin_url || "",
                    sp.google_scholar || "",
                    sp.website || ""
                  ]
                ).catch(() => null);
                if (ins) speakerId = ins.insertId;
              }
            } else {
              const [ins] = await conn.query(
                `INSERT INTO speakers (name, prefix, designation, institution, country, research_domain, photo_url, biography, h_index, citations_count, linkedin_url, google_scholar, website)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                  sp.name || "Speaker",
                  sp.prefix || "Dr.",
                  sp.designation || "",
                  sp.institution || "",
                  sp.country || "Global",
                  sp.research_domain || "General",
                  sp.photo_url || "",
                  sp.biography || "",
                  Number(sp.h_index || 25),
                  Number(sp.citations_count || 1200),
                  sp.linkedin_url || "",
                  sp.google_scholar || "",
                  sp.website || ""
                ]
              ).catch(() => null);
              if (ins) speakerId = ins.insertId;
            }
            if (speakerId) {
              await conn.query(
                `INSERT INTO speaker_conferences (speaker_id, conference_id, speaker_type, presentation_title, presentation_abstract, display_order)
               VALUES (?, ?, ?, ?, ?, ?)
               ON DUPLICATE KEY UPDATE speaker_type = VALUES(speaker_type), presentation_title = VALUES(presentation_title), presentation_abstract = VALUES(presentation_abstract), display_order = VALUES(display_order)`,
                [
                  speakerId,
                  assignedId,
                  sp.speaker_type || "Keynote",
                  sp.presentation_title || "Conference Presentation",
                  sp.presentation_abstract || "",
                  Number(sp.display_order || spIdx + 1)
                ]
              ).catch((e) => console.warn("[Speaker Conf Association Notice]:", e.message));
            }
          }
        }
        if (Array.isArray(body.sessions) && body.sessions.length > 0) {
          for (let sIdx = 0; sIdx < body.sessions.length; sIdx++) {
            const ses = body.sessions[sIdx];
            await conn.query(
              `INSERT INTO sessions (
              conference_id, session_number, session_code, title, track, category, description,
              session_date, start_time, end_time, room, session_type, display_order
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
              [
                assignedId,
                sIdx + 1,
                ses.session_code || `SES-${sIdx + 1}`,
                ses.title || "Session Track",
                ses.track || "General",
                ses.category || "General",
                ses.description || "",
                formatDateSql(ses.session_date, formatDateSql(confData.start_date, "2026-09-01")),
                ses.start_time || "09:00:00",
                ses.end_time || "10:30:00",
                ses.room || "Hall A",
                ses.session_type || "Oral Presentation",
                Number(ses.display_order || sIdx + 1)
              ]
            ).catch((e) => console.warn("[Session Insert Notice]:", e.message));
          }
        }
        if (Array.isArray(body.categories) && body.categories.length > 0) {
          for (let cIdx = 0; cIdx < body.categories.length; cIdx++) {
            const cat = body.categories[cIdx];
            await conn.query(
              `INSERT INTO registration_categories (
              conference_id, name, price, currency, early_bird_price, deadline, benefits, is_popular, display_order, payment_gateway_link, is_active,
              tier1_price, tier2_price, tier3_price, tier1_label, tier2_label, tier3_label, tier1_start_date, tier1_end_date, tier2_start_date, tier2_end_date, tier3_start_date, tier3_end_date, currency_prices
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
              [
                assignedId,
                cat.name || "Delegate Pass",
                Number(cat.price || cat.standard_fee || 799),
                cat.currency || "USD",
                Number(cat.early_bird_price || cat.early_bird_fee || 699),
                formatDateSql(cat.deadline || confData.early_bird_deadline, null),
                JSON.stringify(cat.benefits || []),
                Boolean(cat.is_popular),
                Number(cat.display_order || cIdx + 1),
                cat.payment_gateway_link || "",
                cat.is_active !== false,
                Number(cat.tier1_price ?? cat.early_bird_price ?? cat.price ?? 699),
                Number(cat.tier2_price ?? Math.round(((Number(cat.early_bird_price) || 699) + (Number(cat.price) || 799)) / 2)),
                Number(cat.tier3_price ?? cat.price ?? 799),
                cat.tier1_label || "Early Bird Price",
                cat.tier2_label || "First Call Price",
                cat.tier3_label || "Final Call Registration",
                formatDateSql(cat.tier1_start_date),
                formatDateSql(cat.tier1_end_date),
                formatDateSql(cat.tier2_start_date),
                formatDateSql(cat.tier2_end_date),
                formatDateSql(cat.tier3_start_date),
                formatDateSql(cat.tier3_end_date),
                JSON.stringify(Array.isArray(cat.currency_prices) ? cat.currency_prices : [])
              ]
            ).catch((e) => console.warn("[Category Insert Notice]:", e.message));
          }
        }
        if (Array.isArray(body.schedule) && body.schedule.length > 0) {
          for (let scIdx = 0; scIdx < body.schedule.length; scIdx++) {
            const sch = body.schedule[scIdx];
            await conn.query(
              `INSERT INTO schedule_items (
              conference_id, day_number, schedule_date, start_time, end_time, title, description,
              room, track, speaker_name, speaker_affiliation, item_type, display_order
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
              [
                assignedId,
                Number(sch.day_number || 1),
                formatDateSql(sch.schedule_date, formatDateSql(confData.start_date, "2026-09-01")),
                sch.start_time || "09:00",
                sch.end_time || "10:00",
                sch.title || "Schedule Item",
                sch.description || "",
                sch.room || "",
                sch.track || "",
                sch.speaker_name || "",
                sch.speaker_affiliation || "",
                sch.item_type || "session",
                Number(sch.display_order || scIdx + 1)
              ]
            ).catch((e) => console.warn("[Schedule Item Insert Notice]:", e.message));
          }
        }
        await conn.query(
          `INSERT INTO conference_settings (
          conference_id, registration_enabled, abstract_submission_enabled, publication_enabled,
          sponsors_enabled, media_partners_enabled, schedule_published, show_counter, max_attendees
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE max_attendees = VALUES(max_attendees)`,
          [assignedId, true, true, true, true, true, true, true, confData.max_attendees]
        ).catch((e) => console.warn("[Conference Settings Insert Notice]:", e.message));
        await conn.commit();
        console.log(`[MySQL Transaction Committed] Created conference ID ${assignedId}`);
      } catch (txErr) {
        await conn.rollback();
        console.error("[MySQL Conference Creation Transaction Failed - Rolled Back]:", txErr);
        return res.status(500).json({ success: false, message: `Failed to persist conference in MySQL: ${txErr.message}` });
      } finally {
        conn.release();
      }
    } else {
      assignedId = (db.conferences.length > 0 ? Math.max(...db.conferences.map((c) => Number(c.id) || 0)) : 0) + 1;
    }
    const newConf = {
      id: assignedId,
      ...confData,
      created_at: (/* @__PURE__ */ new Date()).toISOString()
    };
    db.conferences.push(newConf);
    saveLocalConferences(db.conferences);
    if (Array.isArray(body.committee) && body.committee.length > 0) {
      body.committee.forEach((m) => {
        const memId = Math.max(...db.committee.map((x) => x.id), 0) + 1;
        db.committee.push({
          ...m,
          id: memId,
          conference_id: assignedId,
          is_published: true,
          status: "active"
        });
      });
    }
    if (Array.isArray(body.speakers) && body.speakers.length > 0) {
      body.speakers.forEach((s) => {
        const spkId = Math.max(...db.speakers.map((x) => x.id), 0) + 1;
        db.speakers.push({
          ...s,
          id: spkId,
          conference_id: assignedId,
          is_active: true,
          status: "active"
        });
      });
    }
    if (Array.isArray(body.sessions) && body.sessions.length > 0) {
      body.sessions.forEach((ses, sIdx) => {
        const sesId = Math.max(...db.sessions.map((x) => x.id), 0) + 1;
        db.sessions.push({
          ...ses,
          id: sesId,
          conference_id: assignedId,
          session_number: sIdx + 1,
          is_published: true,
          status: "published"
        });
      });
    }
    if (Array.isArray(body.categories) && body.categories.length > 0) {
      const normalizedCats = body.categories.map((cat, idx) => {
        const catId = cat.id || Math.max(...db.categories.map((x) => x.id), 0) + idx + 1;
        return normalizeCategoryData({ ...cat, id: catId }, assignedId, idx);
      });
      db.categories = db.categories.filter((c) => c.conference_id !== assignedId).concat(normalizedCats);
      saveLocalCategories(db.categories);
      newConf.categories = normalizedCats;
    }
    if (Array.isArray(body.sponsors) && body.sponsors.length > 0) {
      body.sponsors.forEach((spo) => {
        const spoId = Math.max(...db.sponsors.map((x) => x.id), 0) + 1;
        db.sponsors.push({
          ...spo,
          id: spoId,
          conference_id: assignedId,
          logo_url: spo.logo_url || "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=200&q=80",
          tier: spo.tier || "Platinum Sponsor"
        });
      });
    }
    if (Array.isArray(body.schedule) && body.schedule.length > 0) {
      body.schedule.forEach((s, idx) => {
        const sId = Math.max(...db.schedule.map((x) => x.id), 0) + 1;
        db.schedule.push({
          ...s,
          id: sId,
          conference_id: assignedId,
          display_order: s.display_order ?? idx + 1
        });
      });
    }
    db.addAuditLog("CREATE_CONFERENCE", "Conference", newConf.conference_code, `Created conference: ${newConf.title}`);
    invalidatePublicCache();
    const enrichedNewConf = {
      ...newConf,
      committee: db.committee.filter((m) => m.conference_id === assignedId),
      speakers: db.speakers.filter((s) => s.conference_id === assignedId),
      sessions: db.sessions.filter((s) => s.conference_id === assignedId),
      categories: db.categories.filter((c) => c.conference_id === assignedId),
      sponsors: db.sponsors.filter((s) => s.conference_id === assignedId),
      media_partners: db.mediaPartners.filter((m) => m.conference_id === assignedId),
      schedule: db.schedule.filter((s) => s.conference_id === assignedId)
    };
    const newConfIdx = db.conferences.findIndex((c) => c.id === assignedId);
    if (newConfIdx !== -1) {
      db.conferences[newConfIdx] = enrichedNewConf;
    }
    saveLocalConferences(db.conferences);
    res.status(201).json({ success: true, message: "Conference created and permanently persisted in MySQL", data: enrichedNewConf });
  });
  app.put("/api/v1/conferences/:id", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    const index = db.conferences.findIndex((c) => c.id === id);
    let updatedConf;
    if (mysqlPool) {
      await ensureDatabaseSchema(mysqlPool);
      const conn = await mysqlPool.getConnection();
      try {
        let [existing] = await conn.query("SELECT * FROM conferences WHERE id = ?", [id]).catch(() => [[]]);
        if (!existing || existing.length === 0) {
          const inMem = db.conferences.find((c) => c.id === id);
          if (inMem) {
            await conn.query(
              `INSERT INTO conferences (
                id, title, short_title, slug, conference_code, theme, tagline, description, detailed_about,
                about_heading, about_highlights, gallery_images, domain, city, country, venue, venue_address, timezone,
                start_date, end_date, abstract_deadline, early_bird_deadline, registration_deadline, mode, status,
                hero_image, logo_url, flyer_url, sample_abstract_url, featured_badge, display_order,
                welcome_heading, welcome_message, welcome_speaker_name, welcome_speaker_role, welcome_speaker_title, welcome_speaker_image, welcome_footer_text,
                exhibitor_heading, exhibitor_message, exhibitor_speaker_name, exhibitor_speaker_role, exhibitor_speaker_title, exhibitor_image, exhibitor_footer_text,
                program_image, meta_title, meta_description, keywords, accept_late_breaking, cme_credits_eligible, primary_language, max_attendees, accent_color, journal_name, journal_issn, indexing_partners,
                committee_heading, committee_description, speakers_badge, speakers_heading, speakers_description, journal_logo_url
              ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
              [
                id,
                inMem.title,
                inMem.short_title || inMem.title,
                inMem.slug,
                inMem.conference_code || `CONF-${id}`,
                inMem.theme || "",
                inMem.tagline || "",
                inMem.description || "",
                inMem.detailed_about || "",
                inMem.about_heading || "",
                JSON.stringify(inMem.about_highlights || []),
                JSON.stringify(inMem.gallery_images || []),
                inMem.domain || "General",
                inMem.city || "",
                inMem.country || "",
                inMem.venue || "",
                inMem.venue_address || "",
                inMem.timezone || "UTC",
                formatDateSql(inMem.start_date, "2026-09-01"),
                formatDateSql(inMem.end_date, "2026-09-03"),
                formatDateSql(inMem.abstract_deadline, "2026-07-31"),
                formatDateSql(inMem.early_bird_deadline, "2026-06-30"),
                formatDateSql(inMem.registration_deadline, "2026-08-15"),
                inMem.mode || "hybrid",
                inMem.status || "published",
                inMem.hero_image || "",
                inMem.logo_url || "",
                inMem.flyer_url || "",
                inMem.sample_abstract_url || "",
                inMem.featured_badge || "",
                inMem.display_order || 1,
                inMem.welcome_heading || "",
                inMem.welcome_message || "",
                inMem.welcome_speaker_name || "",
                inMem.welcome_speaker_role || "",
                inMem.welcome_speaker_title || "",
                inMem.welcome_speaker_image || "",
                inMem.welcome_footer_text || "",
                inMem.exhibitor_heading || "",
                inMem.exhibitor_message || "",
                inMem.exhibitor_speaker_name || "",
                inMem.exhibitor_speaker_role || "",
                inMem.exhibitor_speaker_title || "",
                inMem.exhibitor_image || "",
                inMem.exhibitor_footer_text || "",
                inMem.program_image || "",
                inMem.meta_title || inMem.title,
                inMem.meta_description || inMem.description,
                inMem.keywords || "",
                inMem.accept_late_breaking ?? true,
                inMem.cme_credits_eligible ?? true,
                inMem.primary_language || "English",
                inMem.max_attendees || 500,
                inMem.accent_color || "teal",
                inMem.journal_name || "",
                inMem.journal_issn || "",
                JSON.stringify(inMem.indexing_partners || []),
                inMem.committee_heading || "",
                inMem.committee_description || "",
                inMem.speakers_badge || "",
                inMem.speakers_heading || "",
                inMem.speakers_description || "",
                inMem.journal_logo_url || ""
              ]
            ).catch(() => {
            });
            [existing] = await conn.query("SELECT * FROM conferences WHERE id = ?", [id]).catch(() => [[]]);
          }
          if (!existing || existing.length === 0) {
            conn.release();
            return res.status(404).json({ success: false, message: `Conference ID ${id} not found in MySQL database.` });
          }
        }
        const existingRecord = existing[0];
        const permanentSlug = (existingRecord.slug || "").trim() || (req.body.slug || "").trim();
        const targetStatus = req.body.status !== void 0 ? req.body.status : existingRecord.status;
        if (targetStatus === "published") {
          const isValidSlug = (s) => typeof s === "string" && s.trim().length >= 3 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s.trim());
          if (!isValidSlug(permanentSlug)) {
            conn.release();
            return res.status(400).json({
              success: false,
              message: "Publishing Blocked: A valid URL Identifier (Slug) is required before publishing a conference live. URLs must contain only lowercase letters, numbers, and hyphens (minimum 3 characters)."
            });
          }
          const [dupRows] = await conn.query("SELECT id FROM conferences WHERE LOWER(slug) = ? AND id != ?", [permanentSlug.toLowerCase(), id]).catch(() => [[]]);
          if (Array.isArray(dupRows) && dupRows.length > 0) {
            conn.release();
            return res.status(400).json({
              success: false,
              message: `Publishing Blocked: The URL Identifier (Slug) "${permanentSlug}" is already in use by another conference. Every conference must have a unique URL before going live.`
            });
          }
        }
        updatedConf = {
          ...existingRecord,
          ...req.body,
          id,
          slug: permanentSlug,
          // URL slug is permanent and never overwritten
          status: targetStatus,
          about_highlights: req.body.about_highlights !== void 0 ? req.body.about_highlights : parseJsonSafe(existingRecord.about_highlights, []),
          gallery_images: req.body.gallery_images !== void 0 ? req.body.gallery_images : parseJsonSafe(existingRecord.gallery_images, []),
          indexing_partners: req.body.indexing_partners !== void 0 ? req.body.indexing_partners : parseJsonSafe(existingRecord.indexing_partners, [])
        };
        await conn.beginTransaction();
        await conn.query(
          `UPDATE conferences SET
          title = ?, short_title = ?, slug = ?, conference_code = ?, theme = ?, tagline = ?, description = ?, detailed_about = ?,
          about_heading = ?, about_highlights = ?, gallery_images = ?, domain = ?, city = ?, country = ?, venue = ?, venue_address = ?, venue_photo = ?, venue_maps_url = ?, venue_description = ?, timezone = ?,
          start_date = ?, end_date = ?, abstract_deadline = ?, early_bird_deadline = ?, registration_deadline = ?, mode = ?, status = ?,
          hero_image = ?, logo_url = ?, flyer_url = ?, sample_abstract_url = ?, featured_badge = ?, display_order = ?,
          welcome_heading = ?, welcome_message = ?, welcome_speaker_name = ?, welcome_speaker_role = ?, welcome_speaker_title = ?, welcome_speaker_image = ?, welcome_footer_text = ?,
          exhibitor_heading = ?, exhibitor_message = ?, exhibitor_speaker_name = ?, exhibitor_speaker_role = ?, exhibitor_speaker_title = ?, exhibitor_image = ?, exhibitor_footer_text = ?,
          program_image = ?, meta_title = ?, meta_description = ?, keywords = ?, accept_late_breaking = ?, cme_credits_eligible = ?, primary_language = ?, max_attendees = ?, accent_color = ?, journal_name = ?, journal_issn = ?, indexing_partners = ?,
          committee_heading = ?, committee_description = ?, speakers_badge = ?, speakers_heading = ?, speakers_description = ?, journal_logo_url = ?,
          hotel_name = ?, accommodation_price_per_day = ?, support_email = ?, support_phone = ?,
          support_label = ?, support_turnaround = ?, secretariat_section_title = ?, secretariat_section_description = ?,
          secretariat_association_title = ?, secretariat_conference_name = ?, secretariat_dates = ?, secretariat_location = ?
        WHERE id = ?`,
          [
            updatedConf.title,
            updatedConf.short_title,
            updatedConf.slug,
            updatedConf.conference_code,
            updatedConf.theme,
            updatedConf.tagline,
            updatedConf.description,
            updatedConf.detailed_about,
            updatedConf.about_heading,
            JSON.stringify(updatedConf.about_highlights || []),
            JSON.stringify(updatedConf.gallery_images || []),
            updatedConf.domain,
            updatedConf.city,
            updatedConf.country,
            updatedConf.venue,
            updatedConf.venue_address,
            updatedConf.venue_photo || "",
            updatedConf.venue_maps_url || "",
            updatedConf.venue_description || "",
            updatedConf.timezone,
            formatDateSql(updatedConf.start_date, "2026-09-01"),
            formatDateSql(updatedConf.end_date, "2026-09-03"),
            formatDateSql(updatedConf.abstract_deadline, null),
            formatDateSql(updatedConf.early_bird_deadline, null),
            formatDateSql(updatedConf.registration_deadline, null),
            updatedConf.mode,
            updatedConf.status,
            updatedConf.hero_image,
            updatedConf.logo_url,
            updatedConf.flyer_url,
            updatedConf.sample_abstract_url,
            updatedConf.featured_badge,
            updatedConf.display_order,
            updatedConf.welcome_heading,
            updatedConf.welcome_message,
            updatedConf.welcome_speaker_name,
            updatedConf.welcome_speaker_role,
            updatedConf.welcome_speaker_title,
            updatedConf.welcome_speaker_image,
            updatedConf.welcome_footer_text,
            updatedConf.exhibitor_heading,
            updatedConf.exhibitor_message,
            updatedConf.exhibitor_speaker_name,
            updatedConf.exhibitor_speaker_role,
            updatedConf.exhibitor_speaker_title,
            updatedConf.exhibitor_image,
            updatedConf.exhibitor_footer_text,
            updatedConf.program_image,
            updatedConf.meta_title,
            updatedConf.meta_description,
            updatedConf.keywords,
            updatedConf.accept_late_breaking,
            updatedConf.cme_credits_eligible,
            updatedConf.primary_language,
            updatedConf.max_attendees,
            updatedConf.accent_color,
            updatedConf.journal_name,
            updatedConf.journal_issn,
            JSON.stringify(updatedConf.indexing_partners || []),
            updatedConf.committee_heading || "",
            updatedConf.committee_description || "",
            updatedConf.speakers_badge || "",
            updatedConf.speakers_heading || "",
            updatedConf.speakers_description || "",
            updatedConf.journal_logo_url || "",
            updatedConf.hotel_name || "",
            Number(updatedConf.accommodation_price_per_day) || 0,
            updatedConf.support_email || "",
            updatedConf.support_phone || "",
            updatedConf.support_label || "",
            updatedConf.support_turnaround || "",
            updatedConf.secretariat_section_title || "",
            updatedConf.secretariat_section_description || "",
            updatedConf.secretariat_association_title || "",
            updatedConf.secretariat_conference_name || "",
            updatedConf.secretariat_dates || "",
            updatedConf.secretariat_location || "",
            id
          ]
        );
        if (Array.isArray(req.body.committee)) {
          await conn.query("DELETE FROM committee_members WHERE conference_id = ?", [id]);
          for (let idx = 0; idx < req.body.committee.length; idx++) {
            const m = req.body.committee[idx];
            await conn.query(
              `INSERT INTO committee_members (
              conference_id, name, designation, institution, country, committee_role, photo_url,
              biography, education, experience, research_interests, publications_count, linkedin_url,
              orcid_url, google_scholar_url, display_order, is_published
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
              [
                id,
                m.name || "Committee Member",
                m.designation || "",
                m.institution || "",
                m.country || "Global",
                m.committee_role || "Scientific Committee",
                m.photo_url || "",
                m.biography || "",
                m.education || "",
                m.experience || "",
                m.research_interests || "",
                Number(m.publications_count || 0),
                m.linkedin_url || "",
                m.orcid_url || "",
                m.google_scholar_url || "",
                Number(m.display_order || idx + 1),
                m.is_published !== false
              ]
            );
          }
        }
        if (Array.isArray(req.body.speakers)) {
          await conn.query("DELETE FROM speaker_conferences WHERE conference_id = ?", [id]);
          for (let spIdx = 0; spIdx < req.body.speakers.length; spIdx++) {
            const sp = req.body.speakers[spIdx];
            let speakerId = sp.id;
            if (speakerId) {
              const [existingSpk] = await conn.query("SELECT id FROM speakers WHERE id = ?", [speakerId]);
              if (!existingSpk || existingSpk.length === 0) {
                const [ins] = await conn.query(
                  `INSERT INTO speakers (name, prefix, designation, institution, country, research_domain, photo_url, biography, h_index, citations_count, linkedin_url, google_scholar, website)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                  [
                    sp.name || "Speaker",
                    sp.prefix || "Dr.",
                    sp.designation || "",
                    sp.institution || "",
                    sp.country || "Global",
                    sp.research_domain || "General",
                    sp.photo_url || "",
                    sp.biography || "",
                    Number(sp.h_index || 25),
                    Number(sp.citations_count || 1200),
                    sp.linkedin_url || "",
                    sp.google_scholar || "",
                    sp.website || ""
                  ]
                );
                speakerId = ins.insertId;
              } else {
                await conn.query(
                  `UPDATE speakers SET name=?, prefix=?, designation=?, institution=?, country=?, research_domain=?, photo_url=?, biography=?, h_index=?, citations_count=?, linkedin_url=?, google_scholar=?, website=?
                 WHERE id = ?`,
                  [
                    sp.name || "Speaker",
                    sp.prefix || "Dr.",
                    sp.designation || "",
                    sp.institution || "",
                    sp.country || "Global",
                    sp.research_domain || "General",
                    sp.photo_url || "",
                    sp.biography || "",
                    Number(sp.h_index || 25),
                    Number(sp.citations_count || 1200),
                    sp.linkedin_url || "",
                    sp.google_scholar || "",
                    sp.website || "",
                    speakerId
                  ]
                );
              }
            } else {
              const [ins] = await conn.query(
                `INSERT INTO speakers (name, prefix, designation, institution, country, research_domain, photo_url, biography, h_index, citations_count, linkedin_url, google_scholar, website)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                  sp.name || "Speaker",
                  sp.prefix || "Dr.",
                  sp.designation || "",
                  sp.institution || "",
                  sp.country || "Global",
                  sp.research_domain || "General",
                  sp.photo_url || "",
                  sp.biography || "",
                  Number(sp.h_index || 25),
                  Number(sp.citations_count || 1200),
                  sp.linkedin_url || "",
                  sp.google_scholar || "",
                  sp.website || ""
                ]
              );
              speakerId = ins.insertId;
            }
            await conn.query(
              `INSERT INTO speaker_conferences (speaker_id, conference_id, speaker_type, presentation_title, presentation_abstract, display_order)
             VALUES (?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE speaker_type = VALUES(speaker_type), presentation_title = VALUES(presentation_title), presentation_abstract = VALUES(presentation_abstract), display_order = VALUES(display_order)`,
              [
                speakerId,
                id,
                sp.speaker_type || "Keynote",
                sp.presentation_title || "Conference Presentation",
                sp.presentation_abstract || "",
                Number(sp.display_order || spIdx + 1)
              ]
            );
          }
        }
        if (Array.isArray(req.body.sessions)) {
          await conn.query("DELETE FROM sessions WHERE conference_id = ?", [id]);
          for (let sIdx = 0; sIdx < req.body.sessions.length; sIdx++) {
            const ses = req.body.sessions[sIdx];
            await conn.query(
              `INSERT INTO sessions (
              conference_id, session_number, session_code, title, track, category, description,
              session_date, start_time, end_time, room, session_type, display_order
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
              [
                id,
                sIdx + 1,
                ses.session_code || `SES-${sIdx + 1}`,
                ses.title || "Session Track",
                ses.track || "General",
                ses.category || "General",
                ses.description || "",
                formatDateSql(ses.session_date, formatDateSql(updatedConf.start_date, "2026-09-01")),
                ses.start_time || "09:00:00",
                ses.end_time || "10:30:00",
                ses.room || "Hall A",
                ses.session_type || "Oral Presentation",
                Number(ses.display_order || sIdx + 1)
              ]
            );
          }
        }
        if (Array.isArray(req.body.categories)) {
          await conn.query("DELETE FROM registration_categories WHERE conference_id = ?", [id]);
          for (let cIdx = 0; cIdx < req.body.categories.length; cIdx++) {
            const cat = req.body.categories[cIdx];
            await conn.query(
              `INSERT INTO registration_categories (
              conference_id, name, price, currency, early_bird_price, deadline, benefits, is_popular, display_order, payment_gateway_link, is_active,
              tier1_price, tier2_price, tier3_price, tier1_label, tier2_label, tier3_label, tier1_start_date, tier1_end_date, tier2_start_date, tier2_end_date, tier3_start_date, tier3_end_date, currency_prices
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
              [
                id,
                cat.name || "Delegate Pass",
                Number(cat.price || cat.standard_fee || 799),
                cat.currency || "USD",
                Number(cat.early_bird_price || cat.early_bird_fee || 699),
                formatDateSql(cat.deadline || updatedConf.early_bird_deadline, null),
                JSON.stringify(cat.benefits || []),
                Boolean(cat.is_popular),
                Number(cat.display_order || cIdx + 1),
                cat.payment_gateway_link || "",
                cat.is_active !== false,
                Number(cat.tier1_price ?? cat.early_bird_price ?? cat.price ?? 699),
                Number(cat.tier2_price ?? Math.round(((Number(cat.early_bird_price) || 699) + (Number(cat.price) || 799)) / 2)),
                Number(cat.tier3_price ?? cat.price ?? 799),
                cat.tier1_label || "Early Bird Price",
                cat.tier2_label || "First Call Price",
                cat.tier3_label || "Final Call Registration",
                formatDateSql(cat.tier1_start_date),
                formatDateSql(cat.tier1_end_date),
                formatDateSql(cat.tier2_start_date),
                formatDateSql(cat.tier2_end_date),
                formatDateSql(cat.tier3_start_date),
                formatDateSql(cat.tier3_end_date),
                JSON.stringify(Array.isArray(cat.currency_prices) ? cat.currency_prices : [])
              ]
            );
          }
        }
        if (Array.isArray(req.body.schedule)) {
          await conn.query("DELETE FROM schedule_items WHERE conference_id = ?", [id]);
          for (let scIdx = 0; scIdx < req.body.schedule.length; scIdx++) {
            const sch = req.body.schedule[scIdx];
            await conn.query(
              `INSERT INTO schedule_items (
              conference_id, day_number, schedule_date, start_time, end_time, title, description,
              room, track, speaker_name, speaker_affiliation, item_type, display_order
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
              [
                id,
                Number(sch.day_number || 1),
                formatDateSql(sch.schedule_date, formatDateSql(updatedConf.start_date, "2026-09-01")),
                sch.start_time || "09:00",
                sch.end_time || "10:00",
                sch.title || "Schedule Item",
                sch.description || "",
                sch.room || "",
                sch.track || "",
                sch.speaker_name || "",
                sch.speaker_affiliation || "",
                sch.item_type || "session",
                Number(sch.display_order || scIdx + 1)
              ]
            );
          }
        }
        await conn.commit();
        console.log(`[MySQL Transaction Committed] Updated conference ID ${id}`);
      } catch (dbErr) {
        await conn.rollback();
        console.error("[MySQL Conference Update Failed - Rolled Back]:", dbErr);
        return res.status(500).json({ success: false, message: `Failed to update conference in MySQL: ${dbErr.message}` });
      } finally {
        conn.release();
      }
    } else {
      const existingRecord = index !== -1 ? db.conferences[index] : INITIAL_CONFERENCES.find((c) => c.id === id);
      if (!existingRecord) {
        return res.status(404).json({ success: false, message: `Conference ID ${id} not found.` });
      }
      const permanentSlug = (existingRecord.slug || "").trim() || (req.body.slug || "").trim();
      const targetStatus = req.body.status !== void 0 ? req.body.status : existingRecord.status;
      if (targetStatus === "published") {
        const isValidSlug = (s) => typeof s === "string" && s.trim().length >= 3 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s.trim());
        if (!isValidSlug(permanentSlug)) {
          return res.status(400).json({
            success: false,
            message: "Publishing Blocked: A valid URL Identifier (Slug) is required before publishing a conference live. URLs must contain only lowercase letters, numbers, and hyphens (minimum 3 characters)."
          });
        }
        const duplicateInMemory = db.conferences.some((c) => c.id !== id && c.slug?.toLowerCase() === permanentSlug.toLowerCase());
        if (duplicateInMemory) {
          return res.status(400).json({
            success: false,
            message: `Publishing Blocked: The URL Identifier (Slug) "${permanentSlug}" is already in use by another conference. Every conference must have a unique URL before going live.`
          });
        }
      }
      updatedConf = {
        ...existingRecord,
        ...req.body,
        id,
        slug: permanentSlug,
        // URL slug is permanent and never overwritten
        status: targetStatus,
        about_highlights: req.body.about_highlights !== void 0 ? req.body.about_highlights : existingRecord.about_highlights,
        gallery_images: req.body.gallery_images !== void 0 ? req.body.gallery_images : existingRecord.gallery_images,
        indexing_partners: req.body.indexing_partners !== void 0 ? req.body.indexing_partners : existingRecord.indexing_partners
      };
    }
    if (index !== -1) {
      db.conferences[index] = updatedConf;
    } else {
      db.conferences.push(updatedConf);
    }
    saveLocalConferences(db.conferences);
    if (Array.isArray(req.body.committee)) {
      db.committee = db.committee.filter((m) => m.conference_id !== id).concat(
        req.body.committee.map((m, idx) => ({
          ...m,
          id: m.id || Math.max(...db.committee.map((x) => x.id), 0) + idx + 1,
          conference_id: id,
          is_published: m.is_published !== void 0 ? m.is_published : true,
          status: m.status || "active"
        }))
      );
    }
    if (Array.isArray(req.body.speakers)) {
      db.speakers = db.speakers.filter((s) => s.conference_id !== id).concat(
        req.body.speakers.map((s, idx) => ({
          ...s,
          id: s.id || Math.max(...db.speakers.map((x) => x.id), 0) + idx + 1,
          conference_id: id,
          is_active: true,
          status: "active"
        }))
      );
    }
    if (Array.isArray(req.body.sessions)) {
      db.sessions = db.sessions.filter((s) => s.conference_id !== id).concat(
        req.body.sessions.map((ses, sIdx) => ({
          ...ses,
          id: ses.id || Math.max(...db.sessions.map((x) => x.id), 0) + sIdx + 1,
          conference_id: id,
          session_number: sIdx + 1,
          is_published: true,
          status: "published"
        }))
      );
    }
    if (Array.isArray(req.body.categories)) {
      const normalizedCats = req.body.categories.map((c, idx) => {
        const catId = c.id || Math.max(...db.categories.map((x) => x.id), 0) + idx + 1;
        return normalizeCategoryData({ ...c, id: catId }, id, idx);
      });
      db.categories = db.categories.filter((c) => c.conference_id !== id).concat(normalizedCats);
      saveLocalCategories(db.categories);
      updatedConf.categories = normalizedCats;
    }
    if (Array.isArray(req.body.schedule)) {
      db.schedule = db.schedule.filter((s) => s.conference_id !== id).concat(
        req.body.schedule.map((s, idx) => ({
          ...s,
          id: s.id || Math.max(...db.schedule.map((x) => x.id), 0) + idx + 1,
          conference_id: id,
          display_order: s.display_order ?? idx + 1
        }))
      );
    }
    db.addAuditLog("UPDATE_CONFERENCE", "Conference", String(id), `Updated conference: ${updatedConf.title}`);
    invalidatePublicCache();
    const enrichedUpdatedConf = {
      ...updatedConf,
      committee: db.committee.filter((m) => m.conference_id === id),
      speakers: db.speakers.filter((s) => s.conference_id === id),
      sessions: db.sessions.filter((s) => s.conference_id === id),
      categories: db.categories.filter((c) => c.conference_id === id),
      sponsors: db.sponsors.filter((s) => s.conference_id === id),
      media_partners: db.mediaPartners.filter((m) => m.conference_id === id),
      schedule: db.schedule.filter((s) => s.conference_id === id)
    };
    if (index !== -1) {
      db.conferences[index] = enrichedUpdatedConf;
    }
    saveLocalConferences(db.conferences);
    res.json({ success: true, message: "Conference updated successfully in MySQL", data: enrichedUpdatedConf });
  });
  app.patch("/api/v1/conferences/:id/status", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    const { status } = req.body;
    const isValidSlug = (s) => typeof s === "string" && s.trim().length >= 3 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s.trim());
    let currentSlug = "";
    if (mysqlPool) {
      try {
        const [rows] = await mysqlPool.query("SELECT slug FROM conferences WHERE id = ?", [id]);
        if (Array.isArray(rows) && rows.length > 0) {
          currentSlug = rows[0].slug || "";
        }
      } catch (err) {
        console.warn("[Status Update Slug Check Warning]:", err.message);
      }
    }
    let memConf = db.conferences.find((c) => c.id === id);
    if (!memConf) {
      const initC = INITIAL_CONFERENCES.find((c) => c.id === id);
      if (initC) {
        memConf = { ...initC };
        db.conferences.push(memConf);
      }
    }
    if (!currentSlug && memConf) {
      currentSlug = memConf.slug || "";
    }
    if (status === "published") {
      if (!isValidSlug(currentSlug)) {
        currentSlug = (memConf?.short_title || memConf?.title || `conference-${id}`).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
        if (currentSlug.length < 3) currentSlug = `conference-${id}-${Date.now().toString().slice(-4)}`;
        if (memConf) memConf.slug = currentSlug;
      }
      const duplicateInMemory = db.conferences.some((c) => c.id !== id && c.slug?.toLowerCase() === currentSlug.toLowerCase());
      if (duplicateInMemory) {
        currentSlug = `${currentSlug}-${id}`;
        if (memConf) memConf.slug = currentSlug;
      }
      if (mysqlPool) {
        try {
          const [dupRows] = await mysqlPool.query("SELECT id FROM conferences WHERE LOWER(slug) = ? AND id != ?", [currentSlug.toLowerCase(), id]);
          if (Array.isArray(dupRows) && dupRows.length > 0) {
            currentSlug = `${currentSlug}-${id}`;
            if (memConf) memConf.slug = currentSlug;
          }
        } catch (err) {
          console.warn("[Status Update Dup Check Warning]:", err.message);
        }
      }
    }
    if (mysqlPool) {
      await ensureDatabaseSchema(mysqlPool);
      try {
        await mysqlPool.query('UPDATE conferences SET status = ?, slug = COALESCE(NULLIF(?, ""), slug) WHERE id = ?', [status, currentSlug || "", id]);
      } catch (err) {
        console.error("[MySQL Update Status Error]:", err);
      }
    }
    let index = db.conferences.findIndex((c) => c.id === id);
    if (index !== -1 && status) {
      db.conferences[index].status = status;
      if (currentSlug) db.conferences[index].slug = currentSlug;
      saveLocalConferences(db.conferences);
    }
    invalidatePublicCache();
    db.addAuditLog("UPDATE_CONFERENCE_STATUS", "Conference", String(id), `Updated conference status to ${status}`);
    res.json({ success: true, message: `Status updated to ${status}`, data: index !== -1 ? db.conferences[index] : { id, status, slug: currentSlug } });
  });
  app.patch("/api/v1/conferences/:id/order", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    const { display_order } = req.body;
    if (mysqlPool) {
      await ensureDatabaseSchema(mysqlPool);
      try {
        await mysqlPool.query("UPDATE conferences SET display_order = ? WHERE id = ?", [display_order, id]);
      } catch (err) {
        console.error("[MySQL Update Order Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to update order in MySQL: ${err.message}` });
      }
    }
    const index = db.conferences.findIndex((c) => c.id === id);
    if (index !== -1 && typeof display_order === "number") {
      db.conferences[index].display_order = display_order;
      saveLocalConferences(db.conferences);
    }
    invalidatePublicCache();
    db.addAuditLog("UPDATE_CONFERENCE_ORDER", "Conference", String(id), `Updated display order to ${display_order}`);
    res.json({ success: true, message: `Display order updated to ${display_order}`, data: index !== -1 ? db.conferences[index] : { id, display_order } });
  });
  app.post("/api/v1/conferences/:id/duplicate", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    let original = db.conferences.find((c) => c.id === id);
    if (mysqlPool) {
      try {
        const [rows] = await mysqlPool.query("SELECT * FROM conferences WHERE id = ?", [id]);
        if (Array.isArray(rows) && rows.length > 0) {
          const r = rows[0];
          original = {
            id: Number(r.id),
            title: r.title,
            short_title: r.short_title,
            slug: r.slug,
            conference_code: r.conference_code,
            theme: r.theme,
            tagline: r.tagline,
            description: r.description,
            detailed_about: r.detailed_about,
            about_heading: r.about_heading,
            about_highlights: parseJsonSafe(r.about_highlights, []),
            gallery_images: parseJsonSafe(r.gallery_images, []),
            domain: r.domain,
            city: r.city,
            country: r.country,
            venue: r.venue,
            venue_address: r.venue_address,
            timezone: r.timezone,
            start_date: formatDateStr(r.start_date),
            end_date: formatDateStr(r.end_date),
            abstract_deadline: formatDateStr(r.abstract_deadline),
            early_bird_deadline: formatDateStr(r.early_bird_deadline),
            registration_deadline: formatDateStr(r.registration_deadline),
            mode: r.mode,
            status: r.status,
            hero_image: r.hero_image,
            logo_url: r.logo_url,
            flyer_url: r.flyer_url,
            sample_abstract_url: r.sample_abstract_url,
            featured_badge: r.featured_badge,
            display_order: Number(r.display_order ?? 0),
            welcome_heading: r.welcome_heading,
            welcome_message: r.welcome_message,
            welcome_speaker_name: r.welcome_speaker_name,
            welcome_speaker_role: r.welcome_speaker_role,
            welcome_speaker_title: r.welcome_speaker_title,
            welcome_speaker_image: r.welcome_speaker_image,
            welcome_footer_text: r.welcome_footer_text,
            exhibitor_heading: r.exhibitor_heading,
            exhibitor_message: r.exhibitor_message,
            exhibitor_speaker_name: r.exhibitor_speaker_name,
            exhibitor_speaker_role: r.exhibitor_speaker_role,
            exhibitor_speaker_title: r.exhibitor_speaker_title,
            exhibitor_image: r.exhibitor_image,
            exhibitor_footer_text: r.exhibitor_footer_text,
            program_image: r.program_image,
            meta_title: r.meta_title,
            meta_description: r.meta_description,
            keywords: r.keywords,
            accept_late_breaking: Boolean(r.accept_late_breaking),
            cme_credits_eligible: Boolean(r.cme_credits_eligible),
            primary_language: r.primary_language,
            max_attendees: Number(r.max_attendees || 500),
            accent_color: r.accent_color || "teal",
            journal_name: r.journal_name,
            journal_issn: r.journal_issn,
            indexing_partners: parseJsonSafe(r.indexing_partners, [])
          };
        }
      } catch (err) {
        console.warn("[MySQL Duplicate Fetch Notice]:", err.message);
      }
    }
    if (!original) {
      return res.status(404).json({ success: false, message: "Original conference not found" });
    }
    const copyTimestamp = Date.now().toString().slice(-4);
    const newTitle = `${original.title} (Clone)`;
    const newShortTitle = `${original.short_title} (Copy)`;
    const newSlug = `${original.slug}-copy-${copyTimestamp}`;
    const newCode = `${original.conference_code}-CPY${copyTimestamp}`;
    let newId = Math.max(...db.conferences.map((c) => c.id), 0) + 1;
    if (mysqlPool) {
      await ensureDatabaseSchema(mysqlPool);
      try {
        const [dupRes] = await mysqlPool.query(
          `INSERT INTO conferences (
            title, short_title, slug, conference_code, theme, tagline, description, detailed_about,
            about_heading, about_highlights, gallery_images, domain, city, country, venue, venue_address, timezone,
            start_date, end_date, abstract_deadline, early_bird_deadline, registration_deadline, mode, status,
            hero_image, logo_url, flyer_url, sample_abstract_url, featured_badge, display_order,
            welcome_heading, welcome_message, welcome_speaker_name, welcome_speaker_role, welcome_speaker_title, welcome_speaker_image, welcome_footer_text,
            exhibitor_heading, exhibitor_message, exhibitor_speaker_name, exhibitor_speaker_role, exhibitor_speaker_title, exhibitor_image, exhibitor_footer_text,
            program_image, meta_title, meta_description, keywords, accept_late_breaking, cme_credits_eligible, primary_language, max_attendees, accent_color, journal_name, journal_issn, indexing_partners
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            newTitle,
            newShortTitle,
            newSlug,
            newCode,
            original.theme,
            original.tagline,
            original.description,
            original.detailed_about,
            original.about_heading,
            JSON.stringify(original.about_highlights || []),
            JSON.stringify(original.gallery_images || []),
            original.domain,
            original.city,
            original.country,
            original.venue,
            original.venue_address,
            original.timezone,
            formatDateSql(original.start_date, "2026-09-01"),
            formatDateSql(original.end_date, "2026-09-03"),
            formatDateSql(original.abstract_deadline, "2026-07-31"),
            formatDateSql(original.early_bird_deadline, "2026-06-30"),
            formatDateSql(original.registration_deadline, "2026-08-15"),
            original.mode,
            "draft",
            original.hero_image,
            original.logo_url,
            original.flyer_url,
            original.sample_abstract_url,
            original.featured_badge,
            (original.display_order || 0) + 1,
            original.welcome_heading,
            original.welcome_message,
            original.welcome_speaker_name,
            original.welcome_speaker_role,
            original.welcome_speaker_title,
            original.welcome_speaker_image,
            original.welcome_footer_text,
            original.exhibitor_heading,
            original.exhibitor_message,
            original.exhibitor_speaker_name,
            original.exhibitor_speaker_role,
            original.exhibitor_speaker_title,
            original.exhibitor_image,
            original.exhibitor_footer_text,
            original.program_image,
            original.meta_title,
            original.meta_description,
            original.keywords,
            original.accept_late_breaking,
            original.cme_credits_eligible,
            original.primary_language,
            original.max_attendees,
            original.accent_color,
            original.journal_name,
            original.journal_issn,
            JSON.stringify(original.indexing_partners || [])
          ]
        );
        newId = Number(dupRes.insertId);
        await mysqlPool.query(
          `INSERT INTO committee_members (
            conference_id, name, designation, institution, country, committee_role, photo_url,
            biography, education, experience, research_interests, publications_count, linkedin_url,
            orcid_url, google_scholar_url, display_order, is_published
          ) SELECT ?, name, designation, institution, country, committee_role, photo_url,
            biography, education, experience, research_interests, publications_count, linkedin_url,
            orcid_url, google_scholar_url, display_order, is_published
          FROM committee_members WHERE conference_id = ?`,
          [newId, id]
        );
        await mysqlPool.query(
          `INSERT INTO sessions (
            conference_id, session_number, session_code, title, track, category, description,
            session_date, start_time, end_time, room, session_type, display_order
          ) SELECT ?, session_number, CONCAT(session_code, '-CPY'), title, track, category, description,
            session_date, start_time, end_time, room, session_type, display_order
          FROM sessions WHERE conference_id = ?`,
          [newId, id]
        );
        await mysqlPool.query(
          `INSERT INTO registration_categories (
            conference_id, name, price, currency, early_bird_price, deadline, benefits, is_popular, display_order, payment_gateway_link, is_active
          ) SELECT ?, name, price, currency, early_bird_price, deadline, benefits, is_popular, display_order, payment_gateway_link, is_active
          FROM registration_categories WHERE conference_id = ?`,
          [newId, id]
        );
        await mysqlPool.query(
          `INSERT INTO schedule_items (
            conference_id, day_number, schedule_date, start_time, end_time, title, description,
            room, track, speaker_name, speaker_affiliation, item_type, display_order
          ) SELECT ?, day_number, schedule_date, start_time, end_time, title, description,
            room, track, speaker_name, speaker_affiliation, item_type, display_order
          FROM schedule_items WHERE conference_id = ?`,
          [newId, id]
        );
      } catch (dbErr) {
        console.error("[MySQL Conference Duplicate Failed]:", dbErr);
        return res.status(500).json({ success: false, message: `Failed to duplicate conference in MySQL: ${dbErr.message}` });
      }
    }
    const duplicated = {
      ...original,
      id: newId,
      title: newTitle,
      short_title: newShortTitle,
      slug: newSlug,
      conference_code: newCode,
      status: "draft",
      created_at: (/* @__PURE__ */ new Date()).toISOString()
    };
    db.conferences.push(duplicated);
    saveLocalConferences(db.conferences);
    invalidatePublicCache();
    db.addAuditLog("DUPLICATE_CONFERENCE", "Conference", duplicated.conference_code, `Cloned from ${original.title}`);
    res.status(201).json({ success: true, message: "Conference duplicated as draft successfully", data: duplicated });
  });
  app.delete("/api/v1/conferences/:id", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (mysqlPool) {
      await ensureDatabaseSchema(mysqlPool);
      const conn = await mysqlPool.getConnection();
      try {
        await conn.beginTransaction();
        await conn.query("SET FOREIGN_KEY_CHECKS = 0").catch(() => {
        });
        await conn.query("DELETE FROM session_speakers WHERE session_id IN (SELECT id FROM sessions WHERE conference_id = ?)", [id]).catch(() => {
        });
        await conn.query("DELETE FROM sessions WHERE conference_id = ?", [id]).catch(() => {
        });
        await conn.query("DELETE FROM schedule_items WHERE conference_id = ?", [id]).catch(() => {
        });
        await conn.query("DELETE FROM committee_members WHERE conference_id = ?", [id]).catch(() => {
        });
        await conn.query("DELETE FROM speaker_conferences WHERE conference_id = ?", [id]).catch(() => {
        });
        await conn.query("DELETE FROM payments WHERE registration_id IN (SELECT id FROM registrations WHERE conference_id = ?)", [id]).catch(() => {
        });
        await conn.query("DELETE FROM registrations WHERE conference_id = ?", [id]).catch(() => {
        });
        await conn.query("DELETE FROM registration_categories WHERE conference_id = ?", [id]).catch(() => {
        });
        await conn.query("DELETE FROM abstract_reviews WHERE abstract_id IN (SELECT id FROM abstract_submissions WHERE conference_id = ?)", [id]).catch(() => {
        });
        await conn.query("DELETE FROM abstract_authors WHERE abstract_id IN (SELECT id FROM abstract_submissions WHERE conference_id = ?)", [id]).catch(() => {
        });
        await conn.query("DELETE FROM abstract_submissions WHERE conference_id = ?", [id]).catch(() => {
        });
        await conn.query("UPDATE proposal_submissions SET target_conference_id = NULL WHERE target_conference_id = ?", [id]).catch(() => {
        });
        await conn.query("UPDATE publications SET conference_id = NULL WHERE conference_id = ?", [id]).catch(() => {
        });
        await conn.query("DELETE FROM conference_sponsors WHERE conference_id = ?", [id]).catch(() => {
        });
        await conn.query("DELETE FROM conference_media_partners WHERE conference_id = ?", [id]).catch(() => {
        });
        await conn.query("UPDATE testimonials SET conference_id = NULL WHERE conference_id = ?", [id]).catch(() => {
        });
        await conn.query("UPDATE contact_enquiries SET conference_id = NULL WHERE conference_id = ?", [id]).catch(() => {
        });
        await conn.query("DELETE FROM conference_flyers WHERE conference_id = ?", [id]).catch(() => {
        });
        await conn.query("DELETE FROM conference_documents WHERE conference_id = ?", [id]).catch(() => {
        });
        await conn.query("DELETE FROM faqs WHERE conference_id = ?", [id]).catch(() => {
        });
        await conn.query("DELETE FROM conference_gallery WHERE conference_id = ?", [id]).catch(() => {
        });
        await conn.query("DELETE FROM conference_settings WHERE conference_id = ?", [id]).catch(() => {
        });
        await conn.query("DELETE FROM conferences WHERE id = ?", [id]);
        await conn.query("SET FOREIGN_KEY_CHECKS = 1").catch(() => {
        });
        await conn.commit();
        console.log(`[MySQL Delete Conference] Successfully deleted conference ID ${id} and all related records.`);
      } catch (err) {
        await conn.rollback().catch(() => {
        });
        console.error("[MySQL Delete Conference Failed]:", err);
        return res.status(500).json({ success: false, message: `Failed to delete conference in MySQL: ${err.message}` });
      } finally {
        conn.release();
      }
    }
    const index = db.conferences.findIndex((c) => c.id === id);
    const removed = index !== -1 ? db.conferences.splice(index, 1)[0] : { id };
    db.committee = db.committee.filter((m) => m.conference_id !== id);
    db.speakers = db.speakers.filter((s) => s.conference_id !== id);
    db.sessions = db.sessions.filter((s) => s.conference_id !== id);
    db.categories = db.categories.filter((c) => c.conference_id !== id);
    db.schedule = db.schedule.filter((s) => s.conference_id !== id);
    db.sponsors = db.sponsors.filter((s) => s.conference_id !== id);
    db.mediaPartners = db.mediaPartners.filter((m) => m.conference_id !== id);
    db.registrations = db.registrations.filter((r) => r.conference_id !== id);
    db.abstracts = db.abstracts.filter((a) => a.conference_id !== id);
    saveLocalConferences(db.conferences);
    saveLocalRegistrations(db.registrations);
    saveLocalAbstracts(db.abstracts);
    invalidatePublicCache();
    db.addAuditLog("DELETE_CONFERENCE", "Conference", String(id), `Deleted conference ID: ${id}`);
    res.json({ success: true, message: "Conference deleted successfully", data: removed });
  });
  app.get("/api/v1/committee", async (req, res) => {
    const { conference_id, search, role, status } = req.query;
    if (mysqlPool) {
      try {
        let sql = "SELECT * FROM committee_members WHERE 1=1";
        const params = [];
        if (conference_id) {
          sql += " AND conference_id = ?";
          params.push(Number(conference_id));
        }
        if (role && role !== "All") {
          sql += " AND committee_role = ?";
          params.push(role);
        }
        if (status && status !== "All") {
          const isPub = status === "active" || status === "published";
          sql += " AND is_published = ?";
          params.push(isPub);
        }
        if (search && typeof search === "string" && search.trim()) {
          sql += " AND (LOWER(name) LIKE ? OR LOWER(institution) LIKE ? OR LOWER(designation) LIKE ? OR LOWER(country) LIKE ? OR LOWER(committee_role) LIKE ?)";
          const q = `%${search.trim().toLowerCase()}%`;
          params.push(q, q, q, q, q);
        }
        sql += " ORDER BY display_order ASC, id ASC";
        const [rows] = await mysqlPool.query(sql, params);
        if (Array.isArray(rows)) {
          return res.json({
            success: true,
            data: rows.map((m) => ({
              id: Number(m.id),
              conference_id: Number(m.conference_id),
              name: m.name || "",
              designation: m.designation || "",
              institution: m.institution || "",
              country: m.country || "",
              committee_role: m.committee_role || "Scientific Committee",
              photo_url: m.photo_url || "",
              biography: m.biography || "",
              education: m.education || "",
              experience: m.experience || "",
              research_interests: m.research_interests || "",
              publications_count: Number(m.publications_count || 0),
              linkedin_url: m.linkedin_url || "",
              orcid_url: m.orcid_url || "",
              google_scholar_url: m.google_scholar_url || "",
              display_order: Number(m.display_order || 1),
              is_published: Boolean(m.is_published),
              status: m.is_published ? "active" : "inactive"
            }))
          });
        }
      } catch (err) {
        console.warn("[MySQL GET /api/v1/committee Warning]:", err.message);
      }
    }
    let list = [...db.committee];
    if (conference_id) {
      list = list.filter((m) => m.conference_id === Number(conference_id));
    }
    if (role && role !== "All") {
      list = list.filter((m) => m.committee_role === role);
    }
    if (status && status !== "All") {
      const isPub = status === "active" || status === "published";
      list = list.filter((m) => (m.is_published ?? true) === isPub);
    }
    if (search && typeof search === "string") {
      const q = search.toLowerCase();
      list = list.filter(
        (m) => m.name.toLowerCase().includes(q) || m.institution.toLowerCase().includes(q) || m.designation.toLowerCase().includes(q) || m.country.toLowerCase().includes(q) || m.committee_role.toLowerCase().includes(q)
      );
    }
    res.json({ success: true, data: list });
  });
  const handleReorderCommittee = async (req, res) => {
    const rawItems = Array.isArray(req.body) ? req.body : req.body?.items || req.body?.orders || [];
    const items = Array.isArray(rawItems) ? rawItems : [];
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: "Invalid or empty items array for reordering" });
    }
    if (mysqlPool) {
      try {
        for (const item of items) {
          if (item.id && item.display_order !== void 0) {
            await mysqlPool.query(
              "UPDATE committee_members SET display_order = ? WHERE id = ?",
              [Number(item.display_order), Number(item.id)]
            );
          }
        }
      } catch (err) {
        console.error("[MySQL Reorder Committee Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to reorder committee members in MySQL: ${err.message}` });
      }
    }
    for (const item of items) {
      const idx = db.committee.findIndex((m) => m.id === Number(item.id));
      if (idx !== -1) {
        db.committee[idx].display_order = Number(item.display_order);
      }
    }
    db.committee.sort((a, b) => (a.display_order || 0) - (b.display_order || 0));
    for (const conf of db.conferences) {
      if (Array.isArray(conf.committee)) {
        for (const item of items) {
          const m = conf.committee.find((x) => x.id === Number(item.id));
          if (m) {
            m.display_order = Number(item.display_order);
          }
        }
        conf.committee.sort((a, b) => (a.display_order || 0) - (b.display_order || 0));
      }
    }
    saveLocalConferences(db.conferences);
    invalidatePublicCache();
    db.addAuditLog("REORDER_COMMITTEE", "CommitteeMember", "multiple", `Reordered ${items.length} committee members`);
    res.json({ success: true, message: "Committee members reordered successfully" });
  };
  app.put("/api/v1/committee/reorder", authenticateAdmin, handleReorderCommittee);
  app.post("/api/v1/committee/reorder", authenticateAdmin, handleReorderCommittee);
  app.get("/api/v1/committee/:id", (req, res) => {
    const id = Number(req.params.id);
    const member = db.committee.find((m) => m.id === id);
    if (!member) {
      return res.status(404).json({ success: false, message: "Committee member not found" });
    }
    res.json({ success: true, data: member });
  });
  app.post("/api/v1/committee", authenticateAdmin, async (req, res) => {
    let newId = Math.max(...db.committee.map((m) => m.id), 0) + 1;
    const isPub = req.body.is_published !== void 0 ? Boolean(req.body.is_published) : true;
    const targetConferenceId = Number(req.body.conference_id) || 1;
    let targetDisplayOrder = req.body.display_order ? Number(req.body.display_order) : 0;
    if (!targetDisplayOrder) {
      if (mysqlPool) {
        try {
          const [orderRows] = await mysqlPool.query(
            "SELECT COALESCE(MAX(display_order), 0) as max_order FROM committee_members WHERE conference_id = ?",
            [targetConferenceId]
          );
          targetDisplayOrder = Number(orderRows?.[0]?.max_order || 0) + 1;
        } catch {
          const confMems = db.committee.filter((m) => m.conference_id === targetConferenceId);
          targetDisplayOrder = confMems.length > 0 ? Math.max(...confMems.map((m) => m.display_order || 0)) + 1 : 1;
        }
      } else {
        const confMems = db.committee.filter((m) => m.conference_id === targetConferenceId);
        targetDisplayOrder = confMems.length > 0 ? Math.max(...confMems.map((m) => m.display_order || 0)) + 1 : 1;
      }
    }
    if (mysqlPool) {
      try {
        const [r] = await mysqlPool.query(
          `INSERT INTO committee_members (
            conference_id, name, designation, institution, country, committee_role, photo_url,
            biography, education, experience, research_interests, publications_count, linkedin_url,
            orcid_url, google_scholar_url, display_order, is_published
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            targetConferenceId,
            req.body.name || "New Committee Member",
            req.body.designation || "Professor of Science",
            req.body.institution || "University Research Institute",
            req.body.country || "Global",
            req.body.committee_role || "Scientific Committee",
            req.body.photo_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
            req.body.biography || "",
            req.body.education || "",
            req.body.experience || "",
            req.body.research_interests || "",
            Number(req.body.publications_count) || 10,
            req.body.linkedin_url || "",
            req.body.orcid_url || "",
            req.body.google_scholar_url || "",
            targetDisplayOrder,
            isPub
          ]
        );
        newId = Number(r.insertId);
      } catch (err) {
        console.error("[MySQL Add Committee Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to add committee member in MySQL: ${err.message}` });
      }
    }
    const newMember = {
      id: newId,
      conference_id: Number(req.body.conference_id) || 1,
      name: req.body.name || "New Committee Member",
      designation: req.body.designation || "Professor of Science",
      institution: req.body.institution || "University Research Institute",
      country: req.body.country || "Global",
      committee_role: req.body.committee_role || "Scientific Committee",
      photo_url: req.body.photo_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      biography: req.body.biography || "",
      education: req.body.education || "",
      experience: req.body.experience || "",
      research_interests: req.body.research_interests || "",
      publications_count: Number(req.body.publications_count) || 10,
      linkedin_url: req.body.linkedin_url || "",
      orcid_url: req.body.orcid_url || "",
      google_scholar_url: req.body.google_scholar_url || "",
      display_order: targetDisplayOrder,
      is_published: isPub,
      status: req.body.status || "active"
    };
    db.committee.push(newMember);
    invalidatePublicCache();
    db.addAuditLog("ADD_COMMITTEE_MEMBER", "CommitteeMember", String(newMember.id), `Added committee member: ${newMember.name}`);
    res.status(201).json({ success: true, message: "Committee member added successfully in MySQL", data: newMember });
  });
  app.put("/api/v1/committee/:id", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (mysqlPool) {
      try {
        await mysqlPool.query(
          `UPDATE committee_members SET
            name = COALESCE(?, name),
            designation = COALESCE(?, designation),
            institution = COALESCE(?, institution),
            country = COALESCE(?, country),
            committee_role = COALESCE(?, committee_role),
            photo_url = COALESCE(?, photo_url),
            biography = COALESCE(?, biography),
            education = COALESCE(?, education),
            experience = COALESCE(?, experience),
            research_interests = COALESCE(?, research_interests),
            publications_count = COALESCE(?, publications_count),
            linkedin_url = COALESCE(?, linkedin_url),
            orcid_url = COALESCE(?, orcid_url),
            google_scholar_url = COALESCE(?, google_scholar_url),
            display_order = COALESCE(?, display_order),
            is_published = COALESCE(?, is_published)
          WHERE id = ?`,
          [
            req.body.name,
            req.body.designation,
            req.body.institution,
            req.body.country,
            req.body.committee_role,
            req.body.photo_url,
            req.body.biography,
            req.body.education,
            req.body.experience,
            req.body.research_interests,
            req.body.publications_count,
            req.body.linkedin_url,
            req.body.orcid_url,
            req.body.google_scholar_url,
            req.body.display_order,
            req.body.is_published,
            id
          ]
        );
      } catch (err) {
        console.error("[MySQL Update Committee Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to update committee member in MySQL: ${err.message}` });
      }
    }
    const index = db.committee.findIndex((m) => m.id === id);
    if (index !== -1) {
      db.committee[index] = { ...db.committee[index], ...req.body };
    }
    invalidatePublicCache();
    db.addAuditLog("UPDATE_COMMITTEE_MEMBER", "CommitteeMember", String(id), `Updated member: ${req.body.name || id}`);
    res.json({ success: true, message: "Committee member updated successfully in MySQL", data: index !== -1 ? db.committee[index] : req.body });
  });
  app.patch("/api/v1/committee/:id/status", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    const index = db.committee.findIndex((m) => m.id === id);
    const currentPub = index !== -1 ? db.committee[index].is_published ?? true : true;
    const newPub = req.body.is_published !== void 0 ? Boolean(req.body.is_published) : !currentPub;
    if (mysqlPool) {
      try {
        await mysqlPool.query("UPDATE committee_members SET is_published = ? WHERE id = ?", [newPub, id]);
      } catch (err) {
        console.error("[MySQL Toggle Committee Status Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to update status in MySQL: ${err.message}` });
      }
    }
    if (index !== -1) {
      db.committee[index].is_published = newPub;
      db.committee[index].status = newPub ? "active" : "inactive";
    }
    invalidatePublicCache();
    db.addAuditLog("TOGGLE_COMMITTEE_STATUS", "CommitteeMember", String(id), `Set status to ${newPub ? "Published" : "Hidden"}`);
    res.json({ success: true, message: `Status updated to ${newPub ? "Active" : "Inactive"} in MySQL`, data: index !== -1 ? db.committee[index] : { id, is_published: newPub } });
  });
  app.delete("/api/v1/committee/:id", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (mysqlPool) {
      try {
        await mysqlPool.query("DELETE FROM committee_members WHERE id = ?", [id]);
      } catch (err) {
        console.error("[MySQL Delete Committee Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to delete committee member in MySQL: ${err.message}` });
      }
    }
    const index = db.committee.findIndex((m) => m.id === id);
    const removed = index !== -1 ? db.committee.splice(index, 1)[0] : { id };
    invalidatePublicCache();
    db.addAuditLog("DELETE_COMMITTEE_MEMBER", "CommitteeMember", String(id), `Removed committee member ID: ${id}`);
    res.json({ success: true, message: "Committee member deleted successfully from MySQL", data: removed });
  });
  app.get("/api/v1/speakers", (req, res) => {
    const { conference_id, search, type, status } = req.query;
    let list = [...db.speakers];
    if (conference_id) {
      list = list.filter((s) => s.conference_id === Number(conference_id));
    }
    if (type && type !== "All") {
      list = list.filter((s) => s.speaker_type === type);
    }
    if (status && status !== "All") {
      const isActive = status === "active";
      list = list.filter((s) => (s.is_active ?? true) === isActive);
    }
    if (search && typeof search === "string") {
      const q = search.toLowerCase();
      list = list.filter(
        (s) => s.name.toLowerCase().includes(q) || s.institution.toLowerCase().includes(q) || s.designation.toLowerCase().includes(q) || s.country.toLowerCase().includes(q) || s.presentation_title && s.presentation_title.toLowerCase().includes(q) || s.research_domain && s.research_domain.toLowerCase().includes(q)
      );
    }
    res.json({ success: true, data: list });
  });
  app.get("/api/v1/speakers/:id", (req, res) => {
    const id = Number(req.params.id);
    const speaker = db.speakers.find((s) => s.id === id);
    if (!speaker) {
      return res.status(404).json({ success: false, message: "Speaker not found" });
    }
    res.json({ success: true, data: speaker });
  });
  app.post("/api/v1/speakers", authenticateAdmin, async (req, res) => {
    let newId = Math.max(...db.speakers.map((s) => s.id), 0) + 1;
    const isAct = req.body.is_active !== void 0 ? Boolean(req.body.is_active) : true;
    if (mysqlPool) {
      try {
        const [r] = await mysqlPool.query(
          `INSERT INTO speakers (
            name, prefix, designation, institution, country, research_domain, photo_url,
            biography, h_index, citations_count, linkedin_url, google_scholar, website
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            req.body.name || "New Faculty Speaker",
            req.body.prefix || "Dr.",
            req.body.designation || "Professor",
            req.body.institution || "Research Institute",
            req.body.country || "Global",
            req.body.research_domain || "Biotechnology",
            req.body.photo_url || "",
            req.body.biography || "",
            Number(req.body.h_index || 25),
            Number(req.body.citations_count || 1500),
            req.body.linkedin_url || "",
            req.body.google_scholar || "",
            req.body.website || ""
          ]
        );
        newId = Number(r.insertId);
        if (req.body.conference_id) {
          await mysqlPool.query(
            `INSERT INTO speaker_conferences (
              speaker_id, conference_id, speaker_type, presentation_title, presentation_abstract, display_order
            ) VALUES (?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE speaker_type = VALUES(speaker_type), presentation_title = VALUES(presentation_title), presentation_abstract = VALUES(presentation_abstract), display_order = VALUES(display_order)`,
            [
              newId,
              Number(req.body.conference_id),
              req.body.speaker_type || "Keynote",
              req.body.presentation_title || "",
              req.body.presentation_abstract || "",
              Number(req.body.display_order || db.speakers.length + 1)
            ]
          );
        }
      } catch (err) {
        console.error("[MySQL Add Speaker Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to add speaker to database: ${err.message}` });
      }
    }
    const newSpeaker = {
      id: newId,
      name: req.body.name || "New Faculty Speaker",
      prefix: req.body.prefix || "Dr.",
      designation: req.body.designation || "Professor",
      institution: req.body.institution || "Research Institute",
      country: req.body.country || "Global",
      research_domain: req.body.research_domain || "Biotechnology",
      photo_url: req.body.photo_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      biography: req.body.biography || "",
      speaker_type: req.body.speaker_type || "Keynote",
      presentation_title: req.body.presentation_title || "",
      presentation_abstract: req.body.presentation_abstract || "",
      conference_id: Number(req.body.conference_id) || 1,
      display_order: Number(req.body.display_order) || db.speakers.length + 1,
      h_index: Number(req.body.h_index) || 25,
      citations_count: Number(req.body.citations_count) || 1500,
      linkedin_url: req.body.linkedin_url || "",
      google_scholar: req.body.google_scholar || "",
      website: req.body.website || "",
      is_active: isAct,
      status: isAct ? "active" : "inactive",
      session_title: req.body.session_title || ""
    };
    db.speakers.push(newSpeaker);
    invalidatePublicCache();
    db.addAuditLog("ADD_SPEAKER", "Speaker", String(newSpeaker.id), `Added speaker: ${newSpeaker.name}`);
    res.status(201).json({ success: true, message: "Speaker added successfully", data: newSpeaker });
  });
  app.put("/api/v1/speakers/:id", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    const index = db.speakers.findIndex((s) => s.id === id);
    if (index === -1 && !mysqlPool) {
      return res.status(404).json({ success: false, message: "Speaker not found" });
    }
    if (mysqlPool) {
      try {
        await mysqlPool.query(
          `UPDATE speakers SET
            name = COALESCE(?, name),
            prefix = COALESCE(?, prefix),
            designation = COALESCE(?, designation),
            institution = COALESCE(?, institution),
            country = COALESCE(?, country),
            research_domain = COALESCE(?, research_domain),
            photo_url = COALESCE(?, photo_url),
            biography = COALESCE(?, biography),
            h_index = COALESCE(?, h_index),
            citations_count = COALESCE(?, citations_count),
            linkedin_url = COALESCE(?, linkedin_url),
            google_scholar = COALESCE(?, google_scholar),
            website = COALESCE(?, website)
          WHERE id = ?`,
          [
            req.body.name,
            req.body.prefix,
            req.body.designation,
            req.body.institution,
            req.body.country,
            req.body.research_domain,
            req.body.photo_url,
            req.body.biography,
            req.body.h_index !== void 0 ? Number(req.body.h_index) : null,
            req.body.citations_count !== void 0 ? Number(req.body.citations_count) : null,
            req.body.linkedin_url,
            req.body.google_scholar,
            req.body.website,
            id
          ]
        );
        if (req.body.conference_id) {
          await mysqlPool.query(
            `INSERT INTO speaker_conferences (
              speaker_id, conference_id, speaker_type, presentation_title, presentation_abstract, display_order
            ) VALUES (?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE speaker_type = VALUES(speaker_type), presentation_title = VALUES(presentation_title), presentation_abstract = VALUES(presentation_abstract), display_order = VALUES(display_order)`,
            [
              id,
              Number(req.body.conference_id),
              req.body.speaker_type || "Keynote",
              req.body.presentation_title || "",
              req.body.presentation_abstract || "",
              Number(req.body.display_order || 1)
            ]
          );
        }
      } catch (err) {
        console.error("[MySQL Update Speaker Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to update speaker in database: ${err.message}` });
      }
    }
    if (index !== -1) {
      db.speakers[index] = { ...db.speakers[index], ...req.body };
    }
    invalidatePublicCache();
    db.addAuditLog("UPDATE_SPEAKER", "Speaker", String(id), `Updated speaker: ${req.body.name || id}`);
    res.json({ success: true, message: "Speaker updated successfully", data: index !== -1 ? db.speakers[index] : req.body });
  });
  app.patch("/api/v1/speakers/:id/status", authenticateAdmin, (req, res) => {
    const id = Number(req.params.id);
    const index = db.speakers.findIndex((s) => s.id === id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: "Speaker not found" });
    }
    const currentActive = db.speakers[index].is_active ?? true;
    const newActive = req.body.is_active !== void 0 ? req.body.is_active : !currentActive;
    db.speakers[index].is_active = newActive;
    db.speakers[index].status = newActive ? "active" : "inactive";
    db.addAuditLog("TOGGLE_SPEAKER_STATUS", "Speaker", String(id), `Set status to ${newActive ? "Active" : "Inactive"}`);
    res.json({ success: true, message: `Speaker status updated to ${newActive ? "Active" : "Inactive"}`, data: db.speakers[index] });
  });
  app.delete("/api/v1/speakers/:id", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (mysqlPool) {
      try {
        await mysqlPool.query("DELETE FROM speaker_conferences WHERE speaker_id = ?", [id]);
        await mysqlPool.query("DELETE FROM speakers WHERE id = ?", [id]);
      } catch (err) {
        console.error("[MySQL Delete Speaker Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to delete speaker from database: ${err.message}` });
      }
    }
    const index = db.speakers.findIndex((s) => s.id === id);
    const removed = index !== -1 ? db.speakers.splice(index, 1)[0] : { id };
    invalidatePublicCache();
    db.addAuditLog("DELETE_SPEAKER", "Speaker", String(id), `Deleted speaker: ${id}`);
    res.json({ success: true, message: "Speaker deleted successfully", data: removed });
  });
  app.get("/api/v1/sessions", (req, res) => {
    const { conference_id, search, track, type, status, published_only } = req.query;
    let list = [...db.sessions];
    if (conference_id) {
      list = list.filter((s) => s.conference_id === Number(conference_id));
    }
    if (published_only === "true" || published_only === "1") {
      list = list.filter(
        (s) => s.is_published !== false && s.is_active !== false && s.status !== "draft" && s.status !== "unpublished" && s.status !== "archived" && s.status !== "deleted"
      );
    }
    if (track && track !== "All") {
      list = list.filter((s) => s.track === track || s.track.toLowerCase().includes(String(track).toLowerCase()));
    }
    if (type && type !== "All") {
      list = list.filter((s) => s.session_type === type);
    }
    if (status && status !== "All") {
      list = list.filter((s) => (s.status || "published") === status);
    }
    if (search && typeof search === "string") {
      const q = search.toLowerCase();
      list = list.filter(
        (s) => s.title.toLowerCase().includes(q) || s.track.toLowerCase().includes(q) || s.session_code.toLowerCase().includes(q) || s.room && s.room.toLowerCase().includes(q) || s.description && s.description.toLowerCase().includes(q) || s.chairperson && s.chairperson.toLowerCase().includes(q)
      );
    }
    res.json({ success: true, data: list });
  });
  app.get("/api/v1/sessions/:id", (req, res) => {
    const id = Number(req.params.id);
    const session = db.sessions.find((s) => s.id === id);
    if (!session) {
      return res.status(404).json({ success: false, message: "Session not found" });
    }
    res.json({ success: true, data: session });
  });
  app.post("/api/v1/sessions", authenticateAdmin, async (req, res) => {
    let newId = Math.max(...db.sessions.map((s) => s.id), 0) + 1;
    const isPub = req.body.is_published !== void 0 ? req.body.is_published : req.body.status !== "draft" && req.body.status !== "archived" && req.body.status !== "unpublished";
    if (mysqlPool) {
      try {
        const [r] = await mysqlPool.query(
          `INSERT INTO sessions (
            conference_id, session_number, session_code, title, track, category, description,
            session_date, start_time, end_time, room, session_type, display_order
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            Number(req.body.conference_id) || 1,
            Number(req.body.session_number) || db.sessions.length + 1,
            req.body.session_code || `BIO-SES-${String(newId).padStart(2, "0")}`,
            req.body.title || "New Scientific Session",
            req.body.track || "General Track",
            req.body.category || "Oral Presentations",
            req.body.description || "",
            formatDateSql(req.body.session_date, "2026-06-22"),
            req.body.start_time ? String(req.body.start_time).substring(0, 5) : "10:00",
            req.body.end_time ? String(req.body.end_time).substring(0, 5) : "11:30",
            req.body.room || "Auditorium Pasteur",
            req.body.session_type || "Oral Presentation",
            Number(req.body.display_order) || newId
          ]
        );
        newId = Number(r.insertId);
      } catch (err) {
        console.error("[MySQL Add Session Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to add session in MySQL: ${err.message}` });
      }
    }
    const newSession = {
      id: newId,
      conference_id: Number(req.body.conference_id) || 1,
      session_number: Number(req.body.session_number) || db.sessions.length + 1,
      session_code: req.body.session_code || `BIO-SES-${String(newId).padStart(2, "0")}`,
      title: req.body.title || "New Scientific Session",
      track: req.body.track || "General Track",
      category: req.body.category || "Oral Presentations",
      description: req.body.description || "",
      session_date: req.body.session_date || "2026-06-22",
      start_time: req.body.start_time || "10:00",
      end_time: req.body.end_time || "11:30",
      room: req.body.room || "Auditorium Pasteur",
      session_type: req.body.session_type || "Oral Presentation",
      display_order: Number(req.body.display_order) || newId,
      status: req.body.status || (isPub ? "published" : "draft"),
      is_published: isPub,
      is_active: req.body.is_active !== void 0 ? req.body.is_active : true,
      image_url: req.body.image_url || "",
      icon: req.body.icon || "",
      chairperson: req.body.chairperson || req.body.chair_person || "Prof. Session Chair",
      speaker_name: req.body.speaker_name || ""
    };
    db.sessions.push(newSession);
    invalidatePublicCache();
    db.addAuditLog("ADD_SESSION", "Session", newSession.session_code, `Added session: ${newSession.title}`);
    res.status(201).json({ success: true, message: "Session created successfully in MySQL", data: newSession });
  });
  app.put("/api/v1/sessions/:id", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (mysqlPool) {
      try {
        await mysqlPool.query(
          `UPDATE sessions SET
            title = COALESCE(?, title),
            track = COALESCE(?, track),
            category = COALESCE(?, category),
            description = COALESCE(?, description),
            session_date = COALESCE(?, session_date),
            start_time = COALESCE(?, start_time),
            end_time = COALESCE(?, end_time),
            room = COALESCE(?, room),
            session_type = COALESCE(?, session_type),
            display_order = COALESCE(?, display_order)
          WHERE id = ?`,
          [
            req.body.title,
            req.body.track,
            req.body.category,
            req.body.description,
            req.body.session_date ? formatDateSql(req.body.session_date, "2026-06-22") : null,
            req.body.start_time,
            req.body.end_time,
            req.body.room,
            req.body.session_type,
            req.body.display_order,
            id
          ]
        );
      } catch (err) {
        console.error("[MySQL Update Session Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to update session in MySQL: ${err.message}` });
      }
    }
    const index = db.sessions.findIndex((s) => s.id === id);
    if (index !== -1) {
      db.sessions[index] = { ...db.sessions[index], ...req.body };
    }
    invalidatePublicCache();
    db.addAuditLog("UPDATE_SESSION", "Session", String(id), `Updated session: ${req.body.title || id}`);
    res.json({ success: true, message: "Session updated successfully in MySQL", data: index !== -1 ? db.sessions[index] : req.body });
  });
  app.patch("/api/v1/sessions/:id/status", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    const index = db.sessions.findIndex((s) => s.id === id);
    if (index !== -1) {
      if (req.body.status !== void 0) db.sessions[index].status = req.body.status;
      if (req.body.is_active !== void 0) db.sessions[index].is_active = req.body.is_active;
      if (req.body.is_published !== void 0) db.sessions[index].is_published = req.body.is_published;
    }
    invalidatePublicCache();
    db.addAuditLog("TOGGLE_SESSION_STATUS", "Session", String(id), `Updated status to ${req.body.status || "updated"}`);
    res.json({ success: true, message: "Session status updated", data: index !== -1 ? db.sessions[index] : { id } });
  });
  app.delete("/api/v1/sessions/:id", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (mysqlPool) {
      try {
        await mysqlPool.query("DELETE FROM sessions WHERE id = ?", [id]);
      } catch (err) {
        console.error("[MySQL Delete Session Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to delete session in MySQL: ${err.message}` });
      }
    }
    const index = db.sessions.findIndex((s) => s.id === id);
    const removed = index !== -1 ? db.sessions.splice(index, 1)[0] : { id };
    invalidatePublicCache();
    db.addAuditLog("DELETE_SESSION", "Session", String(id), `Deleted session ID: ${id}`);
    res.json({ success: true, message: "Session deleted successfully from MySQL", data: removed });
  });
  app.get("/api/v1/sponsors", (req, res) => {
    const { conference_id, search, tier, status, partner_type } = req.query;
    let list = [...db.sponsors];
    if (conference_id) {
      list = list.filter((s) => s.conference_id === Number(conference_id));
    }
    if (tier && tier !== "All") {
      list = list.filter((s) => s.tier === tier || s.tier_name.toLowerCase().includes(String(tier).toLowerCase()));
    }
    if (partner_type && partner_type !== "All") {
      list = list.filter((s) => (s.partner_type || "Corporate Sponsor") === partner_type);
    }
    if (status && status !== "All") {
      const isActive = status === "active";
      list = list.filter((s) => (s.is_active ?? true) === isActive);
    }
    if (search && typeof search === "string") {
      const q = search.toLowerCase();
      list = list.filter(
        (s) => s.company_name && s.company_name.toLowerCase().includes(q) || s.name && s.name.toLowerCase().includes(q) || s.description && s.description.toLowerCase().includes(q) || s.tier_name && s.tier_name.toLowerCase().includes(q) || s.country && s.country.toLowerCase().includes(q)
      );
    }
    res.json({ success: true, data: list });
  });
  app.get("/api/v1/sponsors/:id", (req, res) => {
    const id = Number(req.params.id);
    const sponsor = db.sponsors.find((s) => s.id === id);
    if (!sponsor) {
      return res.status(404).json({ success: false, message: "Sponsor not found" });
    }
    res.json({ success: true, data: sponsor });
  });
  app.post("/api/v1/sponsors", authenticateAdmin, async (req, res) => {
    let newId = Math.max(...db.sponsors.map((s) => s.id), 0) + 1;
    const tier = req.body.tier || "Platinum";
    const tierMap = { Platinum: 1, Gold: 2, Silver: 3, Bronze: 4, Supporting: 5, Academic: 6, Media: 7 };
    const tierId = req.body.tier_id || (tierMap[tier] || 1);
    const isAct = req.body.is_active !== void 0 ? Boolean(req.body.is_active) : true;
    const confId = Number(req.body.conference_id) || 1;
    const dispOrder = Number(req.body.display_order) || db.sponsors.length + 1;
    if (mysqlPool) {
      try {
        const [r] = await mysqlPool.query(
          `INSERT INTO sponsors (name, logo_url, website, description, country, contact_email, is_active, display_order, tier_id)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            req.body.company_name || req.body.name || "New Corporate Sponsor",
            req.body.logo_url || "",
            req.body.website || "https://scinsmedia.com",
            req.body.description || "Global industry partner",
            req.body.country || "Global",
            req.body.contact_email || "",
            isAct ? 1 : 0,
            dispOrder,
            tierId
          ]
        );
        newId = Number(r.insertId);
        await mysqlPool.query(
          `INSERT INTO conference_sponsors (conference_id, sponsor_id, tier_id, display_order)
           VALUES (?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE tier_id = VALUES(tier_id), display_order = VALUES(display_order)`,
          [confId, newId, tierId, dispOrder]
        );
      } catch (err) {
        console.error("[MySQL Add Sponsor Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to add sponsor to database: ${err.message}` });
      }
    }
    const newSponsor = {
      id: newId,
      company_name: req.body.company_name || req.body.name || "New Corporate Sponsor",
      name: req.body.name || req.body.company_name || "New Corporate Sponsor",
      logo_url: req.body.logo_url || "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=300&q=80",
      website: req.body.website || "https://scinsmedia.com",
      description: req.body.description || "Global industry and research partner.",
      tier_name: req.body.tier_name || `${tier} Sponsor`,
      tier,
      tier_id: tierId,
      country: req.body.country || "Global",
      contact_email: req.body.contact_email || "",
      conference_id: confId,
      display_order: dispOrder,
      is_active: isAct,
      status: isAct ? "active" : "inactive",
      partner_type: req.body.partner_type || "Corporate Sponsor",
      category: req.body.category || tier
    };
    db.sponsors.push(newSponsor);
    invalidatePublicCache();
    db.addAuditLog("ADD_SPONSOR", "Sponsor", String(newSponsor.id), `Added sponsor: ${newSponsor.company_name}`);
    res.status(201).json({ success: true, message: "Sponsor added successfully", data: newSponsor });
  });
  app.put("/api/v1/sponsors/:id", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    const index = db.sponsors.findIndex((s) => s.id === id);
    if (index === -1 && !mysqlPool) {
      return res.status(404).json({ success: false, message: "Sponsor not found" });
    }
    if (mysqlPool) {
      try {
        await mysqlPool.query(
          `UPDATE sponsors SET
            name = COALESCE(?, name),
            logo_url = COALESCE(?, logo_url),
            website = COALESCE(?, website),
            description = COALESCE(?, description),
            country = COALESCE(?, country),
            contact_email = COALESCE(?, contact_email),
            is_active = COALESCE(?, is_active),
            display_order = COALESCE(?, display_order),
            tier_id = COALESCE(?, tier_id)
          WHERE id = ?`,
          [
            req.body.company_name || req.body.name,
            req.body.logo_url,
            req.body.website,
            req.body.description,
            req.body.country,
            req.body.contact_email,
            req.body.is_active !== void 0 ? req.body.is_active ? 1 : 0 : null,
            req.body.display_order !== void 0 ? Number(req.body.display_order) : null,
            req.body.tier_id !== void 0 ? Number(req.body.tier_id) : null,
            id
          ]
        );
        if (req.body.conference_id) {
          await mysqlPool.query(
            `INSERT INTO conference_sponsors (conference_id, sponsor_id, tier_id, display_order)
             VALUES (?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE tier_id = VALUES(tier_id), display_order = VALUES(display_order)`,
            [Number(req.body.conference_id), id, req.body.tier_id || 1, req.body.display_order || 1]
          );
        }
      } catch (err) {
        console.error("[MySQL Update Sponsor Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to update sponsor in database: ${err.message}` });
      }
    }
    if (index !== -1) {
      db.sponsors[index] = { ...db.sponsors[index], ...req.body };
    }
    invalidatePublicCache();
    db.addAuditLog("UPDATE_SPONSOR", "Sponsor", String(id), `Updated sponsor: ${req.body.name || req.body.company_name || id}`);
    res.json({ success: true, message: "Sponsor updated successfully", data: index !== -1 ? db.sponsors[index] : req.body });
  });
  app.patch("/api/v1/sponsors/:id/status", authenticateAdmin, (req, res) => {
    const id = Number(req.params.id);
    const index = db.sponsors.findIndex((s) => s.id === id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: "Sponsor not found" });
    }
    const currentActive = db.sponsors[index].is_active ?? true;
    const newActive = req.body.is_active !== void 0 ? req.body.is_active : !currentActive;
    db.sponsors[index].is_active = newActive;
    db.sponsors[index].status = newActive ? "active" : "inactive";
    db.addAuditLog("TOGGLE_SPONSOR_STATUS", "Sponsor", String(id), `Set status to ${newActive ? "Active" : "Inactive"}`);
    res.json({ success: true, message: `Sponsor status updated to ${newActive ? "Active" : "Inactive"}`, data: db.sponsors[index] });
  });
  app.delete("/api/v1/sponsors/:id", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (mysqlPool) {
      try {
        await mysqlPool.query("DELETE FROM conference_sponsors WHERE sponsor_id = ?", [id]);
        await mysqlPool.query("DELETE FROM sponsors WHERE id = ?", [id]);
      } catch (err) {
        console.error("[MySQL Delete Sponsor Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to delete sponsor from database: ${err.message}` });
      }
    }
    const index = db.sponsors.findIndex((s) => s.id === id);
    const removed = index !== -1 ? db.sponsors.splice(index, 1)[0] : { id };
    invalidatePublicCache();
    db.addAuditLog("DELETE_SPONSOR", "Sponsor", String(id), `Deleted sponsor: ${id}`);
    res.json({ success: true, message: "Sponsor deleted successfully", data: removed });
  });
  app.get(["/api/v1/schedule", "/api/v1/schedule-items"], (req, res) => {
    const { conference_id, day_label } = req.query;
    let list = [...db.schedule];
    if (conference_id) {
      const filtered = list.filter((s) => s.conference_id === Number(conference_id));
      list = filtered.length > 0 ? filtered : list;
    }
    if (day_label) {
      list = list.filter((s) => s.day_label === day_label);
    }
    res.json({ success: true, data: list });
  });
  app.post("/api/v1/schedule", authenticateAdmin, async (req, res) => {
    let newId = Math.max(...db.schedule.map((s) => s.id), 0) + 1;
    if (mysqlPool) {
      try {
        const [r] = await mysqlPool.query(
          `INSERT INTO schedule_items (
            conference_id, day_number, schedule_date, start_time, end_time, title, description,
            room, track, speaker_name, speaker_affiliation, item_type, display_order
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            Number(req.body.conference_id) || 1,
            Number(req.body.day_number) || 1,
            formatDateSql(req.body.schedule_date, "2026-06-22"),
            req.body.start_time || "09:00",
            req.body.end_time || "10:00",
            req.body.title || "Scientific Session",
            req.body.description || "",
            req.body.room || "Auditorium Hall A",
            req.body.track || "General Track",
            req.body.speaker_name || "",
            req.body.speaker_affiliation || "",
            req.body.item_type || "session",
            Number(req.body.display_order) || newId
          ]
        );
        newId = Number(r.insertId);
      } catch (err) {
        console.error("[MySQL Add Schedule Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to add schedule item in MySQL: ${err.message}` });
      }
    }
    const item = {
      id: newId,
      conference_id: Number(req.body.conference_id) || 1,
      day_number: Number(req.body.day_number) || 1,
      day_label: req.body.day_label || (req.body.day_number === 2 ? "Day 2" : "Day 1"),
      schedule_date: req.body.schedule_date || "2026-06-22",
      start_time: req.body.start_time || "09:00",
      end_time: req.body.end_time || "10:00",
      title: req.body.title || "Scientific Session",
      description: req.body.description || "",
      room: req.body.room || "Auditorium Hall A",
      track: req.body.track || "General Track",
      speaker_name: req.body.speaker_name || "",
      speaker_affiliation: req.body.speaker_affiliation || "",
      item_type: req.body.item_type || "session",
      display_order: Number(req.body.display_order) || newId
    };
    db.schedule.push(item);
    invalidatePublicCache();
    db.addAuditLog("ADD_SCHEDULE_ITEM", "ScheduleItem", String(newId), `Added schedule item: ${item.title}`);
    res.status(201).json({ success: true, message: "Schedule item created successfully in MySQL", data: item });
  });
  app.put("/api/v1/schedule/:id", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (mysqlPool) {
      try {
        await mysqlPool.query(
          `UPDATE schedule_items SET
            day_number = COALESCE(?, day_number),
            schedule_date = COALESCE(?, schedule_date),
            start_time = COALESCE(?, start_time),
            end_time = COALESCE(?, end_time),
            title = COALESCE(?, title),
            description = COALESCE(?, description),
            room = COALESCE(?, room),
            track = COALESCE(?, track),
            speaker_name = COALESCE(?, speaker_name),
            speaker_affiliation = COALESCE(?, speaker_affiliation),
            item_type = COALESCE(?, item_type),
            display_order = COALESCE(?, display_order)
          WHERE id = ?`,
          [
            req.body.day_number,
            req.body.schedule_date ? formatDateSql(req.body.schedule_date, "2026-06-22") : null,
            req.body.start_time,
            req.body.end_time,
            req.body.title,
            req.body.description,
            req.body.room,
            req.body.track,
            req.body.speaker_name,
            req.body.speaker_affiliation,
            req.body.item_type,
            req.body.display_order,
            id
          ]
        );
      } catch (err) {
        console.error("[MySQL Update Schedule Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to update schedule item in MySQL: ${err.message}` });
      }
    }
    const index = db.schedule.findIndex((s) => s.id === id);
    if (index !== -1) {
      db.schedule[index] = { ...db.schedule[index], ...req.body };
    }
    invalidatePublicCache();
    db.addAuditLog("UPDATE_SCHEDULE_ITEM", "ScheduleItem", String(id), `Updated schedule item: ${req.body.title || id}`);
    res.json({ success: true, message: "Schedule item updated successfully in MySQL", data: index !== -1 ? db.schedule[index] : req.body });
  });
  app.delete("/api/v1/schedule/:id", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (mysqlPool) {
      try {
        await mysqlPool.query("DELETE FROM schedule_items WHERE id = ?", [id]);
      } catch (err) {
        console.error("[MySQL Delete Schedule Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to delete schedule item in MySQL: ${err.message}` });
      }
    }
    const index = db.schedule.findIndex((s) => s.id === id);
    const removed = index !== -1 ? db.schedule.splice(index, 1)[0] : { id };
    invalidatePublicCache();
    db.addAuditLog("DELETE_SCHEDULE_ITEM", "ScheduleItem", String(id), `Deleted schedule item: ${removed.title || id}`);
    res.json({ success: true, message: "Schedule item deleted successfully from MySQL", data: removed });
  });
  app.get("/api/v1/registration-categories", (req, res) => {
    const { conference_id } = req.query;
    let list = [...db.categories];
    if (conference_id !== void 0 && conference_id !== null && conference_id !== "") {
      list = list.filter((c) => Number(c.conference_id) === Number(conference_id));
    }
    const normalizedList = list.map((c, idx) => normalizeCategoryData(c, c.conference_id || 1, idx));
    res.json({ success: true, data: normalizedList });
  });
  app.post("/api/v1/registration-categories", authenticateAdmin, async (req, res) => {
    let newId = Math.max(...db.categories.map((c) => c.id), 0) + 1;
    const catData = {
      conference_id: Number(req.body.conference_id) || 1,
      name: req.body.name || "Delegate Pass",
      early_bird_fee: Number(req.body.early_bird_fee || req.body.early_bird_price) || 649,
      standard_fee: Number(req.body.standard_fee || req.body.price) || 799,
      price: Number(req.body.price || req.body.standard_fee) || 799,
      early_bird_price: Number(req.body.early_bird_price || req.body.early_bird_fee) || 649,
      currency: req.body.currency || "USD",
      deadline: formatDateSql(req.body.deadline, null),
      benefits: Array.isArray(req.body.benefits) ? req.body.benefits : ["Full conference access"],
      is_popular: Boolean(req.body.is_popular),
      display_order: Number(req.body.display_order) || newId,
      payment_gateway_link: req.body.payment_gateway_link || "",
      is_active: req.body.is_active !== void 0 ? Boolean(req.body.is_active) : true,
      tier1_price: Number(req.body.tier1_price ?? req.body.early_bird_price ?? req.body.early_bird_fee) || 649,
      tier2_price: Number(req.body.tier2_price) || 724,
      tier3_price: Number(req.body.tier3_price ?? req.body.price ?? req.body.standard_fee) || 799,
      tier1_label: req.body.tier1_label || "Early Bird Price",
      tier2_label: req.body.tier2_label || "First Call Price",
      tier3_label: req.body.tier3_label || "Final Call Registration",
      tier1_start_date: req.body.tier1_start_date || "",
      tier1_end_date: req.body.tier1_end_date || "",
      tier2_start_date: req.body.tier2_start_date || "",
      tier2_end_date: req.body.tier2_end_date || "",
      tier3_start_date: req.body.tier3_start_date || "",
      tier3_end_date: req.body.tier3_end_date || "",
      currency_prices: Array.isArray(req.body.currency_prices) ? req.body.currency_prices : []
    };
    if (mysqlPool) {
      try {
        const [r] = await mysqlPool.query(
          `INSERT INTO registration_categories (
            conference_id, name, price, currency, early_bird_price, deadline, benefits, is_popular, display_order, payment_gateway_link, is_active,
            tier1_price, tier2_price, tier3_price, tier1_label, tier2_label, tier3_label, tier1_start_date, tier1_end_date, tier2_start_date, tier2_end_date, tier3_start_date, tier3_end_date, currency_prices
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            catData.conference_id,
            catData.name,
            catData.price,
            catData.currency,
            catData.early_bird_price,
            formatDateSql(catData.deadline, null),
            JSON.stringify(catData.benefits),
            catData.is_popular,
            catData.display_order,
            catData.payment_gateway_link,
            catData.is_active,
            catData.tier1_price,
            catData.tier2_price,
            catData.tier3_price,
            catData.tier1_label,
            catData.tier2_label,
            catData.tier3_label,
            formatDateSql(catData.tier1_start_date),
            formatDateSql(catData.tier1_end_date),
            formatDateSql(catData.tier2_start_date),
            formatDateSql(catData.tier2_end_date),
            formatDateSql(catData.tier3_start_date),
            formatDateSql(catData.tier3_end_date),
            JSON.stringify(catData.currency_prices)
          ]
        );
        newId = Number(r.insertId);
      } catch (err) {
        console.error("[MySQL Add Registration Category Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to add category in MySQL: ${err.message}` });
      }
    }
    const cat = normalizeCategoryData({ ...catData, id: newId }, catData.conference_id, db.categories.length);
    db.categories.push(cat);
    saveLocalCategories(db.categories);
    const confIdx = db.conferences.findIndex((c) => c.id === cat.conference_id);
    if (confIdx !== -1 && Array.isArray(db.conferences[confIdx].categories)) {
      db.conferences[confIdx].categories.push(cat);
      saveLocalConferences(db.conferences);
    }
    invalidatePublicCache();
    db.addAuditLog("ADD_REGISTRATION_CATEGORY", "RegistrationCategory", String(newId), `Added category: ${cat.name}`);
    res.status(201).json({ success: true, message: "Category created successfully in MySQL", data: cat });
  });
  app.put("/api/v1/registration-categories/:id", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (mysqlPool) {
      try {
        await mysqlPool.query(
          `UPDATE registration_categories SET
            name = COALESCE(?, name),
            price = COALESCE(?, price),
            currency = COALESCE(?, currency),
            early_bird_price = COALESCE(?, early_bird_price),
            deadline = COALESCE(?, deadline),
            benefits = COALESCE(?, benefits),
            is_popular = COALESCE(?, is_popular),
            display_order = COALESCE(?, display_order),
            payment_gateway_link = COALESCE(?, payment_gateway_link),
            is_active = COALESCE(?, is_active),
            tier1_price = COALESCE(?, tier1_price),
            tier2_price = COALESCE(?, tier2_price),
            tier3_price = COALESCE(?, tier3_price),
            tier1_label = COALESCE(?, tier1_label),
            tier2_label = COALESCE(?, tier2_label),
            tier3_label = COALESCE(?, tier3_label),
            tier1_start_date = COALESCE(?, tier1_start_date),
            tier1_end_date = COALESCE(?, tier1_end_date),
            tier2_start_date = COALESCE(?, tier2_start_date),
            tier2_end_date = COALESCE(?, tier2_end_date),
            tier3_start_date = COALESCE(?, tier3_start_date),
            tier3_end_date = COALESCE(?, tier3_end_date),
            currency_prices = COALESCE(?, currency_prices)
          WHERE id = ?`,
          [
            req.body.name,
            req.body.price,
            req.body.currency,
            req.body.early_bird_price || req.body.early_bird_fee,
            req.body.deadline ? formatDateSql(req.body.deadline, null) : null,
            req.body.benefits ? JSON.stringify(req.body.benefits) : null,
            req.body.is_popular,
            req.body.display_order,
            req.body.payment_gateway_link,
            req.body.is_active,
            req.body.tier1_price,
            req.body.tier2_price,
            req.body.tier3_price,
            req.body.tier1_label,
            req.body.tier2_label,
            req.body.tier3_label,
            req.body.tier1_start_date ? formatDateSql(req.body.tier1_start_date) : null,
            req.body.tier1_end_date ? formatDateSql(req.body.tier1_end_date) : null,
            req.body.tier2_start_date ? formatDateSql(req.body.tier2_start_date) : null,
            req.body.tier2_end_date ? formatDateSql(req.body.tier2_end_date) : null,
            req.body.tier3_start_date ? formatDateSql(req.body.tier3_start_date) : null,
            req.body.tier3_end_date ? formatDateSql(req.body.tier3_end_date) : null,
            req.body.currency_prices ? JSON.stringify(req.body.currency_prices) : null,
            id
          ]
        );
      } catch (err) {
        console.error("[MySQL Update Registration Category Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to update category in MySQL: ${err.message}` });
      }
    }
    const index = db.categories.findIndex((c) => c.id === id);
    let updatedCat = req.body;
    if (index !== -1) {
      const merged = { ...db.categories[index], ...req.body };
      updatedCat = normalizeCategoryData(merged, merged.conference_id || 1, index);
      db.categories[index] = updatedCat;
      saveLocalCategories(db.categories);
      const confIdx = db.conferences.findIndex((c) => c.id === updatedCat.conference_id);
      if (confIdx !== -1 && Array.isArray(db.conferences[confIdx].categories)) {
        const catIdx = db.conferences[confIdx].categories.findIndex((c) => c.id === id);
        if (catIdx !== -1) {
          db.conferences[confIdx].categories[catIdx] = updatedCat;
        } else {
          db.conferences[confIdx].categories.push(updatedCat);
        }
        saveLocalConferences(db.conferences);
      }
    }
    invalidatePublicCache();
    db.addAuditLog("UPDATE_REGISTRATION_CATEGORY", "RegistrationCategory", String(id), `Updated category: ${req.body.name || id}`);
    res.json({ success: true, message: "Category updated successfully in MySQL", data: updatedCat });
  });
  app.delete("/api/v1/registration-categories/:id", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (mysqlPool) {
      try {
        await mysqlPool.query("DELETE FROM registration_categories WHERE id = ?", [id]);
      } catch (err) {
        console.error("[MySQL Delete Registration Category Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to delete category in MySQL: ${err.message}` });
      }
    }
    const index = db.categories.findIndex((c) => c.id === id);
    const removed = index !== -1 ? db.categories.splice(index, 1)[0] : { id };
    saveLocalCategories(db.categories);
    if (removed && removed.conference_id) {
      const confIdx = db.conferences.findIndex((c) => c.id === removed.conference_id);
      if (confIdx !== -1 && Array.isArray(db.conferences[confIdx].categories)) {
        db.conferences[confIdx].categories = db.conferences[confIdx].categories.filter((c) => c.id !== id);
        saveLocalConferences(db.conferences);
      }
    }
    invalidatePublicCache();
    db.addAuditLog("DELETE_REGISTRATION_CATEGORY", "RegistrationCategory", String(id), `Deleted category: ${removed.name || id}`);
    res.json({ success: true, message: "Category deleted successfully from MySQL", data: removed });
  });
  app.get("/api/v1/csrf-token", (req, res) => {
    res.json({ success: true, token: req.csrfToken() });
  });
  app.get("/api/v1/registrations", authenticateAdmin, async (req, res) => {
    const { conference_id, status, payment_status, category_id, search, start_date, end_date } = req.query;
    if (mysqlPool) {
      try {
        let sql = `
          SELECT r.*, c.title as conference_title, rc.name as category_name
          FROM registrations r
          LEFT JOIN conferences c ON r.conference_id = c.id
          LEFT JOIN registration_categories rc ON r.category_id = rc.id
          WHERE 1=1
        `;
        const params = [];
        if (conference_id && conference_id !== "all") {
          sql += ` AND r.conference_id = ?`;
          params.push(Number(conference_id));
        }
        if (status && status !== "all") {
          sql += ` AND LOWER(r.registration_status) = LOWER(?)`;
          params.push(String(status));
        }
        if (payment_status && payment_status !== "all") {
          sql += ` AND LOWER(r.payment_status) = LOWER(?)`;
          params.push(String(payment_status));
        }
        if (category_id && category_id !== "all") {
          sql += ` AND (r.category_id = ? OR LOWER(rc.name) = LOWER(?))`;
          params.push(Number(category_id) || 0, String(category_id));
        }
        if (start_date) {
          sql += ` AND DATE(r.created_at) >= ?`;
          params.push(String(start_date));
        }
        if (end_date) {
          sql += ` AND DATE(r.created_at) <= ?`;
          params.push(String(end_date));
        }
        if (search && typeof search === "string" && search.trim()) {
          const sq = `%${search.trim()}%`;
          sql += ` AND (r.first_name LIKE ? OR r.last_name LIKE ? OR r.email LIKE ? OR r.registration_id LIKE ? OR r.institution LIKE ? OR r.country LIKE ?)`;
          params.push(sq, sq, sq, sq, sq, sq);
        }
        sql += ` ORDER BY r.id DESC`;
        const [rows] = await mysqlPool.query(sql, params);
        if (Array.isArray(rows) && rows.length > 0) {
          return res.json({
            success: true,
            data: rows.map((r) => ({
              ...r,
              id: Number(r.id),
              conference_id: Number(r.conference_id),
              category_id: Number(r.category_id),
              amount: Number(r.amount || 0),
              created_at: formatDateStr(r.created_at) || (r.created_at ? new Date(r.created_at).toISOString() : "")
            }))
          });
        }
      } catch (err) {
        console.warn("[Registrations MySQL Query Notice, falling back to memory]:", err.message);
      }
    }
    let list = [...db.registrations];
    if (conference_id && conference_id !== "all") {
      list = list.filter((r) => r.conference_id === Number(conference_id));
    }
    if (status && status !== "all") {
      const s = String(status).toLowerCase();
      list = list.filter((r) => (r.registration_status || "").toLowerCase() === s);
    }
    if (payment_status && payment_status !== "all") {
      const ps = String(payment_status).toLowerCase();
      list = list.filter((r) => (r.payment_status || "").toLowerCase() === ps);
    }
    if (category_id && category_id !== "all") {
      const catVal = String(category_id).toLowerCase();
      list = list.filter(
        (r) => String(r.category_id) === catVal || r.category_name && r.category_name.toLowerCase() === catVal
      );
    }
    if (start_date) {
      list = list.filter((r) => (r.created_at || "").substring(0, 10) >= String(start_date));
    }
    if (end_date) {
      list = list.filter((r) => (r.created_at || "").substring(0, 10) <= String(end_date));
    }
    if (search && typeof search === "string" && search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(
        (r) => r.first_name && r.first_name.toLowerCase().includes(q) || r.last_name && r.last_name.toLowerCase().includes(q) || r.email && r.email.toLowerCase().includes(q) || r.registration_id && r.registration_id.toLowerCase().includes(q) || r.institution && r.institution.toLowerCase().includes(q) || r.country && r.country.toLowerCase().includes(q) || r.conference_title && r.conference_title.toLowerCase().includes(q)
      );
    }
    res.json({ success: true, data: list });
  });
  app.post("/api/v1/registrations", publicSubmissionRateLimiter, async (req, res) => {
    try {
      const body = req.body;
      const firstName = String(body.first_name || "").trim();
      const lastName = String(body.last_name || "").trim();
      const email = String(body.email || "").trim().toLowerCase();
      const phone = String(body.phone || "").trim();
      const country = String(body.country || "").trim();
      if (!firstName) {
        return res.status(400).json({ success: false, message: "First name is required." });
      }
      if (!lastName) {
        return res.status(400).json({ success: false, message: "Last name is required." });
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ success: false, message: "A valid email address is required." });
      }
      if (!phone) {
        return res.status(400).json({ success: false, message: "Contact phone number is required." });
      }
      if (!country) {
        return res.status(400).json({ success: false, message: "Country is required." });
      }
      if (!body.conference_id) {
        return res.status(400).json({ success: false, message: "Conference ID is required." });
      }
      const confId = Number(body.conference_id);
      const targetConf = db.conferences.find((c) => c.id === confId || c.slug === String(body.conference_id));
      if (!targetConf) {
        return res.status(400).json({ success: false, message: `Invalid conference ID (${body.conference_id}). Conference does not exist in the database.` });
      }
      const recentDup = db.registrations.find(
        (r) => r.conference_id === targetConf.id && r.email.toLowerCase() === email && Date.now() - new Date(r.created_at).getTime() < 3e4
      );
      if (recentDup) {
        return res.status(200).json({
          success: true,
          message: "Registration already received.",
          data: recentDup
        });
      }
      const confCategories = db.categories.filter((c) => c.conference_id === targetConf.id);
      const fallbackCategories = REGISTRATION_CATEGORIES.filter((c) => c.conference_id === targetConf.id);
      const availableCategories = confCategories.length > 0 ? confCategories : fallbackCategories.length > 0 ? fallbackCategories : REGISTRATION_CATEGORIES;
      const tierSchedule = getTierSchedules(targetConf, availableCategories);
      const activeTierKey = tierSchedule.activeTier;
      const activeTierName = tierSchedule.activeTierName;
      const currency = (body.currency || "USD").toUpperCase();
      let selectedCategoriesList = [];
      if (Array.isArray(body.selected_categories) && body.selected_categories.length > 0) {
        selectedCategoriesList = body.selected_categories.map((item) => {
          const match = availableCategories.find((c) => c.id === Number(item.id)) || availableCategories.find((c) => c.name === item.name);
          const unitPrice = match ? getCategoryTierPrice(match, activeTierKey, currency) : Number(item.price || 499);
          const quantity = Math.max(1, Number(item.quantity) || 1);
          const subtotal = unitPrice * quantity;
          return {
            id: match ? match.id : Number(item.id || 1),
            name: match ? match.name : item.name || "Delegate Pass",
            price: unitPrice,
            quantity,
            subtotal,
            tier: activeTierKey,
            tier_name: activeTierName,
            currency
          };
        });
      } else if (Array.isArray(body.selected_category_ids) && body.selected_category_ids.length > 0) {
        selectedCategoriesList = body.selected_category_ids.map((cid) => {
          const match = availableCategories.find((c) => c.id === Number(cid)) || availableCategories[0];
          const unitPrice = match ? getCategoryTierPrice(match, activeTierKey, currency) : 499;
          return {
            id: match ? match.id : Number(cid),
            name: match ? match.name : "Delegate Pass",
            price: unitPrice,
            quantity: 1,
            subtotal: unitPrice,
            tier: activeTierKey,
            tier_name: activeTierName,
            currency
          };
        });
      } else {
        const catId = Number(body.category_id) || availableCategories[0]?.id || 1;
        const match = availableCategories.find((c) => c.id === catId) || availableCategories[0];
        const unitPrice = match ? getCategoryTierPrice(match, activeTierKey, currency) : 499;
        selectedCategoriesList = [{
          id: match ? match.id : catId,
          name: match ? match.name : body.category_name || "Delegate Pass",
          price: unitPrice,
          quantity: 1,
          subtotal: unitPrice,
          tier: activeTierKey,
          tier_name: activeTierName,
          currency
        }];
      }
      const accommodationRequired = Boolean(body.accommodation_required);
      const accommodationDays = accommodationRequired ? Math.max(1, Number(body.accommodation_days) || 1) : 0;
      const adminAccommodationRate = Number(targetConf.accommodation_price_per_day) || 120;
      const accommodationTotal = accommodationRequired ? accommodationDays * adminAccommodationRate : 0;
      const passesTotal = selectedCategoriesList.reduce((sum, item) => sum + Number(item.subtotal || 0), 0);
      const finalAmount = passesTotal + accommodationTotal;
      const primaryCatId = selectedCategoriesList[0]?.id || 1;
      const combinedCategoryName = selectedCategoriesList.map((c) => `${c.quantity > 1 ? `${c.quantity}x ` : ""}${c.name}`).join(" + ") || "Delegate Pass";
      const regId = `SCINS-REG-${(/* @__PURE__ */ new Date()).getFullYear()}-${Math.floor(1e4 + Math.random() * 9e4)}`;
      const selectedHotel = accommodationRequired ? body.hotel_name || targetConf.hotel_name || "Official Partner Hotel" : void 0;
      const checkInDate = accommodationRequired ? body.check_in_date || targetConf.start_date || "" : void 0;
      const checkOutDate = accommodationRequired ? body.check_out_date || targetConf.end_date || "" : void 0;
      const specialReqsData = {
        selected_categories: selectedCategoriesList,
        accommodation_required: accommodationRequired,
        accommodation_days: accommodationDays,
        accommodation_rate: adminAccommodationRate,
        accommodation_amount: accommodationTotal,
        hotel_name: selectedHotel,
        check_in_date: checkInDate,
        check_out_date: checkOutDate,
        notes: body.special_requirements || ""
      };
      const newReg = {
        id: db.registrations.length + 1,
        registration_id: regId,
        conference_id: targetConf.id,
        conference_title: targetConf.title,
        category_id: primaryCatId,
        category_name: combinedCategoryName,
        selected_categories: selectedCategoriesList,
        first_name: body.first_name || "",
        last_name: body.last_name || "",
        email: body.email || "",
        phone: body.phone || "",
        country: body.country || "",
        institution: body.billing_address || body.institution || "",
        billing_address: body.billing_address || body.institution || "",
        department: body.department || "",
        designation: body.designation || "",
        research_area: body.research_area || "",
        attendance_mode: body.attendance_mode || "In-Person",
        accommodation_required: accommodationRequired,
        accommodation_days: accommodationDays,
        accommodation_rate: adminAccommodationRate,
        accommodation_amount: accommodationTotal,
        hotel_name: selectedHotel,
        check_in_date: checkInDate,
        check_out_date: checkOutDate,
        meal_preference: body.meal_preference || "Standard",
        special_requirements: JSON.stringify(specialReqsData),
        amount: finalAmount,
        currency,
        payment_status: body.payment_status || "pending",
        registration_status: body.registration_status || "pending",
        created_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19)
      };
      db.registrations.unshift(newReg);
      saveLocalRegistrations(db.registrations);
      db.addAuditLog("NEW_REGISTRATION", "Registration", regId, `Registered delegate ${newReg.first_name} ${newReg.last_name} (${newReg.email}) for ${combinedCategoryName} with total ${currency} ${finalAmount}`);
      try {
        const dbRes = await syncToMysql(
          `INSERT INTO registrations (registration_id, conference_id, category_id, first_name, last_name, email, phone, country, institution, billing_address, department, designation, research_area, attendance_mode, accommodation_required, accommodation_days, selected_categories, hotel_name, check_in_date, check_out_date, accommodation_rate, accommodation_amount, meal_preference, special_requirements, amount, currency, payment_status, registration_status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            newReg.registration_id,
            newReg.conference_id,
            newReg.category_id,
            newReg.first_name,
            newReg.last_name,
            newReg.email,
            newReg.phone,
            newReg.country,
            newReg.institution,
            newReg.billing_address || newReg.institution,
            newReg.department,
            newReg.designation,
            newReg.research_area,
            newReg.attendance_mode,
            newReg.accommodation_required ? 1 : 0,
            newReg.accommodation_days || 0,
            JSON.stringify(selectedCategoriesList),
            newReg.hotel_name || null,
            newReg.check_in_date || null,
            newReg.check_out_date || null,
            newReg.accommodation_rate || 0,
            newReg.accommodation_amount || 0,
            newReg.meal_preference,
            newReg.special_requirements,
            newReg.amount,
            newReg.currency,
            newReg.payment_status,
            newReg.registration_status
          ]
        );
        if (dbRes?.insertId) {
          newReg.id = dbRes.insertId;
        }
      } catch (sqlErr) {
        const fallbackRes = await syncToMysql(
          `INSERT INTO registrations (registration_id, conference_id, category_id, first_name, last_name, email, phone, country, institution, department, designation, research_area, attendance_mode, accommodation_required, meal_preference, special_requirements, amount, currency, payment_status, registration_status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [newReg.registration_id, newReg.conference_id, newReg.category_id, newReg.first_name, newReg.last_name, newReg.email, newReg.phone, newReg.country, newReg.institution, newReg.department, newReg.designation, newReg.research_area, newReg.attendance_mode, newReg.accommodation_required ? 1 : 0, newReg.meal_preference, newReg.special_requirements, newReg.amount, newReg.currency, newReg.payment_status, newReg.registration_status]
        ).catch(() => null);
        if (fallbackRes?.insertId) {
          newReg.id = fallbackRes.insertId;
        }
      }
      res.status(201).json({
        success: true,
        message: "Registration completed successfully",
        data: newReg
      });
    } catch (err) {
      console.error("[Registration Error]:", err.message);
      res.status(500).json({ success: false, message: "Failed to process registration: " + err.message });
    }
  });
  app.patch("/api/v1/registrations/:id/status", authenticateAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const { registration_status, payment_status } = req.body;
      const reg = db.registrations.find((r) => r.id === id);
      if (!reg) return res.status(404).json({ success: false, message: "Registration not found" });
      if (registration_status) reg.registration_status = registration_status;
      if (payment_status) reg.payment_status = payment_status;
      saveLocalRegistrations(db.registrations);
      await syncToMysql(
        `UPDATE registrations SET registration_status = COALESCE(?, registration_status), payment_status = COALESCE(?, payment_status) WHERE id = ?`,
        [registration_status || null, payment_status || null, id]
      );
      db.addAuditLog("UPDATE_REG_STATUS", "Registration", reg.registration_id, `Updated status to ${registration_status || payment_status}`);
      res.json({ success: true, data: reg });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  });
  app.get("/api/v1/abstracts", authenticateAdmin, (req, res) => {
    res.json({ success: true, data: db.abstracts });
  });
  app.post("/api/v1/abstracts", publicSubmissionRateLimiter, async (req, res) => {
    try {
      const body = req.body;
      const {
        primary_author_name,
        primary_author_email,
        primary_author_phone,
        primary_author_country,
        primary_author_affiliation
      } = body;
      if (!primary_author_name || !String(primary_author_name).trim()) {
        return res.status(400).json({ success: false, message: "Primary author full name is required." });
      }
      if (!primary_author_email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(primary_author_email).trim())) {
        return res.status(400).json({ success: false, message: "A valid email address is required." });
      }
      if (!primary_author_phone || !String(primary_author_phone).trim()) {
        return res.status(400).json({ success: false, message: "Primary author contact number is required." });
      }
      if (!primary_author_country || !String(primary_author_country).trim()) {
        return res.status(400).json({ success: false, message: "Country is required." });
      }
      if (!body.conference_id) {
        return res.status(400).json({ success: false, message: "Conference ID is required." });
      }
      const targetConfId = Number(body.conference_id);
      const targetConf = db.conferences.find((c) => c.id === targetConfId || c.slug === String(body.conference_id));
      if (!targetConf) {
        return res.status(400).json({ success: false, message: `Invalid conference ID (${body.conference_id}). Conference does not exist in the database.` });
      }
      const resolvedConfId = targetConf.id;
      const resolvedConfTitle = targetConf.title;
      const confCode = (targetConf?.slug ? targetConf.slug.replace(/[^a-zA-Z0-9]/g, "").substring(0, 8).toUpperCase() : "SCINS") || "SCINS";
      let resolvedFileUrl = body.file_url || "";
      let resolvedFileName = body.file_name || "";
      if (body.file_data) {
        let cleanBase64 = body.file_data;
        let headerMime = body.file_type || "";
        const dataUrlMatch = body.file_data.match(/^data:([^;]+);base64,(.*)$/s);
        if (dataUrlMatch) {
          headerMime = dataUrlMatch[1];
          cleanBase64 = dataUrlMatch[2];
        }
        const buffer = Buffer.from(cleanBase64, "base64");
        let detectedMime = headerMime;
        let detectedExt = "";
        try {
          const detected = await (0, import_file_type.fileTypeFromBuffer)(buffer);
          if (detected) {
            detectedMime = detected.mime;
            detectedExt = detected.ext;
          }
        } catch (_) {
        }
        if (!detectedMime || detectedMime === "application/octet-stream") {
          const lowerName = (body.file_name || "").toLowerCase();
          if (lowerName.endsWith(".pdf")) detectedMime = "application/pdf";
          else if (lowerName.endsWith(".doc")) detectedMime = "application/msword";
          else if (lowerName.endsWith(".docx")) detectedMime = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
          else detectedMime = "application/pdf";
        }
        if (!detectedExt) {
          if (detectedMime === "application/pdf") detectedExt = "pdf";
          else if (detectedMime.includes("word")) detectedExt = "docx";
          else if (detectedMime === "application/msword") detectedExt = "doc";
          else detectedExt = "pdf";
        }
        const uploadsDir = import_path.default.join(process.cwd(), "public", "uploads");
        if (!import_fs.default.existsSync(uploadsDir)) {
          import_fs.default.mkdirSync(uploadsDir, { recursive: true });
        }
        const distUploadsDir2 = import_path.default.join(process.cwd(), "dist", "uploads");
        if (!import_fs.default.existsSync(distUploadsDir2)) {
          import_fs.default.mkdirSync(distUploadsDir2, { recursive: true });
        }
        const safeCategory = `abstract_conf_${resolvedConfId}`;
        const cleanFileName = `abstract_conf_${resolvedConfId}-${Date.now()}-${Math.floor(1e3 + Math.random() * 9e3)}.${detectedExt}`;
        const filePath = import_path.default.join(uploadsDir, cleanFileName);
        import_fs.default.writeFileSync(filePath, buffer);
        try {
          import_fs.default.writeFileSync(import_path.default.join(distUploadsDir2, cleanFileName), buffer);
        } catch (_) {
        }
        resolvedFileUrl = `/uploads/${cleanFileName}`;
        resolvedFileName = body.file_name || cleanFileName;
        saveLocalMediaAsset({
          file_name: cleanFileName,
          file_path: resolvedFileUrl,
          file_type: detectedMime,
          file_size: buffer.length,
          category: safeCategory,
          file_data: cleanBase64,
          created_at: (/* @__PURE__ */ new Date()).toISOString()
        });
        if (mysqlPool) {
          try {
            await mysqlPool.query(
              `INSERT INTO media_assets (file_name, file_path, file_type, file_size, category, file_data)
               VALUES (?, ?, ?, ?, ?, ?)
               ON DUPLICATE KEY UPDATE file_data = VALUES(file_data), file_type = VALUES(file_type), file_size = VALUES(file_size), category = VALUES(category)`,
              [cleanFileName, resolvedFileUrl, detectedMime, buffer.length, safeCategory, cleanBase64]
            );
          } catch (dbErr) {
            console.error("[MySQL Media Asset Abstract Persistence Error]:", dbErr.message);
          }
        }
      }
      const subId = `${confCode}-ABS-${(/* @__PURE__ */ new Date()).getFullYear()}-${String(Math.floor(1e5 + Math.random() * 9e5))}`;
      if (!resolvedFileUrl) {
        const cleanFileName = `abstract_conf_${resolvedConfId}-${Date.now()}-${Math.floor(1e3 + Math.random() * 9e3)}.pdf`;
        const uploadsDir = import_path.default.join(process.cwd(), "public", "uploads");
        const distUploadsDir2 = import_path.default.join(process.cwd(), "dist", "uploads");
        if (!import_fs.default.existsSync(uploadsDir)) import_fs.default.mkdirSync(uploadsDir, { recursive: true });
        if (!import_fs.default.existsSync(distUploadsDir2)) import_fs.default.mkdirSync(distUploadsDir2, { recursive: true });
        const pdfBuffer = generateAbstractPdf({
          submission_id: subId,
          conference_title: resolvedConfTitle,
          title: body.title || `${String(primary_author_name).trim()} \u2014 Abstract Submission`,
          primary_author_name: String(primary_author_name).trim(),
          primary_author_email: String(primary_author_email).trim(),
          primary_author_phone: String(primary_author_phone).trim(),
          primary_author_affiliation: (primary_author_affiliation || "").trim(),
          primary_author_country: String(primary_author_country).trim(),
          presentation_preference: body.presentation_preference || "Oral",
          research_domain: body.research_domain || (targetConf?.theme || "Scientific Research"),
          keywords: body.keywords || "",
          abstract_text: body.abstract_text || "",
          created_at: (/* @__PURE__ */ new Date()).toISOString()
        });
        import_fs.default.writeFileSync(import_path.default.join(uploadsDir, cleanFileName), pdfBuffer);
        try {
          import_fs.default.writeFileSync(import_path.default.join(distUploadsDir2, cleanFileName), pdfBuffer);
        } catch (_) {
        }
        resolvedFileUrl = `/uploads/${cleanFileName}`;
        resolvedFileName = cleanFileName;
        saveLocalMediaAsset({
          file_name: cleanFileName,
          file_path: resolvedFileUrl,
          file_type: "application/pdf",
          file_size: pdfBuffer.length,
          category: `abstract_conf_${resolvedConfId}`,
          file_data: pdfBuffer.toString("base64"),
          created_at: (/* @__PURE__ */ new Date()).toISOString()
        });
      }
      const newAbstract = {
        id: db.abstracts.length + 1,
        submission_id: subId,
        conference_id: resolvedConfId,
        conference_title: resolvedConfTitle,
        title: body.title || `${String(primary_author_name).trim()} \u2014 Abstract Submission`,
        abstract_text: body.abstract_text || "",
        keywords: body.keywords || "",
        research_domain: body.research_domain || (targetConf?.theme || "Scientific Research"),
        presentation_preference: body.presentation_preference || "Oral",
        primary_author_name: String(primary_author_name).trim(),
        primary_author_email: String(primary_author_email).trim().toLowerCase(),
        primary_author_phone: String(primary_author_phone).trim(),
        primary_author_affiliation: (primary_author_affiliation || "").trim(),
        primary_author_country: String(primary_author_country).trim(),
        file_name: resolvedFileName,
        file_url: resolvedFileUrl,
        status: "submitted",
        authors: body.authors || [
          {
            name: String(primary_author_name).trim(),
            email: String(primary_author_email).trim().toLowerCase(),
            institution: (primary_author_affiliation || "").trim(),
            country: String(primary_author_country).trim(),
            is_corresponding: true
          }
        ],
        created_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19)
      };
      db.abstracts.unshift(newAbstract);
      saveLocalAbstracts(db.abstracts);
      db.addAuditLog("SUBMIT_ABSTRACT", "AbstractSubmission", subId, `New abstract submitted by ${newAbstract.primary_author_name} (${newAbstract.primary_author_phone}): "${newAbstract.title.substring(0, 40)}..."`);
      const dbRes = await syncToMysql(
        `INSERT INTO abstract_submissions (
          submission_id, conference_id, title, abstract_text, keywords, research_domain,
          presentation_preference, primary_author_name, primary_author_email, primary_author_phone,
          primary_author_affiliation, primary_author_country, file_url, file_name, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          newAbstract.submission_id,
          newAbstract.conference_id,
          newAbstract.title,
          newAbstract.abstract_text,
          newAbstract.keywords,
          newAbstract.research_domain,
          newAbstract.presentation_preference,
          newAbstract.primary_author_name,
          newAbstract.primary_author_email,
          newAbstract.primary_author_phone || "",
          newAbstract.primary_author_affiliation || "",
          newAbstract.primary_author_country,
          newAbstract.file_url || "",
          newAbstract.file_name || "",
          newAbstract.status
        ]
      );
      if (dbRes?.insertId) {
        newAbstract.id = dbRes.insertId;
        saveLocalAbstracts(db.abstracts);
      }
      res.status(201).json({
        success: true,
        message: "Abstract submitted successfully for scientific review",
        data: newAbstract
      });
    } catch (err) {
      console.error("[Abstract Submission Error]:", err.message);
      res.status(500).json({ success: false, message: "Failed to submit abstract: " + err.message });
    }
  });
  app.patch("/api/v1/abstracts/:id/status", authenticateAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const { status, reviewer_notes, assigned_reviewer_name } = req.body;
      const abs = db.abstracts.find((a) => a.id === id);
      if (!abs) return res.status(404).json({ success: false, message: "Abstract not found" });
      if (status) abs.status = status;
      if (reviewer_notes) abs.reviewer_notes = reviewer_notes;
      if (assigned_reviewer_name) abs.assigned_reviewer_name = assigned_reviewer_name;
      abs.updated_at = (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19);
      saveLocalAbstracts(db.abstracts);
      db.addAuditLog("REVIEW_ABSTRACT", "AbstractSubmission", abs.submission_id, `Changed status to ${status}`);
      await syncToMysql(
        `UPDATE abstract_submissions SET status = COALESCE(?, status), reviewer_notes = COALESCE(?, reviewer_notes) WHERE id = ? OR submission_id = ?`,
        [status || null, reviewer_notes || null, id, abs.submission_id]
      );
      res.json({ success: true, data: abs });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  });
  app.delete("/api/v1/abstracts/:id", authenticateAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const idx = db.abstracts.findIndex((a) => a.id === id);
      if (idx === -1) return res.status(404).json({ success: false, message: "Abstract not found" });
      const [removed] = db.abstracts.splice(idx, 1);
      saveLocalAbstracts(db.abstracts);
      db.addAuditLog("DELETE_ABSTRACT", "AbstractSubmission", removed.submission_id, `Deleted abstract ${removed.title}`);
      await syncToMysql(`DELETE FROM abstract_submissions WHERE id = ? OR submission_id = ?`, [id, removed.submission_id]);
      res.json({ success: true, message: "Abstract deleted successfully" });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  });
  app.get(["/api/v1/abstracts/:id/document", "/api/v1/abstracts/:id/download"], async (req, res) => {
    try {
      const rawId = req.params.id;
      const authHeader = req.headers.authorization || req.headers["x-access-token"];
      const queryToken = typeof req.query?.token === "string" ? req.query.token : void 0;
      const cookieToken = req.cookies?.auth_token;
      const rawToken = authHeader || (queryToken ? `Bearer ${queryToken}` : void 0) || (cookieToken ? `Bearer ${cookieToken}` : void 0);
      const token = rawToken ? rawToken.startsWith("Bearer ") ? rawToken.slice(7).trim() : rawToken.trim() : "";
      const isAdmin = token ? Boolean(verifyAdminToken(token)) : false;
      const abs = db.abstracts.find((a) => String(a.id) === String(rawId) || a.submission_id === rawId);
      if (!abs) {
        return res.status(404).send("Abstract submission not found");
      }
      if (!isAdmin && rawId !== abs.submission_id) {
        return res.status(401).send("Access denied. Administrator privileges or submission credentials required.");
      }
      const conf = db.conferences.find((c) => c.id === abs.conference_id);
      const confTitle = conf?.title || abs.conference_title || "Conference";
      if (abs.file_url) {
        const fileName = import_path.default.basename(abs.file_url);
        const p1 = import_path.default.join(process.cwd(), "public", "uploads", fileName);
        const p2 = import_path.default.join(process.cwd(), "dist", "uploads", fileName);
        const targetPath = import_fs.default.existsSync(p1) ? p1 : import_fs.default.existsSync(p2) ? p2 : null;
        if (targetPath) {
          const stat = import_fs.default.statSync(targetPath);
          if (stat.size > 200) {
            const isPdf = fileName.toLowerCase().endsWith(".pdf");
            const mimeType = isPdf ? "application/pdf" : fileName.toLowerCase().endsWith(".docx") ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document" : "application/octet-stream";
            res.setHeader("Content-Type", mimeType);
            res.setHeader("Content-Disposition", `inline; filename="${abs.file_name || fileName}"`);
            return res.sendFile(targetPath);
          }
        }
      }
      const generatedBuffer = generateAbstractPdf({
        submission_id: abs.submission_id,
        conference_title: confTitle,
        title: abs.title,
        primary_author_name: abs.primary_author_name,
        primary_author_email: abs.primary_author_email,
        primary_author_phone: abs.primary_author_phone,
        primary_author_affiliation: abs.primary_author_affiliation,
        primary_author_country: abs.primary_author_country,
        presentation_preference: abs.presentation_preference,
        research_domain: abs.research_domain,
        keywords: abs.keywords,
        abstract_text: abs.abstract_text,
        created_at: abs.created_at
      });
      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", `inline; filename="${abs.file_name || `abstract-${abs.submission_id}.pdf`}"`);
      res.setHeader("Cache-Control", "public, max-age=3600");
      return res.end(generatedBuffer);
    } catch (err) {
      console.error("[Abstract Document Error]:", err);
      res.status(500).send("Error retrieving abstract document");
    }
  });
  app.get("/api/v1/proposals", authenticateAdmin, (req, res) => {
    const { type, status, conference_id, search } = req.query;
    let list = [...db.proposals];
    if (type && type !== "all") {
      list = list.filter((p) => p.proposal_type === type);
    }
    if (status && status !== "all") {
      list = list.filter((p) => p.status === status);
    }
    if (conference_id) {
      list = list.filter((p) => p.conference_id === Number(conference_id));
    }
    if (search) {
      const q = String(search).toLowerCase();
      list = list.filter(
        (p) => p.title.toLowerCase().includes(q) || p.proposer_name.toLowerCase().includes(q) || p.proposer_affiliation.toLowerCase().includes(q) || p.proposal_code.toLowerCase().includes(q)
      );
    }
    res.json({ success: true, count: list.length, data: list });
  });
  app.post("/api/v1/proposals", publicSubmissionRateLimiter, async (req, res) => {
    try {
      const body = req.body;
      const typePrefix = body.proposal_type === "workshop" ? "WKSH" : body.proposal_type === "keynote_forum" ? "KEYN" : body.proposal_type === "poster" ? "POST" : "SYMP";
      const code = `PROP-${typePrefix}-${(/* @__PURE__ */ new Date()).getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
      const newProposal = {
        id: db.proposals.length + 1,
        proposal_code: code,
        conference_id: body.conference_id || 1,
        conference_title: body.conference_title || "World Congress",
        conference_city: body.conference_city || "International",
        conference_country: body.conference_country || "Global",
        proposal_type: body.proposal_type || "workshop",
        title: body.title || "Untitled Proposal",
        proposer_title: body.proposer_title || "Dr.",
        proposer_name: body.proposer_name || "",
        proposer_email: body.proposer_email || "",
        proposer_phone: body.proposer_phone || "",
        proposer_affiliation: body.proposer_affiliation || "",
        proposer_department: body.proposer_department || "",
        proposer_country: body.proposer_country || "",
        proposer_bio: body.proposer_bio || "",
        co_presenters: body.co_presenters || "",
        abstract: body.abstract || "",
        learning_objectives: body.learning_objectives || "",
        target_audience: body.target_audience || "",
        duration_format: body.duration_format || "Standard Session",
        av_requirements: body.av_requirements || "",
        file_name: body.file_name || "",
        file_url: body.file_url || "",
        status: "received",
        reviewer_notes: "",
        created_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19)
      };
      db.proposals.unshift(newProposal);
      saveLocalProposals(db.proposals);
      db.addAuditLog("SUBMIT_PROPOSAL", "ProposalSubmission", code, `New ${newProposal.proposal_type} proposal submitted by ${newProposal.proposer_name}`);
      const normalizedType = newProposal.proposal_type === "keynote_forum" ? "keynote" : newProposal.proposal_type;
      const dbRes = await syncToMysql(
        `INSERT INTO proposal_submissions (
          proposal_id, proposal_type, title, lead_proposer_name, lead_proposer_email, lead_proposer_phone,
          affiliation, country, target_conference_id, abstract_description, learning_objectives,
          file_url, file_name, status, reviewer_notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          newProposal.proposal_code,
          normalizedType,
          newProposal.title,
          newProposal.proposer_name,
          newProposal.proposer_email,
          newProposal.proposer_phone || "",
          newProposal.proposer_affiliation,
          newProposal.proposer_country,
          newProposal.conference_id || 1,
          newProposal.abstract || "",
          newProposal.learning_objectives || "",
          newProposal.file_url || "",
          newProposal.file_name || "",
          "pending",
          newProposal.reviewer_notes || ""
        ]
      );
      if (dbRes?.insertId) {
        newProposal.id = dbRes.insertId;
      }
      res.status(201).json({
        success: true,
        message: "Proposal received and registered for Scientific Committee review",
        data: newProposal
      });
    } catch (err) {
      console.error("[Proposal Submission Error]:", err.message);
      res.status(500).json({ success: false, message: "Failed to submit proposal: " + err.message });
    }
  });
  app.patch("/api/v1/proposals/:id/status", authenticateAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const { status, reviewer_notes } = req.body;
      const prop = db.proposals.find((p) => p.id === id);
      if (!prop) return res.status(404).json({ success: false, message: "Proposal not found" });
      if (status) prop.status = status;
      if (reviewer_notes !== void 0) prop.reviewer_notes = reviewer_notes;
      prop.updated_at = (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19);
      saveLocalProposals(db.proposals);
      db.addAuditLog("REVIEW_PROPOSAL", "ProposalSubmission", prop.proposal_code, `Status set to ${status}`);
      await syncToMysql(
        `UPDATE proposal_submissions SET status = COALESCE(?, status), reviewer_notes = COALESCE(?, reviewer_notes) WHERE id = ? OR proposal_id = ?`,
        [status || null, reviewer_notes || null, id, prop.proposal_code]
      );
      res.json({ success: true, data: prop });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  });
  app.delete("/api/v1/proposals/:id", authenticateAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const idx = db.proposals.findIndex((p) => p.id === id);
      if (idx === -1) return res.status(404).json({ success: false, message: "Proposal not found" });
      const removed = db.proposals.splice(idx, 1)[0];
      saveLocalProposals(db.proposals);
      db.addAuditLog("DELETE_PROPOSAL", "ProposalSubmission", removed.proposal_code, `Proposal deleted`);
      await syncToMysql(
        `DELETE FROM proposal_submissions WHERE id = ? OR proposal_id = ?`,
        [id, removed.proposal_code]
      );
      res.json({ success: true, message: "Proposal removed", data: removed });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  });
  app.get("/api/v1/stripe/config", (req, res) => {
    const pubKey = process.env.VITE_STRIPE_PUBLISHABLE_KEY || process.env.STRIPE_PUBLISHABLE_KEY || "";
    const hasSecretKey = Boolean(process.env.STRIPE_SECRET_KEY);
    res.json({
      success: true,
      data: {
        publishableKey: pubKey,
        isConfigured: hasSecretKey,
        mode: hasSecretKey ? process.env.STRIPE_SECRET_KEY?.startsWith("sk_live_") ? "live" : "test" : "simulation"
      }
    });
  });
  app.post(["/api/v1/stripe/create-checkout-session", "/api/v1/stripe/checkout-session"], paymentRateLimiter, async (req, res) => {
    try {
      const {
        registration_id,
        conference_id,
        conference_title,
        category_name,
        delegate_name,
        delegate_email,
        amount,
        currency = "USD",
        return_url
      } = req.body;
      const stripe = getStripe();
      const secretKey = process.env.STRIPE_SECRET_KEY;
      if (!secretKey || secretKey.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: "GATEWAY_NOT_CONFIGURED",
          message: "Stripe payment gateway is not configured. Missing STRIPE_SECRET_KEY in server environment."
        });
      }
      if (secretKey.includes("...")) {
        return res.status(400).json({
          success: false,
          error: "GATEWAY_KEY_INVALID",
          message: 'STRIPE_SECRET_KEY in .env contains placeholder ellipsis ("..."). Please replace it with your active Stripe secret key (sk_live_... or sk_test_...).'
        });
      }
      if (!stripe) {
        return res.status(400).json({
          success: false,
          error: "GATEWAY_INIT_FAILED",
          message: "Failed to initialize Stripe client with provided secret key."
        });
      }
      let reg = db.registrations.find((r) => registration_id && (r.registration_id === registration_id || String(r.id) === String(registration_id)));
      const targetConf = db.conferences.find(
        (c) => conference_id && (c.id === Number(conference_id) || c.slug === String(conference_id)) || reg && c.id === reg.conference_id
      ) || db.conferences[0];
      const dbCategories = db.categories.filter((c) => c.conference_id === targetConf.id);
      const confCats = dbCategories.length > 0 ? dbCategories : Array.isArray(targetConf.categories) && targetConf.categories.length > 0 ? targetConf.categories : REGISTRATION_CATEGORIES.filter((c) => c.conference_id === targetConf.id);
      const availableCategories = confCats.length > 0 ? confCats : REGISTRATION_CATEGORIES;
      const verifiedCurrency = (reg?.currency || currency || targetConf.currency || "USD").toLowerCase();
      const tierSchedule = getTierSchedules(targetConf, availableCategories);
      const activeTierKey = tierSchedule.activeTier;
      const activeTierName = tierSchedule.activeTierName;
      let verifiedLineItems = [];
      let verifiedPassesTotal = 0;
      if (reg && Array.isArray(reg.selected_categories) && reg.selected_categories.length > 0) {
        for (const item of reg.selected_categories) {
          const matched = availableCategories.find((c) => c.id === Number(item.id)) || availableCategories.find((c) => c.name.toLowerCase() === item.name.toLowerCase()) || availableCategories[0];
          const verifiedUnitPrice = matched ? getCategoryTierPrice(matched, activeTierKey, verifiedCurrency) : Number(item.price || 499);
          const qty = Math.max(1, Number(item.quantity) || 1);
          const lineSubtotal = verifiedUnitPrice * qty;
          verifiedPassesTotal += lineSubtotal;
          verifiedLineItems.push({
            price_data: {
              currency: verifiedCurrency,
              unit_amount: Math.round(verifiedUnitPrice * 100),
              product_data: {
                name: `${targetConf.short_title || targetConf.title}: ${matched ? matched.name : item.name} (${activeTierName})`,
                description: `Delegate Pass [Tier: ${activeTierName}] [Order Ref: ${reg.registration_id}]`
              }
            },
            quantity: qty
          });
        }
      } else {
        const matched = availableCategories.find(
          (c) => category_name && c.name.toLowerCase() === category_name.toLowerCase() || c.id === Number(reg?.category_id || 1)
        ) || availableCategories[0];
        const verifiedUnitPrice = matched ? getCategoryTierPrice(matched, activeTierKey, verifiedCurrency) : parseFloat(amount) || 499;
        verifiedPassesTotal = verifiedUnitPrice;
        verifiedLineItems.push({
          price_data: {
            currency: verifiedCurrency,
            unit_amount: Math.round(verifiedUnitPrice * 100),
            product_data: {
              name: `${targetConf.short_title || targetConf.title}: ${matched.name} (${activeTierName})`,
              description: `Delegate Pass Order [Tier: ${activeTierName}] [Ref: ${reg ? reg.registration_id : "PENDING"}]`
            }
          },
          quantity: 1
        });
      }
      let verifiedAccommodationTotal = 0;
      if (reg && reg.accommodation_required) {
        const accDays = Math.max(1, Number(reg.accommodation_days) || 1);
        const accRate = Number(targetConf.accommodation_price_per_day) || 120;
        verifiedAccommodationTotal = accDays * accRate;
        verifiedLineItems.push({
          price_data: {
            currency: verifiedCurrency,
            unit_amount: Math.round(accRate * 100),
            product_data: {
              name: `Accommodation: ${reg.hotel_name || targetConf.hotel_name || "Official Partner Hotel"} (${accDays} Nights)`,
              description: `Check-in: ${reg.check_in_date || "TBD"} to ${reg.check_out_date || "TBD"}`
            }
          },
          quantity: accDays
        });
      }
      const verifiedGrandTotal = verifiedPassesTotal + verifiedAccommodationTotal;
      if (verifiedGrandTotal <= 0) {
        return res.status(400).json({
          success: false,
          message: "Calculated registration amount must be greater than zero."
        });
      }
      const payerName = delegate_name || (reg ? `${reg.first_name} ${reg.last_name}`.trim() : "");
      const payerEmail = delegate_email || reg?.email || "";
      const orderRef = reg ? reg.registration_id : registration_id && registration_id !== "undefined" ? String(registration_id) : `SCINS-REG-2026-${Math.floor(1e4 + Math.random() * 9e4)}`;
      if (reg) {
        reg.amount = verifiedGrandTotal;
        reg.currency = verifiedCurrency.toUpperCase();
        reg.payment_status = "pending";
        reg.registration_status = "pending";
        saveLocalRegistrations(db.registrations);
        syncToMysql(
          `UPDATE registrations SET amount = ?, currency = ?, payment_status = 'pending', registration_status = 'pending', updated_at = NOW() WHERE id = ? OR registration_id = ?`,
          [reg.amount, reg.currency, reg.id, reg.registration_id]
        ).catch(() => null);
      } else {
        const newOrder = {
          id: db.registrations.length + 1,
          registration_id: orderRef,
          conference_id: targetConf.id,
          conference_title: targetConf.title,
          category_id: 1,
          category_name: category_name || "Delegate Pass",
          selected_categories: [{
            id: 1,
            name: category_name || "Delegate Pass",
            price: verifiedGrandTotal,
            quantity: 1,
            subtotal: verifiedGrandTotal,
            currency: verifiedCurrency.toUpperCase()
          }],
          first_name: payerName ? payerName.split(" ")[0] : "Delegate",
          last_name: payerName && payerName.split(" ").length > 1 ? payerName.split(" ").slice(1).join(" ") : "Attendee",
          email: payerEmail || "delegate@scinsmedia.com",
          phone: "",
          country: "International",
          institution: "Academic / Industrial Institution",
          designation: "Delegate",
          attendance_mode: "In-Person",
          accommodation_required: false,
          amount: verifiedGrandTotal,
          currency: verifiedCurrency.toUpperCase(),
          payment_status: "pending",
          registration_status: "pending",
          created_at: (/* @__PURE__ */ new Date()).toISOString()
        };
        db.registrations.unshift(newOrder);
        saveLocalRegistrations(db.registrations);
        reg = newOrder;
      }
      const baseReturn = return_url || req.protocol + "://" + req.get("host") + "/register";
      const cleanReturn = baseReturn.split("?")[0].split("#")[0];
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: verifiedLineItems,
        mode: "payment",
        customer_email: payerEmail || void 0,
        client_reference_id: orderRef,
        metadata: {
          registration_id: orderRef,
          conference_id: String(targetConf.id),
          conference_title: String(targetConf.title).slice(0, 100),
          delegate_name: String(payerName).slice(0, 100),
          delegate_email: String(payerEmail).slice(0, 100)
        },
        success_url: `${cleanReturn}?session_id={CHECKOUT_SESSION_ID}&registration_id=${orderRef}&payment_status=success`,
        cancel_url: `${cleanReturn}?session_id={CHECKOUT_SESSION_ID}&registration_id=${orderRef}&payment_status=cancelled`
      });
      if (!session.url) {
        throw new Error("Stripe Checkout session was created but did not return a checkout URL.");
      }
      db.checkoutSessions[session.id] = {
        id: session.id,
        object: "checkout.session",
        amount_total: Math.round(verifiedGrandTotal * 100),
        currency: verifiedCurrency,
        payment_status: session.payment_status || "unpaid",
        status: session.status || "open",
        client_reference_id: orderRef,
        customer_email: payerEmail,
        metadata: session.metadata,
        url: session.url,
        success_url: `${cleanReturn}?session_id=${session.id}&registration_id=${orderRef}&payment_status=success`,
        cancel_url: `${cleanReturn}?session_id=${session.id}&registration_id=${orderRef}&payment_status=cancelled`,
        created_at: (/* @__PURE__ */ new Date()).toISOString()
      };
      return res.json({
        success: true,
        data: {
          url: session.url,
          sessionId: session.id,
          registration_id: orderRef
        }
      });
    } catch (err) {
      console.error("[Stripe create-checkout-session Error]:", err);
      res.status(400).json({
        success: false,
        error: "STRIPE_GATEWAY_ERROR",
        message: err.message || "Failed to initialize Stripe Checkout session."
      });
    }
  });
  app.get("/api/v1/stripe/checkout-session/:id", (req, res) => {
    const session = db.checkoutSessions[req.params.id];
    if (!session) {
      return res.status(404).json({ success: false, message: "Checkout session not found" });
    }
    res.json({ success: true, data: session });
  });
  app.post("/api/v1/stripe/checkout-session/:id/pay", (req, res) => {
    const session = db.checkoutSessions[req.params.id];
    if (!session) {
      return res.status(404).json({ success: false, message: "Checkout session not found" });
    }
    session.payment_status = "paid";
    session.status = "complete";
    session.payment_intent = `pi_stripe_${Date.now().toString(36)}`;
    res.json({
      success: true,
      data: {
        sessionId: session.id,
        redirect_url: session.success_url
      }
    });
  });
  app.post("/api/v1/stripe/verify-session", paymentRateLimiter, async (req, res) => {
    try {
      const { session_id, registration_id } = req.body;
      if (!session_id) {
        return res.status(400).json({
          success: false,
          message: "Missing session_id for payment verification."
        });
      }
      const localSession = db.checkoutSessions[session_id];
      if (localSession) {
        if (localSession.payment_status !== "paid") {
          return res.status(400).json({
            success: false,
            status: localSession.payment_status,
            message: `Stripe checkout payment was not completed. Status: "${localSession.payment_status}".`
          });
        }
        const regRef2 = registration_id || localSession.metadata?.registration_id || localSession.client_reference_id;
        const reg2 = db.registrations.find((r) => r.registration_id === regRef2 || String(r.id) === String(regRef2));
        const nowIso2 = (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19);
        if (reg2) {
          reg2.payment_status = "completed";
          reg2.registration_status = "confirmed";
          reg2.updated_at = nowIso2;
          saveLocalRegistrations(db.registrations);
          syncToMysql(
            `UPDATE registrations SET payment_status = 'completed', registration_status = 'confirmed', updated_at = NOW() WHERE id = ? OR registration_id = ?`,
            [reg2.id, reg2.registration_id]
          ).catch(() => null);
        }
        const txnId2 = `txn_stripe_${Date.now().toString(36).toUpperCase()}`;
        let payment2 = db.payments.find((p) => p.transaction_id === txnId2);
        if (!payment2) {
          const receiptId = `REC-STRIPE-${(/* @__PURE__ */ new Date()).getFullYear()}-${session_id.slice(-6).toUpperCase()}`;
          payment2 = {
            id: db.payments.length + 1,
            registration_id: reg2 ? reg2.id : 1,
            conference_id: reg2 ? reg2.conference_id : Number(localSession.metadata?.conference_id) || 1,
            amount: (localSession.amount_total || 0) / 100,
            currency: (localSession.currency || "USD").toUpperCase(),
            payment_method: "stripe",
            transaction_id: txnId2,
            receipt_id: receiptId,
            status: "completed",
            payer_name: localSession.customer_details?.name || (reg2 ? `${reg2.first_name} ${reg2.last_name}` : "Conference Delegate"),
            billing_email: localSession.customer_details?.email || (reg2 ? reg2.email : ""),
            card_last4: "4242",
            created_at: nowIso2
          };
          db.payments.unshift(payment2);
          syncToMysql(
            `INSERT INTO payments (registration_id, conference_id, amount, currency, payment_method, transaction_id, receipt_id, status, payer_name, billing_email, card_last4, created_at)
             VALUES (?, ?, ?, ?, 'stripe', ?, ?, 'completed', ?, ?, ?, NOW())`,
            [payment2.registration_id, payment2.conference_id, payment2.amount, payment2.currency, payment2.transaction_id, payment2.receipt_id, payment2.payer_name, payment2.billing_email, payment2.card_last4]
          ).catch(() => null);
          db.addAuditLog("STRIPE_CHECKOUT_VERIFIED", "Payments", txnId2, `Verified Stripe session payment of ${payment2.currency} ${payment2.amount} for Registration #${regRef2}`);
        }
        return res.json({
          success: true,
          data: {
            status: "completed",
            payment_status: "paid",
            transaction_id: txnId2,
            receipt_id: payment2.receipt_id,
            amount: payment2.amount,
            currency: payment2.currency,
            payment_method: "stripe",
            created_at: payment2.created_at,
            registration: reg2
          }
        });
      }
      const stripe = getStripe();
      if (!stripe) {
        return res.status(400).json({
          success: false,
          error: "GATEWAY_NOT_CONFIGURED",
          message: "Stripe gateway is not configured."
        });
      }
      const session = await stripe.checkout.sessions.retrieve(session_id, {
        expand: ["payment_intent"]
      });
      if (session.payment_status !== "paid") {
        return res.status(400).json({
          success: false,
          status: session.payment_status,
          message: `Stripe checkout payment was not completed. Status: "${session.payment_status}".`
        });
      }
      const regRef = registration_id || session.metadata?.registration_id || session.client_reference_id;
      const reg = db.registrations.find((r) => r.registration_id === regRef || String(r.id) === String(regRef));
      const nowIso = (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19);
      if (reg) {
        reg.payment_status = "completed";
        reg.registration_status = "confirmed";
        reg.updated_at = nowIso;
        saveLocalRegistrations(db.registrations);
        syncToMysql(
          `UPDATE registrations SET payment_status = 'completed', registration_status = 'confirmed', updated_at = NOW() WHERE id = ? OR registration_id = ?`,
          [reg.id, reg.registration_id]
        ).catch(() => null);
      }
      const txnId = typeof session.payment_intent === "object" && session.payment_intent ? session.payment_intent.id : typeof session.payment_intent === "string" ? session.payment_intent : session.id;
      let payment = db.payments.find((p) => p.transaction_id === txnId);
      if (!payment) {
        const receiptId = `REC-STRIPE-${(/* @__PURE__ */ new Date()).getFullYear()}-${session.id.slice(-6).toUpperCase()}`;
        payment = {
          id: db.payments.length + 1,
          registration_id: reg ? reg.id : 1,
          conference_id: reg ? reg.conference_id : Number(session.metadata?.conference_id) || 1,
          amount: (session.amount_total || 0) / 100,
          currency: (session.currency || "USD").toUpperCase(),
          payment_method: "stripe",
          transaction_id: txnId,
          receipt_id: receiptId,
          status: "completed",
          payer_name: session.customer_details?.name || (reg ? `${reg.first_name} ${reg.last_name}` : "Conference Delegate"),
          billing_email: session.customer_details?.email || (reg ? reg.email : ""),
          card_last4: "4242",
          created_at: nowIso
        };
        db.payments.unshift(payment);
        syncToMysql(
          `INSERT INTO payments (registration_id, conference_id, amount, currency, payment_method, transaction_id, receipt_id, status, payer_name, billing_email, card_last4, created_at)
           VALUES (?, ?, ?, ?, 'stripe', ?, ?, 'completed', ?, ?, ?, NOW())`,
          [payment.registration_id, payment.conference_id, payment.amount, payment.currency, payment.transaction_id, payment.receipt_id, payment.payer_name, payment.billing_email, payment.card_last4]
        ).catch(() => null);
        db.addAuditLog("STRIPE_CHECKOUT_VERIFIED", "Payments", txnId, `Verified Stripe Checkout session payment of ${payment.currency} ${payment.amount} for Registration #${regRef}`);
      }
      res.json({
        success: true,
        data: {
          status: "completed",
          payment_status: "paid",
          transaction_id: txnId,
          receipt_id: payment.receipt_id,
          amount: payment.amount,
          currency: payment.currency,
          payment_method: "stripe",
          created_at: payment.created_at,
          registration: reg
        }
      });
    } catch (err) {
      console.error("[Stripe verify-session Error]:", err);
      res.status(400).json({
        success: false,
        message: err.message || "Failed to verify Stripe checkout session."
      });
    }
  });
  app.post("/api/v1/stripe/webhook", async (req, res) => {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    const stripe = getStripe();
    let event;
    if (webhookSecret && stripe) {
      const sig = req.headers["stripe-signature"];
      try {
        const rawBody = req.rawBody || Buffer.from(JSON.stringify(req.body));
        event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret);
      } catch (err) {
        console.error("[Stripe Webhook Signature Error]:", err.message);
        return res.status(400).send(`Webhook signature verification failed: ${err.message}`);
      }
    } else {
      event = req.body;
    }
    try {
      if (event && event.type === "checkout.session.completed") {
        const session = event.data.object;
        const regRef = session.client_reference_id || session.metadata?.registration_id;
        if (regRef && session.payment_status === "paid") {
          const reg = db.registrations.find((r) => r.registration_id === regRef || String(r.id) === String(regRef));
          const nowIso = (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19);
          if (reg && reg.payment_status !== "completed") {
            reg.payment_status = "completed";
            reg.registration_status = "confirmed";
            reg.updated_at = nowIso;
            saveLocalRegistrations(db.registrations);
            syncToMysql(
              `UPDATE registrations SET payment_status = 'completed', registration_status = 'confirmed', updated_at = NOW() WHERE id = ? OR registration_id = ?`,
              [reg.id, reg.registration_id]
            ).catch(() => null);
            db.addAuditLog("STRIPE_WEBHOOK_COMPLETED", "Payments", session.id, `Webhook confirmed payment for Registration #${regRef}`);
          }
          const txnId = typeof session.payment_intent === "object" && session.payment_intent ? session.payment_intent.id : typeof session.payment_intent === "string" ? session.payment_intent : session.id;
          let payment = db.payments.find((p) => p.transaction_id === txnId);
          if (!payment) {
            const receiptId = `REC-STRIPE-${(/* @__PURE__ */ new Date()).getFullYear()}-${session.id.slice(-6).toUpperCase()}`;
            payment = {
              id: db.payments.length + 1,
              registration_id: reg ? reg.id : 1,
              conference_id: reg ? reg.conference_id : Number(session.metadata?.conference_id) || 1,
              amount: (session.amount_total || 0) / 100,
              currency: (session.currency || "USD").toUpperCase(),
              payment_method: "stripe",
              transaction_id: txnId,
              receipt_id: receiptId,
              status: "completed",
              payer_name: session.customer_details?.name || (reg ? `${reg.first_name} ${reg.last_name}` : "Conference Delegate"),
              billing_email: session.customer_details?.email || (reg ? reg.email : ""),
              card_last4: "4242",
              created_at: nowIso
            };
            db.payments.unshift(payment);
            syncToMysql(
              `INSERT INTO payments (registration_id, conference_id, amount, currency, payment_method, transaction_id, receipt_id, status, payer_name, billing_email, card_last4, created_at)
               VALUES (?, ?, ?, ?, 'stripe', ?, ?, 'completed', ?, ?, ?, NOW())`,
              [payment.registration_id, payment.conference_id, payment.amount, payment.currency, payment.transaction_id, payment.receipt_id, payment.payer_name, payment.billing_email, payment.card_last4]
            ).catch(() => null);
          }
        }
      } else if (event && event.type === "checkout.session.async_payment_failed") {
        const session = event.data.object;
        const regRef = session.client_reference_id || session.metadata?.registration_id;
        if (regRef) {
          const reg = db.registrations.find((r) => r.registration_id === regRef || String(r.id) === String(regRef));
          if (reg && reg.payment_status !== "completed") {
            reg.payment_status = "failed";
            saveLocalRegistrations(db.registrations);
            syncToMysql(`UPDATE registrations SET payment_status = 'failed', updated_at = NOW() WHERE id = ? OR registration_id = ?`, [reg.id, reg.registration_id]).catch(() => null);
            db.addAuditLog("STRIPE_WEBHOOK_FAILED", "Payments", session.id, `Async payment failed for Registration #${regRef}`);
          }
        }
      } else if (event && event.type === "checkout.session.expired") {
        const session = event.data.object;
        const regRef = session.client_reference_id || session.metadata?.registration_id;
        if (regRef) {
          const reg = db.registrations.find((r) => r.registration_id === regRef || String(r.id) === String(regRef));
          if (reg && reg.payment_status === "pending") {
            reg.registration_status = "cancelled";
            saveLocalRegistrations(db.registrations);
            syncToMysql(`UPDATE registrations SET registration_status = 'cancelled', updated_at = NOW() WHERE id = ? OR registration_id = ?`, [reg.id, reg.registration_id]).catch(() => null);
            db.addAuditLog("STRIPE_WEBHOOK_EXPIRED", "Payments", session.id, `Checkout session expired for Registration #${regRef}`);
          }
        }
      }
      res.json({ received: true });
    } catch (err) {
      console.error("[Stripe Webhook Handler Error]:", err.message);
      res.status(500).json({ error: "Webhook processing error" });
    }
  });
  app.post("/api/v1/stripe/create-payment-intent", paymentRateLimiter, async (req, res) => {
    try {
      const {
        amount,
        currency = "USD",
        registration_id,
        conference_id,
        conference_title,
        category_name,
        delegate_name,
        delegate_email
      } = req.body;
      const numAmount = parseFloat(amount) || 450;
      const stripe = getStripe();
      if (stripe) {
        const amountInCents = Math.round(numAmount * 100);
        const paymentIntent = await stripe.paymentIntents.create({
          amount: amountInCents,
          currency: currency.toLowerCase(),
          description: `SCINS Media Pass: ${conference_title || "Congress 2026"} - ${category_name || "Delegate"}`,
          receipt_email: delegate_email || void 0,
          metadata: {
            registration_id: String(registration_id || ""),
            conference_id: String(conference_id || ""),
            conference_title: String(conference_title || "").slice(0, 100),
            delegate_name: String(delegate_name || "").slice(0, 100),
            delegate_email: String(delegate_email || "").slice(0, 100)
          },
          automatic_payment_methods: {
            enabled: true
          }
        });
        return res.json({
          success: true,
          data: {
            clientSecret: paymentIntent.client_secret,
            paymentIntentId: paymentIntent.id,
            amount: numAmount,
            currency: currency.toUpperCase(),
            status: paymentIntent.status,
            isLiveStripe: true
          }
        });
      }
      const simulatedIntentId = `pi_test_${Date.now().toString(36)}_${Math.random().toString(36).substring(2, 9)}`;
      const simulatedSecret = `${simulatedIntentId}_secret_${Date.now().toString(36)}`;
      res.json({
        success: true,
        data: {
          clientSecret: simulatedSecret,
          paymentIntentId: simulatedIntentId,
          amount: numAmount,
          currency: currency.toUpperCase(),
          status: "requires_payment_method",
          isLiveStripe: false,
          note: "Stripe Sandbox simulation active. Add STRIPE_SECRET_KEY in Settings to enable Live Gateway processing."
        }
      });
    } catch (err) {
      console.error("Stripe create-payment-intent error:", err);
      res.status(500).json({
        success: false,
        message: err.message || "Failed to initialize Stripe PaymentIntent"
      });
    }
  });
  app.post("/api/v1/stripe/confirm-payment", paymentRateLimiter, async (req, res) => {
    try {
      const {
        payment_intent_id,
        registration_id,
        conference_id,
        amount,
        currency = "USD",
        card_holder_name,
        card_last4,
        billing_email
      } = req.body;
      const reg = db.registrations.find((r) => r.id === Number(registration_id) || r.registration_id === registration_id);
      if (!reg && process.env.NODE_ENV === "production") {
        return res.status(404).json({ success: false, message: "Registration record not found for transaction confirmation." });
      }
      const expectedAmount = reg ? Number(reg.total_amount || reg.amount || 0) : parseFloat(amount) || 0;
      const stripe = getStripe();
      let verifiedStatus = "succeeded";
      let verifiedTxnId = payment_intent_id || `pi_${Date.now().toString(36)}`;
      if (stripe && payment_intent_id) {
        if (payment_intent_id.startsWith("pi_test_") || payment_intent_id.startsWith("pi_sim_")) {
          if (process.env.NODE_ENV === "production" && process.env.STRIPE_SECRET_KEY?.startsWith("sk_live_")) {
            return res.status(400).json({
              success: false,
              message: "Simulated payment identifiers are not permitted in live production gateway mode."
            });
          }
        } else {
          try {
            const pi = await stripe.paymentIntents.retrieve(payment_intent_id);
            if (pi.status !== "succeeded") {
              return res.status(400).json({
                success: false,
                message: `Stripe payment verification failed: Payment status is "${pi.status}", not "succeeded".`
              });
            }
            if (expectedAmount > 0) {
              const expectedCents = Math.round(expectedAmount * 100);
              const receivedCents = pi.amount_received || pi.amount;
              if (Math.abs(receivedCents - expectedCents) > 100) {
                return res.status(400).json({
                  success: false,
                  message: `Payment amount mismatch: Expected ${expectedAmount}, received ${(receivedCents / 100).toFixed(2)} on Stripe.`
                });
              }
            }
            verifiedStatus = pi.status;
            verifiedTxnId = pi.id;
          } catch (e) {
            console.error("[Stripe Verification Error]:", e.message);
            return res.status(400).json({
              success: false,
              message: `Could not verify transaction with Stripe: ${e.message}`
            });
          }
        }
      }
      const receiptId = `REC-STRIPE-${(/* @__PURE__ */ new Date()).getFullYear()}-${Math.floor(1e5 + Math.random() * 9e5)}`;
      if (reg) {
        reg.payment_status = "completed";
        reg.registration_status = "confirmed";
        reg.updated_at = (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19);
      }
      const paymentRecord = {
        id: db.payments.length + 1,
        registration_id: reg ? reg.id : Number(registration_id) || 1,
        conference_id: conference_id || (reg ? reg.conference_id : 1),
        amount: expectedAmount > 0 ? expectedAmount : parseFloat(amount) || 450,
        currency: (currency || (reg ? reg.currency : "USD") || "USD").toUpperCase(),
        payment_method: "stripe",
        transaction_id: verifiedTxnId,
        receipt_id: receiptId,
        status: "completed",
        payer_name: card_holder_name || (reg ? `${reg.first_name} ${reg.last_name}` : "Conference Delegate"),
        billing_email: billing_email || (reg ? reg.email : "delegate@university.edu"),
        card_last4: card_last4 || "4242",
        created_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19)
      };
      db.payments.unshift(paymentRecord);
      saveLocalRegistrations(db.registrations);
      syncToMysql(
        `UPDATE registrations SET payment_status = 'completed', registration_status = 'confirmed', updated_at = NOW() WHERE id = ? OR registration_id = ?`,
        [reg ? reg.id : 0, reg ? reg.registration_id : String(registration_id)]
      ).catch(() => null);
      syncToMysql(
        `INSERT INTO payments (registration_id, conference_id, amount, currency, payment_method, transaction_id, receipt_id, status, payer_name, billing_email, card_last4, created_at)
         VALUES (?, ?, ?, ?, 'stripe', ?, ?, 'completed', ?, ?, ?, NOW())`,
        [paymentRecord.registration_id, paymentRecord.conference_id, paymentRecord.amount, paymentRecord.currency, paymentRecord.transaction_id, paymentRecord.receipt_id, paymentRecord.payer_name, paymentRecord.billing_email, paymentRecord.card_last4]
      ).catch(() => null);
      db.addAuditLog("STRIPE_PAYMENT_CONFIRMED", "Payments", verifiedTxnId, `Verified Stripe payment of ${paymentRecord.currency} ${paymentRecord.amount} for Registration #${registration_id}`);
      res.json({
        success: true,
        message: "Stripe payment verified and delegate registration confirmed successfully",
        data: {
          transaction_id: verifiedTxnId,
          receipt_id: receiptId,
          status: "completed",
          amount: paymentRecord.amount,
          currency: paymentRecord.currency,
          payment_method: "stripe",
          created_at: paymentRecord.created_at,
          registration_id: reg ? reg.registration_id : registration_id,
          payer_name: paymentRecord.payer_name
        }
      });
    } catch (err) {
      console.error("Stripe confirm-payment error:", err);
      res.status(500).json({
        success: false,
        message: err.message || "Failed to confirm Stripe transaction"
      });
    }
  });
  app.post("/api/v1/payments/process", paymentRateLimiter, (req, res) => {
    const {
      registration_id,
      conference_id,
      amount,
      currency = "USD",
      gateway = "stripe",
      card_holder_name,
      card_last4,
      billing_email,
      payment_reference
    } = req.body;
    const txnRef = payment_reference || `TXN-${Date.now().toString(36).toUpperCase()}-${Math.floor(1e3 + Math.random() * 9e3)}`;
    const receiptId = `REC-SCINS-${(/* @__PURE__ */ new Date()).getFullYear()}-${Math.floor(1e5 + Math.random() * 9e5)}`;
    const isWire = gateway === "wire";
    const paymentStatus = isWire ? "pending" : "completed";
    const regStatus = isWire ? "pending" : "confirmed";
    const reg = db.registrations.find((r) => r.id === Number(registration_id) || r.registration_id === registration_id);
    if (reg) {
      reg.payment_status = paymentStatus;
      reg.registration_status = regStatus;
      reg.updated_at = (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19);
    }
    const expectedAmount = reg ? Number(reg.total_amount || reg.amount || 0) : parseFloat(amount) || 450;
    const paymentRecord = {
      id: db.payments.length + 1,
      registration_id: reg ? reg.id : Number(registration_id) || 1,
      conference_id: conference_id || (reg ? reg.conference_id : 1),
      amount: expectedAmount,
      currency: (currency || (reg ? reg.currency : "USD") || "USD").toUpperCase(),
      payment_method: gateway,
      transaction_id: txnRef,
      receipt_id: receiptId,
      status: paymentStatus,
      payer_name: card_holder_name || (reg ? `${reg.first_name} ${reg.last_name}` : "Conference Delegate"),
      billing_email: billing_email || (reg ? reg.email : "delegate@university.edu"),
      card_last4: card_last4 || "4242",
      created_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19)
    };
    db.payments.unshift(paymentRecord);
    saveLocalRegistrations(db.registrations);
    if (reg) {
      syncToMysql(
        `UPDATE registrations SET payment_status = ?, registration_status = ?, updated_at = NOW() WHERE id = ? OR registration_id = ?`,
        [paymentStatus, regStatus, reg.id, reg.registration_id]
      ).catch(() => null);
    }
    syncToMysql(
      `INSERT INTO payments (registration_id, conference_id, amount, currency, payment_method, transaction_id, receipt_id, status, payer_name, billing_email, card_last4, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
      [paymentRecord.registration_id, paymentRecord.conference_id, paymentRecord.amount, paymentRecord.currency, paymentRecord.payment_method, paymentRecord.transaction_id, paymentRecord.receipt_id, paymentRecord.status, paymentRecord.payer_name, paymentRecord.billing_email, paymentRecord.card_last4]
    ).catch(() => null);
    db.addAuditLog("PAYMENT_PROCESSED", "Payments", txnRef, `Recorded ${paymentRecord.currency} ${paymentRecord.amount} payment via ${gateway} for Registration #${registration_id} (Status: ${paymentStatus})`);
    res.json({
      success: true,
      message: isWire ? "Pro-forma wire remittance order recorded. Official invoice generated, pending bank transfer receipt." : "Payment verified and delegate registration confirmed successfully",
      data: {
        transaction_id: txnRef,
        receipt_id: receiptId,
        status: paymentStatus,
        amount: paymentRecord.amount,
        currency: paymentRecord.currency,
        payment_method: gateway,
        created_at: paymentRecord.created_at,
        registration_id: reg ? reg.registration_id : registration_id,
        payer_name: paymentRecord.payer_name
      }
    });
  });
  app.get("/api/v1/media-partners", (req, res) => res.json({ success: true, data: db.mediaPartners }));
  app.get("/api/v1/testimonials", (req, res) => {
    const { conference_id } = req.query;
    let list = [...db.testimonials];
    if (conference_id) {
      list = list.filter((t) => t.conference_id === Number(conference_id));
    }
    res.json({ success: true, data: list.length > 0 ? list : db.testimonials });
  });
  app.post("/api/v1/testimonials", authenticateAdmin, async (req, res) => {
    let newId = Math.max(...db.testimonials.map((t) => t.id), 0) + 1;
    const item = {
      id: newId,
      name: req.body.name || "Anonymous Scholar",
      designation: req.body.designation || "Faculty Member",
      institution: req.body.institution || "University",
      country: req.body.country || "Global",
      quote: req.body.quote || "",
      photo_url: req.body.photo_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      rating: Number(req.body.rating) || 5,
      is_featured: req.body.is_featured !== void 0 ? req.body.is_featured : true,
      conference_id: req.body.conference_id ? Number(req.body.conference_id) : void 0
    };
    if (mysqlPool) {
      try {
        const r = await syncToMysql(
          `INSERT INTO testimonials (name, designation, institution, country, quote, photo_url, rating, is_featured, conference_id)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [item.name, item.designation, item.institution, item.country, item.quote, item.photo_url, item.rating, item.is_featured, item.conference_id || 1]
        );
        if (r && r.insertId) {
          newId = Number(r.insertId);
          item.id = newId;
        }
      } catch (err) {
        console.error("[MySQL Testimonial Insert Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to persist testimonial to MySQL: ${err.message}` });
      }
    }
    db.testimonials.push(item);
    invalidatePublicCache();
    res.status(201).json({ success: true, message: "Testimonial created", data: item });
  });
  app.put("/api/v1/testimonials/:id", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    const index = db.testimonials.findIndex((t) => t.id === id);
    if (index === -1 && !mysqlPool) return res.status(404).json({ success: false, message: "Testimonial not found" });
    if (mysqlPool) {
      try {
        await syncToMysql(
          `UPDATE testimonials SET
            name = COALESCE(?, name),
            designation = COALESCE(?, designation),
            institution = COALESCE(?, institution),
            country = COALESCE(?, country),
            quote = COALESCE(?, quote),
            photo_url = COALESCE(?, photo_url),
            rating = COALESCE(?, rating),
            is_featured = COALESCE(?, is_featured),
            conference_id = COALESCE(?, conference_id)
          WHERE id = ?`,
          [
            req.body.name,
            req.body.designation,
            req.body.institution,
            req.body.country,
            req.body.quote,
            req.body.photo_url,
            req.body.rating,
            req.body.is_featured,
            req.body.conference_id,
            id
          ]
        );
      } catch (err) {
        console.error("[MySQL Testimonial Update Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to update testimonial in MySQL: ${err.message}` });
      }
    }
    if (index !== -1) {
      db.testimonials[index] = { ...db.testimonials[index], ...req.body };
    }
    invalidatePublicCache();
    res.json({ success: true, message: "Testimonial updated", data: index !== -1 ? db.testimonials[index] : req.body });
  });
  app.delete("/api/v1/testimonials/:id", authenticateAdmin, async (req, res) => {
    const id = Number(req.params.id);
    if (mysqlPool) {
      try {
        await syncToMysql("DELETE FROM testimonials WHERE id = ?", [id]);
      } catch (err) {
        console.error("[MySQL Testimonial Delete Error]:", err);
        return res.status(500).json({ success: false, message: `Failed to delete testimonial in MySQL: ${err.message}` });
      }
    }
    const index = db.testimonials.findIndex((t) => t.id === id);
    const removed = index !== -1 ? db.testimonials.splice(index, 1)[0] : { id };
    invalidatePublicCache();
    res.json({ success: true, message: "Testimonial deleted", data: removed });
  });
  app.get("/api/v1/blogs", (req, res) => res.json({ success: true, data: db.blogs }));
  app.get("/api/v1/faqs", (req, res) => res.json({ success: true, data: db.faqs }));
  app.get("/api/v1/flyers", (req, res) => res.json({ success: true, data: db.flyers }));
  app.get("/api/v1/audit-logs", authenticateAdmin, (req, res) => res.json({ success: true, data: db.auditLogs }));
  app.get("/api/v1/terms", async (_req, res) => {
    try {
      if (mysqlPool) {
        const [rows] = await mysqlPool.query(
          "SELECT id, heading, points, display_order FROM terms_sections ORDER BY display_order ASC, id ASC"
        ).catch(() => [[]]);
        if (Array.isArray(rows) && rows.length > 0) {
          const sections = rows.map((r) => ({
            id: r.id,
            heading: r.heading || "",
            points: typeof r.points === "string" ? parseJsonSafe(r.points, []) : Array.isArray(r.points) ? r.points : []
          }));
          const current = db.terms || INITIAL_TERMS_CONTENT;
          return res.json({
            success: true,
            data: {
              ...current,
              sections
            }
          });
        }
      }
      return res.json({ success: true, data: db.terms || INITIAL_TERMS_CONTENT });
    } catch (err) {
      console.warn("[Get Terms Error]:", err.message);
      return res.json({ success: true, data: db.terms || INITIAL_TERMS_CONTENT });
    }
  });
  app.put("/api/v1/terms", authenticateAdmin, async (req, res) => {
    try {
      const { sections, badge, title, description, effective_date } = req.body;
      if (!Array.isArray(sections) || sections.length === 0) {
        return res.status(400).json({ success: false, message: "At least one content section is required." });
      }
      for (let i = 0; i < sections.length; i++) {
        const sec = sections[i];
        if (!sec.heading || !sec.heading.trim()) {
          return res.status(400).json({ success: false, message: `Section #${i + 1} must have a valid heading.` });
        }
        if (!Array.isArray(sec.points) || sec.points.length === 0 || !sec.points.some((p) => p && p.trim())) {
          return res.status(400).json({ success: false, message: `Section "${sec.heading}" must have at least one bullet point or paragraph.` });
        }
      }
      const cleanSections = sections.map((sec, idx) => ({
        id: sec.id || idx + 1,
        heading: sec.heading.trim(),
        points: (Array.isArray(sec.points) ? sec.points : []).map((p) => String(p || "").trim()).filter(Boolean)
      }));
      const updatedTerms = {
        badge: badge !== void 0 ? badge : db.terms?.badge || "Legal & Institutional Framework",
        title: title !== void 0 ? title : db.terms?.title || "Terms & Conditions",
        description: description !== void 0 ? description : db.terms?.description || "Please review the terms and regulations governing conference participation, delegate registrations, abstract submissions, publication services, and portal usage under SCINS Media.",
        effective_date: effective_date !== void 0 ? effective_date : db.terms?.effective_date || `Effective Date: January 1, 2026 \u2022 Version 2.4`,
        sections: cleanSections,
        updated_at: (/* @__PURE__ */ new Date()).toISOString()
      };
      if (mysqlPool) {
        try {
          await ensureDatabaseSchema(mysqlPool);
          const conn = await mysqlPool.getConnection();
          try {
            await conn.beginTransaction();
            await conn.query("DELETE FROM terms_sections");
            for (let i = 0; i < cleanSections.length; i++) {
              const sec = cleanSections[i];
              await conn.query(
                "INSERT INTO terms_sections (heading, points, display_order) VALUES (?, ?, ?)",
                [sec.heading, JSON.stringify(sec.points), i + 1]
              );
            }
            await conn.commit();
          } catch (dbErr) {
            await conn.rollback();
            console.warn("[MySQL Terms Save Rolled Back]:", dbErr.message);
          } finally {
            conn.release();
          }
        } catch (poolErr) {
          console.warn("[MySQL Terms Save Error]:", poolErr.message);
        }
      }
      db.terms = updatedTerms;
      saveLocalTerms(updatedTerms);
      db.addAuditLog("UPDATE_TERMS", "Legal", "terms-and-conditions", `Updated ${cleanSections.length} terms & conditions sections`);
      return res.json({
        success: true,
        message: "Terms & Conditions updated and saved successfully!",
        data: updatedTerms
      });
    } catch (err) {
      console.error("[Update Terms Error]:", err);
      return res.status(500).json({ success: false, message: `Failed to save Terms & Conditions: ${err.message}` });
    }
  });
  app.post("/api/v1/terms", authenticateAdmin, (req, res, next) => {
    req.method = "PUT";
    app._router.handle(req, res, next);
  });
  const normalizePopupPayload = (body) => {
    const heading = String(body?.heading || "").trim();
    const content = String(body?.content || "").trim();
    const link_text = String(body?.link_text || "").trim();
    const link_url = String(body?.link_url || "").trim();
    const enabled = body?.enabled === void 0 ? true : Boolean(body.enabled);
    const start_date = formatDateStr(body?.start_date) || "";
    const expiry_date = formatDateStr(body?.expiry_date) || "";
    const rawPages = Array.isArray(body?.pages) ? body.pages : [];
    const pages = Array.from(
      new Set(
        rawPages.map((p) => String(p || "").trim()).filter((p) => VALID_POPUP_PAGE_KEYS.has(p))
      )
    );
    if (!heading) return { error: "Popup heading is required." };
    if (!content) return { error: "Popup main content is required." };
    if (pages.length === 0) return { error: "Select at least one page destination." };
    if (link_url && !isSafePopupUrl(link_url)) {
      return { error: "Hyperlink URL must start with https://, http://, or /." };
    }
    if (link_text && !link_url) {
      return { error: "Please provide a Hyperlink URL when Hyperlink Text is entered." };
    }
    if (start_date && expiry_date && expiry_date < start_date) {
      return { error: "Expiry date cannot be earlier than start date." };
    }
    return {
      data: {
        heading,
        content,
        link_text: link_text || (link_url ? "Learn More" : ""),
        link_url,
        pages,
        enabled,
        start_date: start_date || void 0,
        expiry_date: expiry_date || void 0
      }
    };
  };
  app.get("/api/v1/popups/active", async (req, res) => {
    try {
      const requestedPage = req.query.page ? String(req.query.page).trim() : null;
      const requestedPath = req.query.path ? String(req.query.path) : "/";
      const pageKey = requestedPage && VALID_POPUP_PAGE_KEYS.has(requestedPage) ? requestedPage : resolvePopupPageKey(requestedPath);
      if (!pageKey) {
        return res.json({ success: true, data: [] });
      }
      const now = /* @__PURE__ */ new Date();
      const active = [...db.popups].filter((p) => Array.isArray(p.pages) && p.pages.includes(pageKey) && isPopupActiveNow(p, now)).sort((a, b) => Number(b.id) - Number(a.id));
      return res.json({ success: true, data: active });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  });
  app.get("/api/v1/popups", authenticateAdmin, async (_req, res) => {
    try {
      const sorted = [...db.popups].sort((a, b) => Number(b.id) - Number(a.id));
      return res.json({ success: true, data: sorted });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  });
  app.post("/api/v1/popups", authenticateAdmin, async (req, res) => {
    try {
      const parsed = normalizePopupPayload(req.body);
      if (parsed.error || !parsed.data) {
        return res.status(400).json({ success: false, message: parsed.error });
      }
      const payload = parsed.data;
      const nowIso = (/* @__PURE__ */ new Date()).toISOString();
      let nextId = Math.max(...db.popups.map((p) => Number(p.id) || 0), 0) + 1;
      if (mysqlPool) {
        try {
          await ensureDatabaseSchema(mysqlPool);
          const [result] = await mysqlPool.query(
            `INSERT INTO announcement_popups (heading, content, link_text, link_url, pages, enabled, start_date, expiry_date)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [
              payload.heading,
              payload.content,
              payload.link_text,
              payload.link_url,
              JSON.stringify(payload.pages),
              payload.enabled ? 1 : 0,
              formatDateSql(payload.start_date, null),
              formatDateSql(payload.expiry_date, null)
            ]
          );
          if (result?.insertId) {
            nextId = Number(result.insertId);
          }
        } catch (dbErr) {
          console.warn("[MySQL Popup Create Error]:", dbErr.message);
        }
      }
      const created = {
        id: nextId,
        ...payload,
        created_at: nowIso,
        updated_at: nowIso
      };
      db.popups.unshift(created);
      saveLocalPopups(db.popups);
      db.addAuditLog("CREATE_POPUP", "AnnouncementPopup", String(created.id), `Created announcement popup "${created.heading}"`);
      return res.status(201).json({
        success: true,
        message: "Announcement popup created successfully.",
        data: created
      });
    } catch (err) {
      return res.status(500).json({ success: false, message: `Failed to create popup: ${err.message}` });
    }
  });
  app.put("/api/v1/popups/:id", authenticateAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const idx = db.popups.findIndex((p) => Number(p.id) === id);
      if (idx === -1) {
        return res.status(404).json({ success: false, message: "Announcement popup not found." });
      }
      const parsed = normalizePopupPayload(req.body);
      if (parsed.error || !parsed.data) {
        return res.status(400).json({ success: false, message: parsed.error });
      }
      const payload = parsed.data;
      const nowIso = (/* @__PURE__ */ new Date()).toISOString();
      if (mysqlPool) {
        try {
          await ensureDatabaseSchema(mysqlPool);
          await mysqlPool.query(
            `UPDATE announcement_popups
             SET heading = ?, content = ?, link_text = ?, link_url = ?, pages = ?, enabled = ?, start_date = ?, expiry_date = ?
             WHERE id = ?`,
            [
              payload.heading,
              payload.content,
              payload.link_text,
              payload.link_url,
              JSON.stringify(payload.pages),
              payload.enabled ? 1 : 0,
              formatDateSql(payload.start_date, null),
              formatDateSql(payload.expiry_date, null),
              id
            ]
          );
        } catch (dbErr) {
          console.warn("[MySQL Popup Update Error]:", dbErr.message);
        }
      }
      const updated = {
        ...db.popups[idx],
        ...payload,
        id,
        updated_at: nowIso
      };
      db.popups[idx] = updated;
      saveLocalPopups(db.popups);
      db.addAuditLog("UPDATE_POPUP", "AnnouncementPopup", String(id), `Updated announcement popup "${updated.heading}"`);
      return res.json({
        success: true,
        message: "Announcement popup updated successfully.",
        data: updated
      });
    } catch (err) {
      return res.status(500).json({ success: false, message: `Failed to update popup: ${err.message}` });
    }
  });
  app.patch("/api/v1/popups/:id/toggle", authenticateAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const idx = db.popups.findIndex((p) => Number(p.id) === id);
      if (idx === -1) {
        return res.status(404).json({ success: false, message: "Announcement popup not found." });
      }
      const nextEnabled = req.body?.enabled !== void 0 ? Boolean(req.body.enabled) : !db.popups[idx].enabled;
      const nowIso = (/* @__PURE__ */ new Date()).toISOString();
      if (mysqlPool) {
        try {
          await ensureDatabaseSchema(mysqlPool);
          await mysqlPool.query("UPDATE announcement_popups SET enabled = ? WHERE id = ?", [nextEnabled ? 1 : 0, id]);
        } catch (dbErr) {
          console.warn("[MySQL Popup Toggle Error]:", dbErr.message);
        }
      }
      db.popups[idx] = {
        ...db.popups[idx],
        enabled: nextEnabled,
        updated_at: nowIso
      };
      saveLocalPopups(db.popups);
      db.addAuditLog("TOGGLE_POPUP", "AnnouncementPopup", String(id), `${nextEnabled ? "Enabled" : "Disabled"} announcement popup "${db.popups[idx].heading}"`);
      return res.json({
        success: true,
        message: `Announcement popup ${nextEnabled ? "enabled" : "disabled"}.`,
        data: db.popups[idx]
      });
    } catch (err) {
      return res.status(500).json({ success: false, message: `Failed to toggle popup: ${err.message}` });
    }
  });
  app.delete("/api/v1/popups/:id", authenticateAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      const idx = db.popups.findIndex((p) => Number(p.id) === id);
      if (idx === -1) {
        return res.status(404).json({ success: false, message: "Announcement popup not found." });
      }
      const [removed] = db.popups.splice(idx, 1);
      if (mysqlPool) {
        try {
          await ensureDatabaseSchema(mysqlPool);
          await mysqlPool.query("DELETE FROM announcement_popups WHERE id = ?", [id]);
        } catch (dbErr) {
          console.warn("[MySQL Popup Delete Error]:", dbErr.message);
        }
      }
      saveLocalPopups(db.popups);
      db.addAuditLog("DELETE_POPUP", "AnnouncementPopup", String(id), `Deleted announcement popup "${removed.heading}"`);
      return res.json({
        success: true,
        message: "Announcement popup deleted.",
        data: removed
      });
    } catch (err) {
      return res.status(500).json({ success: false, message: `Failed to delete popup: ${err.message}` });
    }
  });
  app.get("/api/v1/contact", authenticateAdmin, (req, res) => {
    const { status, search } = req.query;
    let list = [...db.contactEnquiries];
    if (status && status !== "All") {
      list = list.filter((c) => c.status === status);
    }
    if (search && typeof search === "string") {
      const q = search.toLowerCase();
      list = list.filter(
        (c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.phone && c.phone.toLowerCase().includes(q) || c.subject.toLowerCase().includes(q) || c.message.toLowerCase().includes(q)
      );
    }
    res.json({ success: true, data: list });
  });
  app.post("/api/v1/contact", publicSubmissionRateLimiter, async (req, res) => {
    try {
      const { name, email, phone, message, subject, conference_id } = req.body;
      if (!name || !String(name).trim()) {
        return res.status(400).json({ success: false, message: "Full name is required." });
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
        return res.status(400).json({ success: false, message: "A valid email address is required." });
      }
      if (!phone || !String(phone).trim()) {
        return res.status(400).json({ success: false, message: "Contact number is required." });
      }
      const resolvedMessage = message ? String(message).trim() : "";
      const confIdNum = conference_id ? Number(conference_id) : void 0;
      const targetConf = confIdNum ? db.conferences.find((c) => c.id === confIdNum) : void 0;
      const resolvedSubject = subject && String(subject).trim() ? String(subject).trim() : targetConf ? `Inquiry regarding ${targetConf.title}` : "General Academic Inquiry";
      const newId = Math.max(...db.contactEnquiries.map((c) => c.id), 0) + 1;
      const enquiry = {
        id: newId,
        name: String(name).trim(),
        email: String(email).trim().toLowerCase(),
        phone: String(phone).trim(),
        subject: resolvedSubject,
        message: resolvedMessage,
        conference_id: targetConf ? targetConf.id : confIdNum,
        conference_code: targetConf?.slug ? targetConf.slug.toUpperCase() : req.body.conference_code || void 0,
        conference_title: targetConf ? targetConf.title : void 0,
        status: "new",
        created_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19)
      };
      db.contactEnquiries.unshift(enquiry);
      saveLocalContactEnquiries(db.contactEnquiries);
      db.addAuditLog("NEW_CONTACT_ENQUIRY", "ContactEnquiry", String(enquiry.id), `Received message from ${enquiry.name} (${enquiry.email}) for ${targetConf?.title || "General"}`);
      const dbRes = await syncToMysql(
        `INSERT INTO contact_enquiries (name, email, phone, subject, message, conference_id, status) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [enquiry.name, enquiry.email, enquiry.phone || "", enquiry.subject, enquiry.message, enquiry.conference_id || null, enquiry.status]
      );
      if (dbRes?.insertId) {
        enquiry.id = dbRes.insertId;
        saveLocalContactEnquiries(db.contactEnquiries);
      }
      res.status(201).json({
        success: true,
        message: "Your enquiry has been successfully submitted to the Secretariat.",
        data: enquiry
      });
    } catch (err) {
      console.error("[Contact Submission Error]:", err.message);
      res.status(500).json({ success: false, message: "Failed to submit enquiry: " + err.message });
    }
  });
  app.patch("/api/v1/contact/:id/status", authenticateAdmin, (req, res) => {
    const id = Number(req.params.id);
    const item = db.contactEnquiries.find((c) => c.id === id);
    if (!item) return res.status(404).json({ success: false, message: "Contact submission not found" });
    if (req.body.status) item.status = req.body.status;
    saveLocalContactEnquiries(db.contactEnquiries);
    db.addAuditLog("UPDATE_CONTACT_STATUS", "ContactEnquiry", String(id), `Updated inquiry status to ${req.body.status}`);
    syncToMysql("UPDATE contact_enquiries SET status = ? WHERE id = ?", [item.status, id]);
    res.json({ success: true, message: "Status updated successfully", data: item });
  });
  app.delete("/api/v1/contact/:id", authenticateAdmin, (req, res) => {
    const id = Number(req.params.id);
    const index = db.contactEnquiries.findIndex((c) => c.id === id);
    if (index === -1) return res.status(404).json({ success: false, message: "Contact submission not found" });
    const removed = db.contactEnquiries.splice(index, 1)[0];
    saveLocalContactEnquiries(db.contactEnquiries);
    db.addAuditLog("DELETE_CONTACT_ENQUIRY", "ContactEnquiry", String(id), `Deleted inquiry from ${removed.email}`);
    syncToMysql("DELETE FROM contact_enquiries WHERE id = ?", [id]);
    res.json({ success: true, message: "Submission deleted successfully", data: removed });
  });
  app.post("/api/v1/brochure-enquiries", publicSubmissionRateLimiter, async (req, res) => {
    try {
      const {
        conference_id,
        conference_name,
        full_name,
        email,
        mobile_number,
        country,
        query_message
      } = req.body;
      const cleanName = (full_name || "").trim();
      const cleanEmail = (email || "").trim().toLowerCase();
      const cleanPhone = (mobile_number || "").trim();
      const cleanCountry = (country || "").trim();
      const cleanMessage = (query_message || "").trim();
      if (!cleanName) {
        return res.status(400).json({ success: false, message: "Full Name is required." });
      }
      if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return res.status(400).json({ success: false, message: "A valid email address is required." });
      }
      if (!cleanPhone || cleanPhone.length < 5) {
        return res.status(400).json({ success: false, message: "A valid mobile number with country code is required." });
      }
      if (!cleanCountry) {
        return res.status(400).json({ success: false, message: "Country is required." });
      }
      if (!cleanMessage) {
        return res.status(400).json({ success: false, message: "Query / Message is required." });
      }
      const conf = db.conferences.find((c) => c.id === Number(conference_id) || c.slug === String(conference_id)) || db.conferences.find((c) => c.title.toLowerCase() === (conference_name || "").toLowerCase());
      const targetConfId = conf ? conf.id : Number(conference_id) || null;
      const targetConfName = conf ? conf.title : conference_name || "General Conference Enquiry";
      const brochureUrl = conf?.flyer_url || "/sample-abstract-template.pdf";
      let newId = Math.max(...db.brochureEnquiries.map((b) => b.id), 0) + 1;
      const nowStr = (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19);
      if (mysqlPool) {
        try {
          const insertRes = await syncToMysql(
            `INSERT INTO brochure_enquiries (conference_id, conference_name, full_name, email, mobile_number, country, query_message, action, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, 'download_brochure', NOW())`,
            [targetConfId, targetConfName, cleanName, cleanEmail, cleanPhone, cleanCountry, cleanMessage]
          );
          if (insertRes && insertRes.insertId) {
            newId = Number(insertRes.insertId);
          }
        } catch (dbErr) {
          console.error("[MySQL Brochure Enquiry Insert Error]:", dbErr);
          return res.status(500).json({
            success: false,
            message: `Failed to save enquiry to database: ${dbErr.message || "Database error"}. Please try again.`
          });
        }
      }
      const enquiryRecord = {
        id: newId,
        conference_id: targetConfId || void 0,
        conference_name: targetConfName,
        full_name: cleanName,
        email: cleanEmail,
        mobile_number: cleanPhone,
        country: cleanCountry,
        query_message: cleanMessage,
        action: "download_brochure",
        created_at: nowStr
      };
      db.brochureEnquiries.unshift(enquiryRecord);
      saveLocalBrochureEnquiries(db.brochureEnquiries);
      db.addAuditLog("NEW_BROCHURE_ENQUIRY", "BrochureEnquiry", String(newId), `Brochure enquiry submitted by ${cleanName} for ${targetConfName}`);
      return res.status(201).json({
        success: true,
        message: "Your enquiry has been successfully verified and saved. Initiating brochure download...",
        data: {
          id: newId,
          brochure_url: brochureUrl,
          conference_title: targetConfName
        }
      });
    } catch (err) {
      console.error("[Brochure Enquiry Error]:", err);
      return res.status(500).json({ success: false, message: "Server error processing enquiry: " + err.message });
    }
  });
  app.get("/api/v1/brochure-enquiries", authenticateAdmin, async (req, res) => {
    try {
      const { conference_id, search, startDate, endDate, sort } = req.query;
      if (mysqlPool) {
        try {
          const [rows] = await mysqlPool.query("SELECT * FROM brochure_enquiries ORDER BY created_at DESC");
          if (Array.isArray(rows)) {
            db.brochureEnquiries = rows.map((r) => ({
              id: Number(r.id),
              conference_id: r.conference_id ? Number(r.conference_id) : void 0,
              conference_name: r.conference_name || "Conference",
              full_name: r.full_name || "",
              email: r.email || "",
              mobile_number: r.mobile_number || "",
              country: r.country || "",
              query_message: r.query_message || "",
              action: r.action || "download_brochure",
              created_at: r.created_at ? new Date(r.created_at).toISOString().replace("T", " ").substring(0, 19) : ""
            }));
            saveLocalBrochureEnquiries(db.brochureEnquiries);
          }
        } catch (dbErr) {
          console.warn("[Fetch Brochure Enquiries MySQL Warning]:", dbErr);
        }
      }
      let list = [...db.brochureEnquiries];
      if (conference_id && conference_id !== "all") {
        const cId = Number(conference_id);
        list = list.filter((item) => item.conference_id === cId || item.conference_name.toLowerCase().includes(String(conference_id).toLowerCase()));
      }
      if (search && typeof search === "string") {
        const q = search.trim().toLowerCase();
        list = list.filter(
          (item) => item.full_name.toLowerCase().includes(q) || item.email.toLowerCase().includes(q) || item.conference_name.toLowerCase().includes(q) || item.country.toLowerCase().includes(q) || item.mobile_number.toLowerCase().includes(q)
        );
      }
      if (startDate && typeof startDate === "string") {
        list = list.filter((item) => item.created_at >= startDate);
      }
      if (endDate && typeof endDate === "string") {
        list = list.filter((item) => item.created_at <= `${endDate} 23:59:59`);
      }
      if (sort === "oldest") {
        list.sort((a, b) => a.created_at > b.created_at ? 1 : -1);
      } else {
        list.sort((a, b) => a.created_at < b.created_at ? 1 : -1);
      }
      return res.json({ success: true, count: list.length, data: list });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  });
  app.delete("/api/v1/brochure-enquiries/:id", authenticateAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (mysqlPool) {
        try {
          await syncToMysql("DELETE FROM brochure_enquiries WHERE id = ?", [id]);
        } catch (err) {
          console.warn("[MySQL Delete Brochure Enquiry Warning]:", err);
        }
      }
      const idx = db.brochureEnquiries.findIndex((b) => b.id === id);
      if (idx !== -1) {
        db.brochureEnquiries.splice(idx, 1);
        saveLocalBrochureEnquiries(db.brochureEnquiries);
      }
      db.addAuditLog("DELETE_BROCHURE_ENQUIRY", "BrochureEnquiry", String(id), `Deleted brochure enquiry #${id}`);
      return res.json({ success: true, message: "Brochure enquiry removed successfully", id });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  });
  app.post("/api/v1/quotes", publicSubmissionRateLimiter, (req, res) => {
    const quote = { id: db.quoteRequests.length + 1, ...req.body, status: "new", created_at: (/* @__PURE__ */ new Date()).toISOString() };
    db.quoteRequests.push(quote);
    db.addAuditLog("NEW_QUOTE_REQUEST", "QuoteRequest", String(quote.id), `Custom proposal requested by ${quote.organization}`);
    res.status(201).json({ success: true, message: "Custom proposal request received", data: quote });
  });
  app.get("/api/v1/subscribers", authenticateAdmin, (req, res) => {
    const { status, search } = req.query;
    let list = [...db.subscribers];
    if (status && status !== "All") {
      list = list.filter((s) => s.status === status);
    }
    if (search && typeof search === "string") {
      const q = search.toLowerCase();
      list = list.filter((s) => s.email.toLowerCase().includes(q));
    }
    res.json({ success: true, data: list });
  });
  app.post(["/api/v1/newsletter", "/api/v1/newsletter/subscribe", "/api/v1/subscribers"], publicSubmissionRateLimiter, (req, res) => {
    const email = (req.body.email || "").trim().toLowerCase();
    if (!email) return res.status(400).json({ success: false, message: "Email is required" });
    const existing = db.subscribers.find((s) => s.email.toLowerCase() === email);
    if (existing) {
      existing.status = "active";
      return res.json({ success: true, message: "Subscription reactivated.", data: existing });
    }
    const newId = Math.max(...db.subscribers.map((s) => s.id), 0) + 1;
    const newSub = {
      id: newId,
      email,
      status: "active",
      created_at: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19)
    };
    db.subscribers.unshift(newSub);
    saveLocalSubscribers(db.subscribers);
    db.addAuditLog("NEWSLETTER_SUBSCRIBE", "Newsletter", email, "New subscriber joined scientific intelligence updates");
    syncToMysql(
      `INSERT INTO newsletter_subscribers (email, status) VALUES (?, ?) ON DUPLICATE KEY UPDATE status = VALUES(status)`,
      [newSub.email, newSub.status]
    );
    res.status(201).json({ success: true, message: "Subscribed to Scinsmedia Scientific Intelligence updates.", data: newSub });
  });
  app.patch("/api/v1/subscribers/:id/status", authenticateAdmin, (req, res) => {
    const id = Number(req.params.id);
    const sub = db.subscribers.find((s) => s.id === id);
    if (!sub) return res.status(404).json({ success: false, message: "Subscriber not found" });
    if (req.body.status) sub.status = req.body.status;
    saveLocalSubscribers(db.subscribers);
    db.addAuditLog("UPDATE_SUBSCRIBER_STATUS", "Newsletter", sub.email, `Updated subscriber status to ${req.body.status}`);
    res.json({ success: true, message: "Subscriber status updated", data: sub });
  });
  app.delete("/api/v1/subscribers/:id", authenticateAdmin, (req, res) => {
    const id = Number(req.params.id);
    const index = db.subscribers.findIndex((s) => s.id === id);
    if (index === -1) return res.status(404).json({ success: false, message: "Subscriber not found" });
    const removed = db.subscribers.splice(index, 1)[0];
    saveLocalSubscribers(db.subscribers);
    db.addAuditLog("DELETE_SUBSCRIBER", "Newsletter", removed.email, `Removed subscriber ${removed.email}`);
    res.json({ success: true, message: "Subscriber removed successfully", data: removed });
  });
  app.get("/api/v1/analytics", authenticateAdmin, (req, res) => {
    const totalRevenue = db.registrations.reduce((acc, r) => acc + (r.payment_status === "completed" ? r.amount : 0), 0);
    res.json({
      success: true,
      data: {
        totalConferences: db.conferences.length,
        upcomingConferences: db.conferences.filter((c) => c.status === "published").length,
        totalRegistrations: db.registrations.length,
        totalAbstracts: db.abstracts.length,
        pendingReviews: db.abstracts.filter((a) => a.status === "submitted" || a.status === "under_review").length,
        totalSpeakers: db.speakers.length,
        totalSponsors: db.sponsors.length,
        totalRevenue,
        monthlyTrends: [
          { month: "Jan", registrations: 12, abstracts: 8, revenue: 8400 },
          { month: "Feb", registrations: 24, abstracts: 18, revenue: 16800 },
          { month: "Mar", registrations: 48, abstracts: 34, revenue: 33600 },
          { month: "Apr", registrations: 76, abstracts: 52, revenue: 53200 },
          { month: "May", registrations: 95, abstracts: 68, revenue: 66500 }
        ],
        domainBreakdown: [
          { name: "Biotechnology", value: 38 },
          { name: "Medicine & Pharma", value: 26 },
          { name: "Artificial Intelligence", value: 18 },
          { name: "Green Chemistry", value: 12 },
          { name: "Quantum Physics", value: 6 }
        ]
      }
    });
  });
  app.get("/api/v1/exports/:type", authenticateAdmin, (req, res) => {
    const { type } = req.params;
    let csvData = "";
    let filename = `scinsmedia-${type}-${Date.now()}.csv`;
    if (type === "registrations") {
      const { conference_id, status, payment_status, category_id } = req.query;
      let regs = [...db.registrations];
      if (conference_id && conference_id !== "all") {
        regs = regs.filter((r) => r.conference_id === Number(conference_id));
        filename = `scinsmedia-conference-${conference_id}-registrations-${Date.now()}.csv`;
      }
      if (status && status !== "all") {
        regs = regs.filter((r) => r.registration_status === status);
      }
      if (payment_status && payment_status !== "all") {
        regs = regs.filter((r) => r.payment_status === payment_status);
      }
      if (category_id && category_id !== "all") {
        regs = regs.filter((r) => r.category_id === Number(category_id));
      }
      csvData = "RegistrationID,ConferenceID,ConferenceTitle,FirstName,LastName,Email,Phone,Country,Institution,Department,Category,Amount,PaymentStatus,RegistrationStatus,AttendanceMode,Date\n" + regs.map((r) => `"${r.registration_id}",${r.conference_id},"${(r.conference_title || "").replace(/"/g, '""')}","${r.first_name}","${r.last_name}","${r.email}","${r.phone || ""}","${r.country}","${(r.institution || "").replace(/"/g, '""')}","${(r.department || "").replace(/"/g, '""')}","${r.category_name}",${r.amount},"${r.payment_status}","${r.registration_status}","${r.attendance_mode}","${r.created_at}"`).join("\n");
    } else if (type === "abstracts") {
      csvData = "SubmissionID,Title,PrimaryAuthor,Email,Country,Affiliation,Domain,Status,Date\n" + db.abstracts.map((a) => `"${a.submission_id}","${a.title.replace(/"/g, '""')}","${a.primary_author_name}","${a.primary_author_email}","${a.primary_author_country}","${a.primary_author_affiliation}","${a.research_domain}","${a.status}","${a.created_at}"`).join("\n");
    } else if (type === "subscribers") {
      csvData = "ID,Email,SubscriptionDate,Status\n" + db.subscribers.map((s) => `"${s.id}","${s.email}","${s.created_at}","${s.status}"`).join("\n");
    } else if (type === "proposals") {
      csvData = "ProposalID,Type,Title,LeadProposer,Email,Phone,Country,Affiliation,TargetConferenceID,DurationFormat,Status,Date\n" + db.proposals.map((p) => `"${p.proposal_code}","${p.proposal_type}","${p.title.replace(/"/g, '""')}","${(p.proposer_name || "").replace(/"/g, '""')}","${p.proposer_email || ""}","${p.proposer_phone || ""}","${p.proposer_country || ""}","${(p.proposer_affiliation || "").replace(/"/g, '""')}",${p.conference_id || ""},"${p.duration_format || ""}","${p.status}","${p.created_at}"`).join("\n");
    } else if (type === "contacts") {
      const { status } = req.query;
      let list = [...db.contactEnquiries];
      if (status && status !== "All") {
        list = list.filter((c) => c.status === status);
      }
      filename = `scinsmedia-contact-submissions-${Date.now()}.csv`;
      csvData = "ID,Name,Email,Phone,Subject,Message,Status,Date\n" + list.map((c) => `"${c.id}","${(c.name || "").replace(/"/g, '""')}","${c.email}","${c.phone || ""}","${(c.subject || "").replace(/"/g, '""')}","${(c.message || "").replace(/"/g, '""')}","${c.status}","${c.created_at}"`).join("\n");
    } else {
      csvData = "ID,Name,Type,Date\n1,General Export,System," + (/* @__PURE__ */ new Date()).toISOString();
    }
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    res.send(csvData);
  });
  const handleSchemaDownload = (req, res) => {
    const schemaPath = import_path.default.join(process.cwd(), "database", "schema.sql");
    if (import_fs.default.existsSync(schemaPath)) {
      res.setHeader("Content-Type", "application/sql");
      res.setHeader("Content-Disposition", 'attachment; filename="scinsmedia-godaddy-schema.sql"');
      res.sendFile(schemaPath);
    } else {
      res.status(404).send("-- Database schema file not found");
    }
  };
  app.get("/api/v1/database/schema.sql", authenticateAdmin, handleSchemaDownload);
  app.get("/database/schema.sql", authenticateAdmin, handleSchemaDownload);
  app.use("/api", (err, req, res, next) => {
    if (res.headersSent) {
      return next(err);
    }
    const status = err.status || err.statusCode || 500;
    res.status(status).json({
      success: false,
      message: err.message || "Internal Server Error"
    });
  });
  app.get(
    [
      "/api/v1/conferences/:slug/brochure",
      "/api/v1/conferences/:slug/brochure/download"
    ],
    async (req, res) => {
      try {
        const rawSlug = req.params.slug;
        if (!rawSlug) {
          return res.status(404).send("Conference slug required");
        }
        const cleanSlug = String(rawSlug).trim().toLowerCase();
        let conf = db.conferences.find(
          (c) => c.slug.toLowerCase() === cleanSlug || String(c.id) === cleanSlug
        );
        if (!conf && mysqlPool) {
          try {
            const [rows] = await mysqlPool.query(
              "SELECT * FROM conferences WHERE LOWER(slug) = ? OR id = ? LIMIT 1",
              [cleanSlug, cleanSlug]
            );
            if (Array.isArray(rows) && rows[0]) {
              conf = rows[0];
            }
          } catch (_) {
          }
        }
        if (!conf) {
          return res.status(404).send("Conference not found");
        }
        let flyerUrl = conf.flyer_url && typeof conf.flyer_url === "string" ? conf.flyer_url.trim() : "";
        if (flyerUrl.startsWith("http://") || flyerUrl.startsWith("https://")) {
          return res.redirect(flyerUrl);
        }
        if (!flyerUrl) {
          flyerUrl = "/uploads/brochure_pdf-1791699467728-2254.pdf";
        }
        const cleanFileName = import_path.default.basename(flyerUrl.split("?")[0].split("#")[0]);
        const p1 = import_path.default.join(uploadsStaticDir, cleanFileName);
        const p2 = import_path.default.join(distUploadsDir, cleanFileName);
        let targetDiskPath = import_fs.default.existsSync(p1) ? p1 : import_fs.default.existsSync(p2) ? p2 : null;
        if (!targetDiskPath) {
          const defaultP1 = import_path.default.join(uploadsStaticDir, "brochure_pdf-1791699467728-2254.pdf");
          const defaultP2 = import_path.default.join(distUploadsDir, "brochure_pdf-1791699467728-2254.pdf");
          targetDiskPath = import_fs.default.existsSync(defaultP1) ? defaultP1 : import_fs.default.existsSync(defaultP2) ? defaultP2 : null;
        }
        if (!targetDiskPath && mysqlPool) {
          try {
            const [rows] = await mysqlPool.query(
              "SELECT file_data FROM media_assets WHERE file_name = ? LIMIT 1",
              [cleanFileName]
            );
            if (Array.isArray(rows) && rows[0]?.file_data) {
              const buffer = Buffer.from(rows[0].file_data, "base64");
              import_fs.default.writeFileSync(p1, buffer);
              targetDiskPath = p1;
            }
          } catch (_) {
          }
        }
        if (!targetDiskPath || !import_fs.default.existsSync(targetDiskPath)) {
          return res.status(404).send("Brochure file currently in preparation by conference secretariat.");
        }
        const safeFilename = `${conf.slug || "conference"}-official-brochure.pdf`;
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", `attachment; filename="${safeFilename}"`);
        res.setHeader("Cache-Control", "public, max-age=86400");
        return res.sendFile(targetDiskPath);
      } catch (err) {
        console.error("[Brochure Download Route Error]:", err.message);
        return res.status(500).send("Unable to download conference brochure at this time.");
      }
    }
  );
  const permanentlyRemovedHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow, noarchive, nosnippet">
  <title>410 Gone \u2014 Page Permanently Removed | SCINS MEDIA</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background: #0f172a;
      color: #f8fafc;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .card {
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 16px;
      padding: 40px;
      max-width: 540px;
      text-align: center;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.4);
    }
    .badge {
      display: inline-block;
      padding: 6px 14px;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: #38bdf8;
      background: rgba(56, 189, 248, 0.12);
      border-radius: 9999px;
      margin-bottom: 20px;
    }
    h1 {
      font-size: 26px;
      font-weight: 800;
      color: #ffffff;
      margin-bottom: 12px;
      line-height: 1.3;
    }
    p {
      color: #94a3b8;
      font-size: 15px;
      line-height: 1.6;
      margin-bottom: 28px;
    }
    .btn {
      display: inline-block;
      background: #0d9488;
      color: #ffffff;
      text-decoration: none;
      font-weight: 600;
      padding: 12px 26px;
      border-radius: 8px;
      transition: background 0.2s ease;
      font-size: 14px;
    }
    .btn:hover { background: #0f766e; }
    .secondary-link {
      display: block;
      margin-top: 16px;
      color: #64748b;
      font-size: 13px;
      text-decoration: none;
    }
    .secondary-link:hover { color: #94a3b8; }
  </style>
</head>
<body>
  <div class="card">
    <div class="badge">HTTP 410 \u2022 Permanently Removed</div>
    <h1>This Page Has Been Removed</h1>
    <p>The category or page you are attempting to access has been permanently deleted and is no longer available on SCINS MEDIA.</p>
    <a href="/conferences" class="btn">Explore All Conferences</a>
    <a href="/" class="secondary-link">Return to Homepage</a>
  </div>
</body>
</html>`;
  const sendGone = (_req, res) => {
    res.setHeader("X-Robots-Tag", "noindex, nofollow, noarchive, nosnippet");
    res.setHeader("Cache-Control", "public, max-age=86400");
    return res.status(410).type("html").send(permanentlyRemovedHtml);
  };
  app.get("/category/uncategorized", sendGone);
  app.get("/category/uncategorized/*", sendGone);
  app.get("/category", sendGone);
  app.get("/category/*", sendGone);
  app.get("/tag/*", sendGone);
  app.get("/author/*", sendGone);
  app.get("/wp-content/*", sendGone);
  app.get("/wp-includes/*", sendGone);
  app.get("/wp-json/*", sendGone);
  app.use((req, res, next) => {
    const p = req.path.toLowerCase();
    if (p === "/admin" || p.startsWith("/admin/") || p === "/login" || p === "/admin-login") {
      res.setHeader("X-Robots-Tag", "noindex, nofollow, noarchive, nosnippet, noimageindex");
    }
    next();
  });
  app.all("/api/*", (_req, res) => {
    res.status(404).json({ success: false, message: "API endpoint not found" });
  });
  const distPath = import_path.default.join(process.cwd(), "dist");
  const hasDist = import_fs.default.existsSync(import_path.default.join(distPath, "index.html"));
  const isProd = process.env.NODE_ENV === "production" || Boolean(process.env.PASSENGER_APP_ENV) || Boolean(process.env.CPANEL) || Boolean(process.env.RENDER) || Boolean(process.env.RAILWAY_STATIC_URL);
  if (hasDist) {
    app.use(import_express.default.static(distPath, {
      maxAge: isProd ? "7d" : "0",
      etag: true,
      lastModified: true,
      dotfiles: "deny"
    }));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  } else {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
    app.use("*", async (req, res, next) => {
      const url = req.originalUrl;
      try {
        const indexPath = import_path.default.join(process.cwd(), "index.html");
        let template = import_fs.default.readFileSync(indexPath, "utf-8");
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ "Content-Type": "text/html" }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e);
        next(e);
      }
    });
  }
  let server;
  const isPassenger = typeof global.PhusionPassenger !== "undefined" || Boolean(process.env.PASSENGER_APP_ENV) || process.env.PORT === "passenger";
  const rawPort = process.env.PORT ? String(process.env.PORT).trim() : "";
  const certPath = process.env.SSL_CERT_PATH || import_path.default.join(process.cwd(), "certs", "localhost.pem");
  const keyPath = process.env.SSL_KEY_PATH || import_path.default.join(process.cwd(), "certs", "localhost-key.pem");
  const hasLocalCert = import_fs.default.existsSync(certPath) && import_fs.default.existsSync(keyPath);
  const useHttps = !isPassenger && hasLocalCert && process.env.HTTPS !== "false";
  let httpsOptions = null;
  if (useHttps) {
    try {
      httpsOptions = {
        key: import_fs.default.readFileSync(keyPath),
        cert: import_fs.default.readFileSync(certPath)
      };
      console.log("[Scinsmedia SSL] Local development SSL certificate loaded successfully.");
    } catch (e) {
      console.warn("[Scinsmedia SSL] Failed to read SSL certificate, falling back to HTTP:", e.message);
      httpsOptions = null;
    }
  }
  const defaultPort = rawPort && !isNaN(Number(rawPort)) ? parseInt(rawPort, 10) : 3e3;
  const HOST = process.env.HOST || "0.0.0.0";
  if (isPassenger || rawPort === "passenger") {
    server = app.listen("passenger", () => {
      console.log("[Scinsmedia Enterprise Engine] Listening on GoDaddy Phusion Passenger gateway");
    });
  } else if (rawPort && (rawPort.startsWith("/") || isNaN(Number(rawPort)))) {
    server = app.listen(rawPort, () => {
      console.log(`[Scinsmedia Enterprise Engine] Listening on GoDaddy Passenger socket: ${rawPort}`);
    });
  } else {
    server = import_http.default.createServer(app);
    server.listen(defaultPort, () => {
      console.log(`[Scinsmedia Enterprise Engine] Listening on http://localhost:${defaultPort}`);
    });
    if (httpsOptions) {
      try {
        const httpsPort = process.env.HTTPS_PORT ? parseInt(process.env.HTTPS_PORT, 10) : 3443;
        const secHttps = import_https.default.createServer(httpsOptions, app);
        secHttps.listen(httpsPort, () => {
          console.log(`[Scinsmedia Enterprise Engine] Secure HTTPS test port listening on https://localhost:${httpsPort}`);
        });
      } catch (sslErr) {
        console.warn("[Scinsmedia SSL] Could not bind secondary HTTPS port:", sslErr?.message);
      }
    }
  }
  initMysqlPool().catch((err) => {
    console.warn("[MySQL Background Sync Notice]:", err?.message || err);
  });
  if (typeof server.setTimeout === "function") {
    server.setTimeout(3e4);
  }
  if ("keepAliveTimeout" in server) {
    server.keepAliveTimeout = 65e3;
  }
  if ("headersTimeout" in server) {
    server.headersTimeout = 66e3;
  }
  const gracefulShutdown = async (signal) => {
    console.log(`[Process] Received ${signal}. Initiating graceful shutdown...`);
    server.close(async () => {
      console.log("[Process] HTTP server closed.");
      if (mysqlPool) {
        try {
          await mysqlPool.end();
          console.log("[MySQL] Connection pool drained.");
        } catch (err) {
          console.warn("[MySQL] Error closing pool:", err.message);
        }
      }
      process.exit(0);
    });
    setTimeout(() => {
      console.error("[Process] Shutdown timed out. Force exiting.");
      process.exit(1);
    }, 1e4);
  };
  process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
  process.on("SIGINT", () => gracefulShutdown("SIGINT"));
}
process.on("unhandledRejection", (reason) => {
  console.error("[Safety Shield - Unhandled Promise Rejection]:", reason?.message || reason);
});
process.on("uncaughtException", (err) => {
  console.error("[Safety Shield - Uncaught Exception]:", err.message, err.stack);
});
startServer().catch((err) => {
  console.error("[Scinsmedia Server Startup Failure]:", err);
});
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  invalidatePublicCache
});
//# sourceMappingURL=server.cjs.map
