/* ==========================================================================
   Usman Rice Mills — SINGLE SOURCE OF TRUTH
   --------------------------------------------------------------------------
   Sab editable business facts aur content yahan rakhein.
   Kisi bhi page ko content change karne ke liye edit karne ki zaroorat nahi.

   DEMO_MODE: true  -> sab unverified items par "SAMPLE" badge dikhega.
   DEMO_MODE: false -> badges band ho jayenge (jab client data confirm kare).

   verified: false  -> item unconfirmed hai (SAMPLE badge).
   verified: true   -> item client-confirmed hai (badge nahi).
   ========================================================================== */

const SITE_DATA = {
  DEMO_MODE: true,

  /* ---------------------------------------------------------------- brand */
  brand: {
    name: "Usman Rice Mills",
    shortName: "Usman Rice",
    initials: "URM",
    tagline: "From Grain to Greatness",
    location: "Arifwala, Punjab",
    country: "Pakistan",
    established: null,          // client confirm kare
    verified: false
  },

  /* -------------------------------------------------------------- contact */
  contact: {
    phone: "03XX-XXXXXXX",
    whatsapp: "92XXXXXXXXXX",
    email: "info@example.com",
    address: "Mill address placeholder, Arifwala, Punjab, Pakistan",
    mapEmbedUrl: "",            // Google Maps iframe src (client de)
    mapLink: "https://www.google.com/maps/search/?api=1&query=Arifwala+Punjab+Pakistan",
    hours: "Monday – Saturday, 9:00 AM – 6:00 PM (placeholder)",
    social: {
      facebook: "",
      instagram: "",
      linkedin: "",
      youtube: ""
    },
    formEndpoint: "",           // e.g. "https://formspree.io/f/xxxxxxx"
    whatsappMessage: "Assalam-o-Alaikum. I would like to enquire about Usman Rice Mills rice products.",
    verified: false
  },

  /* ------------------------------------------------------------- sections */
  sections: {
    gallery: true,
    certifications: true,
    blog: true,
    faq: true,
    quoteForm: true,
    packaging: true,
    facilities: true,
    quality: true,
    whyChooseUs: true,
    languageSwitch: true,
    downloads: true,
    mobileCta: true,
    processPreview: true,
    facilitiesPreview: true,
    qualityPreview: true,
    packagingPreview: true,
    galleryPreview: true,
    faqPreview: true
  },

  /* ----------------------------------------------------------- navigation */
  navigation: [
    { label: "About",       href: "about.html",       key: "about" },
    { label: "Products",    href: "products.html",    key: "products" },
    { label: "Processing",  href: "processing.html",  key: "processing" },
    { label: "Facilities",  href: "facilities.html",  key: "facilities" },
    { label: "Quality",     href: "quality.html",     key: "quality" },
    { label: "Packaging",   href: "packaging.html",   key: "packaging" },
    { label: "Contact",     href: "contact.html",     key: "contact" }
  ],

  /* Footer links intentionally separate from the compact primary navigation. */
  footerExplore: [
    { label: "Gallery", href: "gallery.html" },
    { label: "FAQ", href: "faq.html" }
  ],

  /* ------------------------------------------------------------- language */
  language: {
    default: "en",
    available: ["en", "ur"],
    labels: { en: "English", ur: "اردو" },
    urduReady: true             // Urdu translation is enabled
  },

  /* ------------------------------------------------------------- products */
  products: {
    categories: [
      {
        id: "basmati",
        name: "Basmati",
        description: "Long-grain aromatic rice categories. Exact variety and grade are confirmed per order.",
        verified: false
      },
      {
        id: "non-basmati",
        name: "Non-Basmati",
        description: "Everyday and bulk rice categories used across wholesale and food-service channels.",
        verified: false
      }
    ],

    forms: [
      { id: "white",  name: "White" },
      { id: "steam",  name: "Steam" },
      { id: "sella",  name: "Sella / Parboiled" },
      { id: "brown",  name: "Brown" }
    ],

    items: [
      {
        id: "super-kernel-basmati-white",
        name: "Super Kernel Basmati — White",
        category: "basmati",
        categoryName: "Basmati",
        form: "white",
        formName: "White",
        grainType: "Long-grain aromatic",
        grainLength: "7.0 – 7.5 mm (sample value)",
        brokenPercent: "≤ 2% (sample value)",
        moisture: "≤ 13% (sample value)",
        polish: "Double polished (sample)",
        packingOptions: [
          "PP woven 5 / 10 / 25 kg",
          "Non-woven 5 / 10 kg",
          "BOPP laminated 1 / 5 kg",
          "FIBC 1,000 kg"
        ],
        shortDescription:
          "A long-grain aromatic white rice presented for premium retail packs and wholesale supply. Specifications shown are sample values for this demo.",
        image: "Super Kernel Basmati — white rice",
        verified: false
      },
      {
        id: "1121-basmati-steam",
        name: "1121 Basmati — Steam",
        category: "basmati",
        categoryName: "Basmati",
        form: "steam",
        formName: "Steam",
        grainType: "Extra-long grain aromatic",
        grainLength: "8.1 – 8.4 mm (sample value)",
        brokenPercent: "≤ 2% (sample value)",
        moisture: "≤ 12.5% (sample value)",
        polish: "Steam processed, polished (sample)",
        packingOptions: [
          "PP woven 10 / 25 kg",
          "BOPP laminated 1 / 5 kg",
          "Carton 10 × 1 kg",
          "FIBC 1,000 kg"
        ],
        shortDescription:
          "Steam-processed extra-long grain category often requested for retail and food-service packs. Sample specification only.",
        image: "1121 Basmati steam rice",
        verified: false
      },
      {
        id: "1121-basmati-sella",
        name: "1121 Basmati — Sella",
        category: "basmati",
        categoryName: "Basmati",
        form: "sella",
        formName: "Sella / Parboiled",
        grainType: "Extra-long grain aromatic, parboiled",
        grainLength: "8.0 – 8.3 mm (sample value)",
        brokenPercent: "≤ 3% (sample value)",
        moisture: "≤ 13% (sample value)",
        polish: "Sella / parboiled finish (sample)",
        packingOptions: [
          "PP woven 10 / 25 / 50 kg",
          "BOPP laminated 1 / 5 kg",
          "Jute 25 kg",
          "FIBC 1,000 kg"
        ],
        shortDescription:
          "Parboiled long-grain category suited to bulk and food-service enquiries. Sample specification only.",
        image: "1121 Basmati sella rice",
        verified: false
      },
      {
        id: "1509-basmati-white",
        name: "1509 Basmati — White",
        category: "basmati",
        categoryName: "Basmati",
        form: "white",
        formName: "White",
        grainType: "Long-grain aromatic",
        grainLength: "7.9 – 8.2 mm (sample value)",
        brokenPercent: "≤ 2.5% (sample value)",
        moisture: "≤ 13% (sample value)",
        polish: "Polished (sample)",
        packingOptions: [
          "PP woven 10 / 25 kg",
          "Non-woven 5 / 10 kg",
          "Poly bag 1 / 5 kg"
        ],
        shortDescription:
          "A long-grain white category commonly discussed for wholesale and private-label packing. Sample specification only.",
        image: "1509 Basmati white rice",
        verified: false
      },
      {
        id: "chenab-basmati-white",
        name: "Chenab Basmati — White",
        category: "basmati",
        categoryName: "Basmati",
        form: "white",
        formName: "White",
        grainType: "Long-grain aromatic",
        grainLength: "7.6 – 8.0 mm (sample value)",
        brokenPercent: "≤ 3% (sample value)",
        moisture: "≤ 13% (sample value)",
        polish: "Polished (sample)",
        packingOptions: [
          "PP woven 10 / 25 kg",
          "BOPP laminated 1 / 5 kg",
          "Carton 10 × 1 kg"
        ],
        shortDescription:
          "Aromatic long-grain category for retail and distribution enquiries. Sample specification only.",
        image: "Chenab Basmati white rice",
        verified: false
      },
      {
        id: "pk-386-basmati-type-steam",
        name: "PK-386 (Basmati-type) — Steam",
        category: "basmati",
        categoryName: "Basmati",
        form: "steam",
        formName: "Steam",
        grainType: "Long-grain aromatic type",
        grainLength: "7.4 – 7.8 mm (sample value)",
        brokenPercent: "≤ 3% (sample value)",
        moisture: "≤ 13% (sample value)",
        polish: "Steam processed, polished (sample)",
        packingOptions: [
          "PP woven 10 / 25 kg",
          "Non-woven 5 / 10 kg",
          "FIBC 1,000 kg"
        ],
        shortDescription:
          "A basmati-type long-grain category used in mixed wholesale programmes. Sample specification only.",
        image: "PK-386 steam rice",
        verified: false
      },
      {
        id: "irri-6-white",
        name: "IRRI-6 — White",
        category: "non-basmati",
        categoryName: "Non-Basmati",
        form: "white",
        formName: "White",
        grainType: "Long-grain non-aromatic",
        grainLength: "6.6 – 7.0 mm (sample value)",
        brokenPercent: "≤ 5% (sample value)",
        moisture: "≤ 13.5% (sample value)",
        polish: "Polished (sample)",
        packingOptions: [
          "PP woven 25 / 50 kg",
          "Jute 25 / 50 kg",
          "FIBC 1,000 kg"
        ],
        shortDescription:
          "A high-volume non-basmati white category for bulk and wholesale buyers. Sample specification only.",
        image: "IRRI-6 white rice",
        verified: false
      },
      {
        id: "irri-9-sella",
        name: "IRRI-9 — Sella / Parboiled",
        category: "non-basmati",
        categoryName: "Non-Basmati",
        form: "sella",
        formName: "Sella / Parboiled",
        grainType: "Long-grain non-aromatic, parboiled",
        grainLength: "6.8 – 7.2 mm (sample value)",
        brokenPercent: "≤ 5% (sample value)",
        moisture: "≤ 13% (sample value)",
        polish: "Sella / parboiled finish (sample)",
        packingOptions: [
          "PP woven 25 / 50 kg",
          "Jute 25 / 50 kg",
          "FIBC 1,000 kg"
        ],
        shortDescription:
          "Parboiled non-basmati category for bulk handling and food-service supply. Sample specification only.",
        image: "IRRI-9 sella rice",
        verified: false
      },
      {
        id: "ksk-133-white",
        name: "KSK-133 — White",
        category: "non-basmati",
        categoryName: "Non-Basmati",
        form: "white",
        formName: "White",
        grainType: "Medium / long-grain non-aromatic",
        grainLength: "6.4 – 6.9 mm (sample value)",
        brokenPercent: "≤ 6% (sample value)",
        moisture: "≤ 13.5% (sample value)",
        polish: "Polished (sample)",
        packingOptions: [
          "PP woven 25 / 50 kg",
          "Poly bag 5 / 10 kg",
          "FIBC 1,000 kg"
        ],
        shortDescription:
          "Everyday non-basmati white category for wholesale and local distribution. Sample specification only.",
        image: "KSK-133 white rice",
        verified: false
      },
      {
        id: "irri-6-brown",
        name: "IRRI-6 — Brown Rice",
        category: "non-basmati",
        categoryName: "Non-Basmati",
        form: "brown",
        formName: "Brown",
        grainType: "Long-grain, bran layers retained",
        grainLength: "6.6 – 7.0 mm (sample value)",
        brokenPercent: "≤ 5% (sample value)",
        moisture: "≤ 13.5% (sample value)",
        polish: "Unpolished, bran retained (sample)",
        packingOptions: [
          "PP woven 25 kg",
          "Poly bag 1 / 5 kg",
          "FIBC 1,000 kg"
        ],
        shortDescription:
          "Husk removed with bran layers largely retained. Sample specification only — confirm requirements before ordering.",
        image: "IRRI-6 brown rice",
        verified: false
      }
    ]
  },

  /* ------------------------------------------------------------ processing */
  processing: {
    note:
      "General rice-milling process. The actual route at any mill depends on the rice variety, product form and mill configuration. Stages shown here are industry reference points, not a statement of this mill's equipment.",
    homeSteps: [
      { verified: false, title: "Paddy intake",        text: "Paddy is received, weighed and checked before it enters the process." },
      { verified: false, title: "Cleaning & drying",   text: "Field debris is removed and paddy is brought to a suitable moisture condition." },
      { verified: false, title: "Milling & polishing", text: "Husk and bran layers are removed according to the required product form." },
      { verified: false, title: "Grading & sorting",   text: "Grain length is graded and discoloured kernels are removed optically." },
      { verified: false, title: "Packing & dispatch",  text: "Finished rice is packed to the agreed format and prepared for dispatch." }
    ],
    stages: [
      { verified: false, order: 1,  title: "Paddy intake & selection",     description: "Incoming paddy is recorded, sampled and checked for visible defects before acceptance." },
      { verified: false, order: 2,  title: "Pre-cleaning",                 description: "Straw, stones, dust and other field material are separated from the grain." },
      { verified: false, order: 3,  title: "Drying / conditioning",        description: "Paddy moisture is brought to a level suitable for safe storage or processing." },
      { verified: false, order: 4,  title: "Steaming / parboiling (optional)", description: "A hydrothermal step used only for products that require sella or parboiled characteristics." },
      { verified: false, order: 5,  title: "Dehusking",                    description: "The outer husk is removed to expose the brown rice kernel." },
      { verified: false, order: 6,  title: "Paddy separation",             description: "Unhusked grains are separated from the dehusked rice and returned to the process." },
      { verified: false, order: 7,  title: "Milling / whitening",          description: "Bran layers are removed progressively to reach the required whiteness and finish." },
      { verified: false, order: 8,  title: "Polishing",                    description: "The grain surface is refined to the agreed polish level and appearance." },
      { verified: false, order: 9,  title: "Grading",                      description: "Rice is sorted by length and whole grains are separated from broken fractions." },
      { verified: false, order: 10, title: "Colour sorting",               description: "Optical sorting removes discoloured, damaged or foreign kernels from the stream." },
      { verified: false, order: 11, title: "Quality review",               description: "Samples are checked against the agreed specification before packing is released." },
      { verified: false, order: 12, title: "Packing & dispatch",           description: "Finished rice is packed into the agreed format, labelled and prepared for dispatch." }
    ]
  },

  /* ------------------------------------------------------------ facilities */
  facilities: [
    { verified: false, id: "intake",     title: "Paddy intake area",   description: "Receiving, weighing and initial sampling point for incoming paddy.", image: "Paddy intake area" },
    { verified: false, id: "dryers",     title: "Drying & conditioning", description: "Moisture management before storage or processing.", image: "Drying and conditioning area" },
    { verified: false, id: "husking",    title: "Dehusking line",      description: "Husk removal and paddy separation equipment.", image: "Dehusking line" },
    { verified: false, id: "milling",    title: "Milling & polishing", description: "Whitening and polishing stages for white rice forms.", image: "Milling and polishing line" },
    { verified: false, id: "sorting",    title: "Grading & colour sorting", description: "Length grading and optical sorting of finished rice.", image: "Grading and colour sorting" },
    { verified: false, id: "laboratory", title: "Sample & testing area", description: "Space reserved for moisture, broken and specification checks.", image: "Sample and testing area" },
    { verified: false, id: "storage",    title: "Storage",             description: "Paddy and finished-goods storage slots.", image: "Storage area" },
    { verified: false, id: "packing",    title: "Packing hall",        description: "Bag filling, weighing, stitching and labelling area.", image: "Packing hall" }
  ],

  /* --------------------------------------------------------------- quality */
  quality: {
    checkpoints: [
      { verified: false, title: "Incoming paddy check",   description: "Visual condition and moisture are reviewed when paddy is received." },
      { verified: false, title: "Moisture control",       description: "Moisture is monitored through drying and before milling." },
      { verified: false, title: "Broken percentage",      description: "Broken kernels are measured against the agreed specification." },
      { verified: false, title: "Grain length & grading", description: "Length and grade are checked after milling and grading." },
      { verified: false, title: "Colour sorting review",  description: "Sorted output is reviewed for discoloured or foreign kernels." },
      { verified: false, title: "Pre-packing inspection", description: "A final sample check is made before packing is released." }
    ],
    vocabulary: [
      { verified: false, term: "Moisture content",  description: "Water content of the rice, normally expressed as a percentage." },
      { verified: false, term: "Broken percentage", description: "Proportion of broken kernels in a specified sample or lot." },
      { verified: false, term: "Head rice",         description: "Whole kernels remaining after milling." },
      { verified: false, term: "Grain length",      description: "Average kernel length of the lot, usually in millimetres." },
      { verified: false, term: "Foreign matter",    description: "Non-rice material present in the lot, expressed as a percentage." }
    ]
  },

  /* -------------------------------------------------------- certifications */
  certifications: {
    items: [],   // e.g. { name: "...", issuer: "...", validUntil: "...", document: "assets/docs/x.pdf", verified: true }
    placeholderNote:
      "Certification names, logos and documents will be published only after the client supplies current, valid evidence."
  },

  /* ------------------------------------------------------------ packaging */
  packaging: {
    note:
      "Packaging formats below are sample catalogue categories, not confirmed offerings. Availability is confirmed per order.",
    formats: [
      { id: "pp-woven",   name: "PP woven bags",       description: "Woven polypropylene sacks for retail and wholesale pack sizes.", sizes: ["5 kg", "10 kg", "25 kg", "50 kg"], verified: false },
      { id: "non-woven",  name: "Non-woven bags",      description: "Soft-finish bags often used for premium retail presentation.", sizes: ["5 kg", "10 kg"], verified: false },
      { id: "bopp",       name: "BOPP laminated bags", description: "Printed laminated bags for branded retail packs.", sizes: ["1 kg", "5 kg", "10 kg"], verified: false },
      { id: "jute",       name: "Jute bags",           description: "Traditional jute sacks for bulk and wholesale handling.", sizes: ["25 kg", "50 kg"], verified: false },
      { id: "cotton",     name: "Cotton bags",         description: "Reusable cotton bags for small retail packs.", sizes: ["1 kg", "5 kg"], verified: false },
      { id: "poly",       name: "LDPE / poly bags",    description: "Clear or printed poly bags for small consumer packs.", sizes: ["1 kg", "5 kg"], verified: false },
      { id: "carton",     name: "Cartons",             description: "Printed cartons holding multiple retail units.", sizes: ["10 × 1 kg", "4 × 5 kg"], verified: false },
      { id: "fibc",       name: "FIBC / jumbo bags",   description: "Flexible intermediate bulk containers for bulk shipment.", sizes: ["500 kg", "1,000 kg"], verified: false }
    ],
    services: [
      { id: "bulk",         title: "Bulk supply",    description: "Large-volume supply in jumbo bags or bulk sacks for wholesalers and processors.", verified: false },
      { id: "private-label", title: "Private label", description: "Packing under the buyer's own brand and artwork, subject to agreed volumes and print requirements.", verified: false },
      { id: "samples",      title: "Sample requests", description: "Sample quantities can be discussed so buyers can review grain before ordering.", verified: false }
    ]
  },

  /* -------------------------------------------------------------- gallery */
  gallery: [
    { verified: false, id: "g1",  title: "Mill exterior",          category: "Mill",       alt: "Illustrative placeholder for a rice mill exterior photograph" },
    { verified: false, id: "g2",  title: "Paddy intake",           category: "Paddy",      alt: "Illustrative placeholder for paddy intake area" },
    { verified: false, id: "g3",  title: "Paddy sample",           category: "Paddy",      alt: "Illustrative placeholder for a paddy grain sample" },
    { verified: false, id: "g4",  title: "Drying area",            category: "Processing", alt: "Illustrative placeholder for a drying and conditioning area" },
    { verified: false, id: "g5",  title: "Dehusking line",         category: "Processing", alt: "Illustrative placeholder for dehusking equipment" },
    { verified: false, id: "g6",  title: "Milling line",           category: "Processing", alt: "Illustrative placeholder for a milling and polishing line" },
    { verified: false, id: "g7",  title: "Colour sorter",          category: "Processing", alt: "Illustrative placeholder for an optical colour sorter" },
    { verified: false, id: "g8",  title: "Finished white rice",    category: "Product",    alt: "Illustrative placeholder for finished white rice" },
    { verified: false, id: "g9",  title: "Sella rice",             category: "Product",    alt: "Illustrative placeholder for sella rice" },
    { verified: false, id: "g10", title: "Retail pack",            category: "Packaging",  alt: "Illustrative placeholder for a retail rice pack" },
    { verified: false, id: "g11", title: "Bulk bag",               category: "Packaging",  alt: "Illustrative placeholder for a bulk FIBC rice bag" },
    { verified: false, id: "g12", title: "Storage warehouse",      category: "Warehouse",  alt: "Illustrative placeholder for a rice storage warehouse" }
  ],

  /* ----------------------------------------------------------------- faqs */
  faqs: [
    { verified: false, q: "How do I request a quotation?", a: "Use the request-a-quote form on the Contact page, or send the product, quantity, packing preference and destination by WhatsApp or email. A written quotation is prepared against those details." },
    { verified: false, q: "Can I request a sample before ordering?", a: "Sample requests can be discussed. Tell us the variety, processing form and the specification you want to check, and the sales team will confirm what can be arranged." },
    { verified: false, q: "Which rice forms are available?", a: "The catalogue structure covers white, steam, sella / parboiled and brown forms across Basmati and non-Basmati categories. Availability of a specific variety and form is confirmed per enquiry." },
    { verified: false, q: "Do you offer private-label packing?", a: "Private-label packing can be discussed subject to agreed volumes, artwork requirements and packing format. Share your brand details with the enquiry and the team will respond." },
    { verified: false, q: "What specifications can be agreed?", a: "Typical buyer specification points include moisture content, broken percentage, head rice, grain length and foreign matter. The exact values are agreed in writing before an order is confirmed." },
    { verified: false, q: "How is the rice packed?", a: "Packing options include PP woven, non-woven, BOPP laminated, jute, poly bags, cartons and FIBC / jumbo bags in various sizes. Confirmed formats depend on the order." },
    { verified: false, q: "Can I visit the mill?", a: "Mill visits can be arranged by appointment. Contact the sales team with your preferred date so it can be coordinated with operations." },
    { verified: false, q: "What is the minimum order quantity?", a: "Minimum order quantities depend on the variety, packing format and destination. Share your requirement and the team will confirm." },
    { verified: false, q: "How long does an order take?", a: "Lead time depends on the product form, packing format and quantity. A delivery schedule is confirmed with the quotation." },
    { verified: false, q: "Which areas do you supply?", a: "Supply areas are confirmed per enquiry. Share your destination and the team will confirm whether it can be served." }
  ],

  /* ---------------------------------------------------------------- about */
  about: {
    verified: false,
    intro:
      "Usman Rice Mills is a rice milling and processing business based in Arifwala, Punjab, Pakistan. The business works with paddy and finished rice and serves trade buyers who need clear specifications and dependable communication.",
    focus:
      "The commercial focus is on rice supply for traders, wholesalers, distributors and commercial buyers. Product forms include white, steam, sella / parboiled and brown rice across Basmati and non-Basmati categories.",
    location:
      "The mill is located in Arifwala, Punjab — an area connected to Pakistan's rice-growing belt. Buyers can request the full address and directions before visiting.",
    approach:
      "Enquiries are handled against a written requirement: variety, processing form, specification, packing format, quantity and destination. That keeps the quotation and the delivery aligned with what the buyer actually needs.",
    commitment:
      "The commitment is straightforward communication — confirmed specifications in writing, honest lead times and a single point of contact for each enquiry."
  },

  /* ----------------------------------------------------------- whyChooseUs */
  whyChooseUs: [
    { verified: false, title: "Specification-first enquiries", text: "Every enquiry is captured with variety, form, specification, packing and destination so nothing is assumed." },
    { verified: false, title: "Clear product information",     text: "Product pages present specification fields in readable text rather than hiding them inside an image or PDF." },
    { verified: false, title: "Structured packing options",    text: "Packing formats and sizes are presented as a catalogue so buyers can state a preference up front." },
    { verified: false, title: "Written quotations",            text: "Quotations are prepared against the written requirement, not a verbal estimate." },
    { verified: false, title: "Sample discussion",             text: "Buyers can request a sample review before committing to a full order." },
    { verified: false, title: "Direct contact routes",         text: "Phone, WhatsApp and email are one tap away on every page, including mobile." }
  ],

  /* ----------------------------------------------------------------- blog */
  blog: [
    {
      slug: "reading-a-rice-specification",
      title: "How to read a rice specification sheet",
      category: "Buyer guide",
      date: "Sample date",
      readTime: "4 min read",
      excerpt:
        "Moisture, broken percentage, head rice and grain length are the four numbers buyers check first. Here is what each one actually tells you.",
      body: [
        { type: "p", text: "A rice specification sheet is a short list of measurable values. When a supplier and a buyer agree on those values in writing, the delivery can be checked against them objectively." },
        { type: "h2", text: "Moisture content" },
        { type: "p", text: "Moisture is the water content of the grain, expressed as a percentage. It affects storage stability and cooking behaviour, and it is normally checked at intake and again before milling." },
        { type: "h2", text: "Broken percentage" },
        { type: "p", text: "Broken percentage describes the proportion of broken kernels in a sample or lot. It is one of the clearest indicators of milling quality and handling care." },
        { type: "h2", text: "Head rice" },
        { type: "p", text: "Head rice refers to whole kernels remaining after milling. A higher head rice recovery generally means gentler processing through the mill." },
        { type: "h2", text: "Grain length" },
        { type: "p", text: "Grain length is usually expressed in millimetres and separates long-grain categories from shorter ones. For aromatic rice it is one of the first attributes buyers ask about." },
        { type: "p", text: "This article is general industry information for demonstration purposes and does not state the specifications of any particular mill." }
      ],
      verified: false
    },
    {
      slug: "white-steam-sella-brown",
      title: "White, steam, sella or brown: what is the difference?",
      category: "Product note",
      date: "Sample date",
      readTime: "3 min read",
      excerpt:
        "The same paddy can become four different products. The difference is the process route and how much of the bran layer stays on the grain.",
      body: [
        { type: "p", text: "Rice forms are defined by how the grain is treated after dehusking. The four categories buyers most often ask about are white, steam, sella and brown." },
        { type: "h2", text: "White rice" },
        { type: "p", text: "Bran layers are milled away and the grain is polished. It is the most familiar form and the base for most retail packs." },
        { type: "h2", text: "Steam rice" },
        { type: "p", text: "A steaming step is applied before milling. The result is a firmer grain that holds its shape in cooking." },
        { type: "h2", text: "Sella / parboiled rice" },
        { type: "p", text: "Paddy is soaked, steamed and dried before milling. The starch is partially gelatinised, which changes colour, texture and handling behaviour." },
        { type: "h2", text: "Brown rice" },
        { type: "p", text: "Only the husk is removed. The bran layers remain, giving the grain its characteristic colour and a shorter shelf life than white rice." },
        { type: "p", text: "This is general industry information. Actual product characteristics depend on the variety, the mill configuration and the agreed specification." }
      ],
      verified: false
    },
    {
      slug: "what-to-include-in-a-rice-enquiry",
      title: "What to include in a rice enquiry so you get a useful quote",
      category: "Buyer guide",
      date: "Sample date",
      readTime: "3 min read",
      excerpt:
        "Most slow quotations are slow because the first message was missing a few details. Here is the short list that speeds everything up.",
      body: [
        { type: "p", text: "A rice supplier can only quote accurately against a specific requirement. A vague enquiry usually turns into several back-and-forth messages before a price can be given." },
        { type: "h2", text: "The six details to include" },
        { type: "p", text: "Variety and processing form; the specification you need (moisture, broken percentage, grain length); packing format and size; quantity; destination; and your contact details." },
        { type: "h2", text: "Why destination matters" },
        { type: "p", text: "Destination affects packing choice, handling and delivery planning. Including it in the first message removes a whole round of questions." },
        { type: "h2", text: "Say if you need a sample" },
        { type: "p", text: "If you want to review the grain before ordering, mention it in the enquiry so the sample can be discussed alongside the quotation." },
        { type: "p", text: "This article is demonstration content and does not describe the terms of any particular mill." }
      ],
      verified: false
    }
  ],

  /* ------------------------------------------------------------ downloads */
  downloads: [
    {
      label: "Company profile (PDF)",
      description: "A company profile document will be published once the client supplies the final file.",
      href: "",
      available: false
    }
  ],

  /* ------------------------------------------------------------------ seo */
  seo: {
    "index.html": {
      title: "Usman Rice Mills — Rice Milling & Processing in Arifwala, Punjab",
      description: "Usman Rice Mills is a rice milling and processing business in Arifwala, Punjab, Pakistan. Explore rice categories, processing, packing options and send a buyer enquiry."
    },
    "about.html": {
      title: "About Usman Rice Mills — Arifwala, Punjab",
      description: "Company profile, business focus and approach of Usman Rice Mills, a rice milling and processing business in Arifwala, Punjab, Pakistan."
    },
    "products.html": {
      title: "Rice Products — Basmati & Non-Basmati | Usman Rice Mills",
      description: "Browse Basmati and non-Basmati rice categories in white, steam, sella and brown forms. Filter by category and processing form, then send an enquiry."
    },
    "product-detail.html": {
      title: "Rice Specification & Enquiry | Usman Rice Mills",
      description: "Read the specification fields for a rice product and send a direct enquiry with your quantity, packing preference and destination."
    },
    "processing.html": {
      title: "Rice Processing Stages | Usman Rice Mills",
      description: "A numbered overview of general rice-milling stages from paddy intake and cleaning through milling, grading, colour sorting and packing."
    },
    "facilities.html": {
      title: "Facilities | Usman Rice Mills",
      description: "Facility areas at Usman Rice Mills covering intake, drying, dehusking, milling, sorting, storage and packing."
    },
    "quality.html": {
      title: "Quality & Specifications | Usman Rice Mills",
      description: "Quality checkpoints and the buyer specification vocabulary used in rice trading: moisture, broken percentage, head rice, grain length and foreign matter."
    },
    "packaging.html": {
      title: "Rice Packaging Formats | Usman Rice Mills",
      description: "Structured rice packaging catalogue covering PP woven, non-woven, BOPP, jute, poly bags, cartons and FIBC jumbo bags, plus bulk and private-label pathways."
    },
    "gallery.html": {
      title: "Gallery | Usman Rice Mills",
      description: "Illustrative gallery of mill, paddy, processing, product and packaging areas at Usman Rice Mills."
    },
    "faq.html": {
      title: "Buyer FAQ | Usman Rice Mills",
      description: "Answers to common buyer questions about quotations, samples, specifications, packaging, private label and order lead times."
    },
    "contact.html": {
      title: "Contact & Request a Quote | Usman Rice Mills",
      description: "Contact Usman Rice Mills in Arifwala, Punjab. Send a rice enquiry with product, quantity, packing preference and destination, or reach the team by phone, WhatsApp or email."
    },
    "blog.html": {
      title: "Buyer Notes & Articles | Usman Rice Mills",
      description: "Short buyer-focused articles about rice specifications, rice forms and how to prepare a rice enquiry."
    },
    "article-template.html": {
      title: "Article | Usman Rice Mills",
      description: "Buyer-focused article from Usman Rice Mills."
    },
    "404.html": {
      title: "Page Not Found | Usman Rice Mills",
      description: "The page you requested could not be found. Use the links to continue browsing Usman Rice Mills."
    }
  },

  /* Backward-compatible fields retained from the previous repository data model. */
  productCategories: ["Basmati", "Non-Basmati"],
  productForms: ["White", "Steam", "Sella / Parboiled", "Brown"],
  legacyProductExamples: [
    {name:"Super Kernel Basmati",category:"Basmati",form:"White",note:"Illustrative item; confirm variety and specification."},
    {name:"1121 Basmati",category:"Basmati",form:"Steam",note:"Illustrative item; confirm variety and specification."},
    {name:"1121 Basmati",category:"Basmati",form:"Sella / Parboiled",note:"Illustrative item; confirm variety and specification."},
    {name:"1509 Basmati",category:"Basmati",form:"White",note:"Illustrative item; confirm variety and specification."},
    {name:"IRRI-6",category:"Non-Basmati",form:"White",note:"Illustrative item; confirm variety and specification."},
    {name:"IRRI-9",category:"Non-Basmati",form:"Sella / Parboiled",note:"Illustrative item; confirm variety and specification."}
  ],
  process: ["Paddy intake and initial inspection","Pre-cleaning","Drying and conditioning","Steaming or parboiling (where required)","Dehusking and paddy separation","Milling and polishing","Grading and colour sorting","Quality review","Packing and dispatch"],
  legacyQuality: ["Moisture content","Broken percentage","Head rice","Grain length","Foreign matter"],
  legacyPackaging: ["PP woven bags","BOPP laminated bags","Jute bags","Poly bags","Cartons","FIBC jumbo bags"],
  demoNotice: "DEMO CONTENT — product ranges, specifications, facilities, certifications, capacity, contact details and availability require confirmation from the business."

};

/* Optional: expose for quick inspection in the console */
window.SITE_DATA = SITE_DATA;
