/**
 * Portfolio Data Store — Meet Maraviya
 * ─────────────────────────────────────
 * All content is driven from this file.
 * To add a project: push a new object into portfolioData.projects[]
 * Zero UI changes required.
 */
window.portfolioData = {

  personal: {
    name: "Meet Maraviya",
    initials: "MM",
    title: "Frontend Developer | CRO Developer",
    headline: "Frontend Developer & CRO Developer",
    subheadline: "I build high-converting ecommerce experiences through A/B testing, CRO, and precision frontend engineering.",
    about: "I'm an experienced web developer with a strong foundation in building scalable, high-performing web applications. My expertise spans HTML/CSS, React.js, TypeScript, JavaScript, and WordPress development. I also specialize in CRO development and UI/UX design, creating user-focused experiences that improve engagement and performance. I work well with cross-functional teams to deliver innovative solutions and optimize front-end performance.",
    email: "meetmaraviya98@gmail.com",
    linkedin: "https://linkedin.com/in/meetmaraviya",
    location: "Gujarat, India · Remote",
    availability: "Available for Work",
    stats: {
      projects: 45,
      abTests: 120,
      pageTypes: 10,
      yearsExperience: 8
    }
  },

  skills: {
    frontend: [
      "HTML", "CSS", "Sass", "JavaScript", "TypeScript", 
      "React.js", "jQuery", "Ajax", "WordPress", "Shopify", 
      "Bootstrap", "Responsive Design", "PSD to HTML", "Pixel-perfect"
    ],
    cms: ["Marketo", "Sitefinity", "Webflow", "Unbounce"],
    abTesting: [
      "Google Optimize", "Adobe Target", "AB Tasty",
      "Optimizely", "Unbounce", "Mida", "Webtrends Optimize", 
      "Webflow Optimize", "VWO", "Convert", "Kameleoon", "clickfunnels"
    ],
    design: [
      "Adobe Photoshop", "Adobe XD", "Adobe Illustrator",
      "Adobe InDesign", "Figma"
    ]
  },

  experience: [
    {
      company: "Impression Digital",
      role: "CRO Developer and UI/UX Designer",
      location: "Nottingham, England",
      date: "Since 03/2024",
      type: "Freelancer",
      description: "Impression Digital is world’s most exciting and ambitious brands",
      bullets: [
        "Collaborate with designers, strategists, and developers to build and launch high-impact CRO experiments aimed at improving user engagement and conversion rates",
        "Develop and maintain A/B and multivariate tests using JavaScript, HTML, CSS, and testing platforms such as AB Tasty, VWO, Mida and etc.",
        "Translate UX research and design concepts into responsive, performance-optimized front-end implementations",
        "Analyze experiment data to identify user behavior patterns and contribute insights for design and content optimization",
        "Work closely with analytics and marketing teams to ensure accurate event tracking, data collection, and performance measurement across experiments"
      ]
    },
    {
      company: "Conversion.com",
      role: "CRO Developer",
      location: "London, England",
      date: "Since 03/2023",
      type: "Freelancer",
      description: "Conversion is an experimentation agency",
      bullets: [
        "Build and deploy A/B, multivariate, and personalization experiments using JavaScript, HTML, and CSS across multiple client websites",
        "Collaborate with designers, analysts, and strategists to turn hypotheses into well-structured CRO test variations that improve key metrics",
        "Integrate tracking and analytics using tools like Google Analytics, GTM, and custom event tracking for precise performance measurement",
        "Using ab test tool Optimizely, VWO, Convert, and Adobe Target, along with JavaScript, HTML, and CSS"
      ]
    },
    {
      company: "WS Trading Co. USA",
      role: "Front end developer",
      location: "United States",
      date: "03/2020 - 09/2022",
      type: "Freelancer",
      description: "Worked directly with Austin Sullivan to design, develop, and maintain Shopify websites for Buytruck Wheels and Galena Farms",
      bullets: [
        "Customized Shopify themes using Liquid, HTML5, CSS3, and JavaScript to deliver responsive, pixel-perfect layouts",
        "Integrated third-party Shopify apps and implemented dynamic product sections for better user engagement",
        "Collaborated closely with the client to refine UI/UX elements, ensuring alignment with brand identity and performance goals",
        "Optimized site speed, SEO, and mobile responsiveness to improve overall user experience"
      ]
    },
    {
      company: "Infotech Technology pvt ltd",
      role: "Front end developer",
      location: "Gujarat, India",
      date: "03/2019 - 02/2022",
      type: "Full time",
      description: "Infotech Technology is a website and software development company.",
      bullets: [
        "Develop and maintain responsive websites using HTML5, CSS3, JavaScript, jQuery, and Bootstrap to deliver pixel-perfect user interfaces",
        "Build and customize WordPress themes and plugins to meet client requirements and design specifications with Elementor, Advanced Custom Fields (ACF), WPBakery Page Builder and etc.",
        "Collaborate with designers and backend developers to translate UI/UX designs into functional, high-performing web pages",
        "Optimize website speed, accessibility, and cross-browser compatibility for smooth user experiences",
        "Implement interactive elements, animations, and dynamic content to enhance user engagement",
        "Manage version control using Git and support deployment workflows for consistent and reliable releases"
      ]
    },
    {
      company: "Algoscript Software Pvt",
      role: "Front end developer and UI/UX Designer",
      location: "Gujarat, India",
      date: "03/2017 - 01/2019",
      type: "Full time",
      description: "Algoscript Software Pvt is a website and software development company.",
      bullets: [
        "Developed and maintained responsive web applications using HTML5, CSS3, JavaScript, and React.js",
        "Built and customized WordPress websites, ensuring performance optimization and cross-browser compatibility",
        "Collaborated with backend developers to integrate APIs and enhance overall functionality",
        "Converted UI/UX design mockups from Figma and Adobe XD into clean, reusable front-end components",
        "Improved website loading speed and SEO performance through optimized code and asset management",
        "Participated in client discussions to gather requirements and deliver user-friendly digital solutions"
      ]
    }
  ],

  categories: [
    { id: "all",                   label: "All Projects",            color: "#6366f1" },
    { id: "landing-page",          label: "Landing Page",            color: "#6366f1" },
    { id: "product-page",          label: "Product Page",            color: "#8b5cf6" },
    { id: "collection-page",       label: "Collection Page",         color: "#3b82f6" },
    { id: "pricing-page",          label: "Pricing Page",            color: "#10b981" },
    { id: "checkout-experience",   label: "Checkout Experience",     color: "#f43f5e" }
  ],

  projects: [
    {
      id: 'lotus-car-rental-redesign',
      title: 'Lotus Car Rental Booking Experience',
      category: 'collection-page',
      shortDescription: 'Complete redesign of the car rental booking and filter experience.',
      date: '2026',
      featured: true,
      isLive: true,
      thumbnail: { gradient: '135deg, #2563eb, #1e40af' },
      liveUrl: 'https://www.lotuscarrental.is/rent-a-car-in-iceland',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'CRO'],
      tags: ['Redesign', 'Booking', 'CRO', 'Filters'],
      overview: 'A full-page redesign of the Lotus Car Rental booking page. The goal was to streamline the user journey, making it easier to filter, compare, and select rental cars in Iceland.',
      whatChanged: [
        'Completely redesigned the rental car cards for better visual hierarchy.',
        'Overhauled the filtering system for intuitive usage.',
        'Updated all action buttons to be more prominent.'
      ],
      frontendWork: [
        'Built responsive, high-fidelity UI components (cards, buttons, filters).',
        'Ensured seamless cross-browser layout compatibility.',
        'Implemented dynamic layout adjustments for mobile users.'
      ],
      technicalChallenges: [
        'Maintaining complex state for multiple filter combinations.',
        'Optimizing the layout rendering for a large list of vehicles.'
      ],
      beforeImage: 'images/product-control.jpg',
      afterImage: 'images/product-variant.jpg',
      beforeDescription: 'The original car rental listing with less visual clarity.',
      afterDescription: 'The redesigned layout featuring clean cards, clear buttons, and intuitive filters.'
    },
    {
      id: 'lotus-insurances-redesign',
      title: 'Lotus Car Rental Insurances Redesign',
      category: 'checkout-experience',
      shortDescription: 'A complete structural overhaul of the insurances selection page to improve clarity, trust, and conversion.',
      date: '2026',
      featured: false,
      isLive: true,
      thumbnail: { gradient: '135deg, #f59e0b, #d97706' },
      liveUrl: 'https://www.lotuscarrental.is/rent-a-car-in-iceland/insurances',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'CRO'],
      tags: ['Insurances', 'Checkout', 'CRO', 'Pricing Cards'],
      overview: 'Redesigned the insurance add-on step in the Lotus Car Rental booking funnel. The goal was to simplify complex coverage options, highlight the premium packages, and reduce user hesitation during checkout.',
      whatChanged: [
        'Redesigned the coverage tiers into clean, comparative pricing cards.',
        'Added prominent visual highlights and badges for recommended insurance packages.',
        'Simplified the terms and conditions into digestible bullet points with interactive tooltips.'
      ],
      frontendWork: [
        'Built a responsive, mobile-first flexbox layout for the insurance cards.',
        'Implemented custom interactive tooltips for coverage explanations without cluttering the UI.',
        'Created sticky summary actions for easy progression to the next step.'
      ],
      technicalChallenges: [
        'Handling complex dynamic pricing updates based on rental duration and vehicle type.',
        'Ensuring seamless data integration with the existing booking engine state.'
      ],
      beforeImage: 'images/insurances-c.jpg',
      afterImage: 'images/insurances-v.jpg',
      beforeDescription: 'The original insurance selection with dense text and unclear distinctions between tiers.',
      afterDescription: 'The new streamlined comparative card layout.'
    },
    {
      id: 'lotus-extras-redesign',
      title: 'Lotus Car Rental Extras Selection',
      category: 'checkout-experience',
      shortDescription: 'Redesigned the add-ons and extras selection UI for a smoother, high-converting booking flow.',
      date: '2026',
      featured: false,
      isLive: true,
      thumbnail: { gradient: '135deg, #10b981, #047857' },
      liveUrl: 'https://www.lotuscarrental.is/rent-a-car-in-iceland/extras',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'CRO'],
      tags: ['Add-ons', 'Checkout', 'CRO', 'UX'],
      overview: 'Revamped the "Extras" step of the booking funnel. The objective was to make add-ons like Wi-Fi, camping gear, and child seats easier to discover and add to the cart without overwhelming the user.',
      whatChanged: [
        'Restructured the extras into categorized grids rather than a long, daunting list.',
        'Added clear, high-quality iconography and descriptions for each add-on.',
        'Optimized the "Add/Remove" interaction to feel instantaneous and tactile.'
      ],
      frontendWork: [
        'Implemented a dynamic quantity selector and toggle system for add-ons.',
        'Built real-time cart total recalculation based on selected extras and rental duration.',
        'Optimized mobile layout with horizontally scrollable categories to prevent vertical fatigue.'
      ],
      technicalChallenges: [
        'Managing complex state for maximum quantity limits (e.g. max seats based on car capacity).',
        'Ensuring instantaneous visual feedback without waiting for server responses.'
      ],
      beforeImage: 'images/extras-c.jpg',
      afterImage: 'images/extras-v.jpg',
      beforeDescription: 'A dense and overwhelming list of add-ons that was difficult to navigate.',
      afterDescription: 'A clean, categorized, and highly interactive extras selection grid.'
    },
    {
      id: 'lotus-personal-redesign',
      title: 'Lotus Car Rental Personal Details',
      category: 'checkout-experience',
      shortDescription: 'A streamlined, friction-free redesign of the checkout and personal details form.',
      date: '2026',
      featured: false,
      isLive: true,
      thumbnail: { gradient: '135deg, #8b5cf6, #5b21b6' },
      liveUrl: 'https://www.lotuscarrental.is/rent-a-car-in-iceland/personal',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'CRO', 'Forms'],
      tags: ['Forms', 'Checkout', 'CRO', 'UX'],
      overview: 'The final major step of the booking funnel: collecting driver details and processing the reservation. The primary goal was to eliminate form friction, reduce cognitive load, and ensure high trust during data entry.',
      whatChanged: [
        'Redesigned the form layout from a single long column into logical, bite-sized sections.',
        'Added inline validation to prevent submission errors before they occur.',
        'Improved the visual hierarchy of the booking summary to reinforce trust and transparency.'
      ],
      frontendWork: [
        'Built custom, highly-accessible form inputs with floating labels and instant visual feedback.',
        'Implemented complex conditional validation logic based on the driver\'s country and age.',
        'Optimized autocomplete attributes to drastically speed up form completion on mobile devices.'
      ],
      technicalChallenges: [
        'Managing strict validation states while keeping the UI feeling fast, lightweight, and unintrusive.',
        'Securely handling the transition from personal details into the payment gateway without losing session data.'
      ],
      beforeImage: 'images/personal-c.jpg',
      afterImage: 'images/personal-v.jpg',
      beforeDescription: 'A rigid, traditional form layout with poor error handling.',
      afterDescription: 'A modern, segmented checkout experience with inline validation.'
    },
    {
      id: 'lotus-receipt-redesign',
      title: 'Lotus Car Rental Booking Receipt',
      category: 'checkout-experience',
      shortDescription: 'A complete redesign of the final booking receipt page, focusing on booking confirmation clarity and dynamic print layout.',
      date: '2026',
      featured: false,
      isLive: true,
      thumbnail: { gradient: '135deg, #f43f5e, #be123c' },
      liveUrl: 'https://www.lotuscarrental.is/rent-a-car-in-iceland/receipt',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'CRO'],
      tags: ['Receipt', 'Checkout', 'CRO', 'UX'],
      overview: 'The final step of the car rental checkout funnel. The goal of the receipt page redesign was to provide a clean, reassuring summary of the rental, highlight pickup instructions, and offer a print- and download-friendly layout.',
      whatChanged: [
        'Redesigned the receipt page layout with structured, clear sections for booking details, vehicle info, and pickup/drop-off instructions.',
        'Implemented high-visibility status tags and a dedicated "Next Steps" section to guide travelers arriving in Iceland.',
        'Simplified the cost breakdown and payment status to reinforce transparent pricing and details.'
      ],
      frontendWork: [
        'Created a modular checkout summary component displaying rental duration, selected options, and coverage.',
        'Engineered a print-specific CSS stylesheet (@media print) to ensure clean, professional physical or PDF printouts.',
        'Optimized responsive typography and layout for mobile, making it easy for customers to reference the receipt at the rental desk.'
      ],
      technicalChallenges: [
        'Structuring dynamic data rendering to accommodate variable add-ons, insurance packages, and local taxes.',
        'Creating print-optimized layouts that remove navigation headers, footers, and interactive buttons while preserving key booking information.'
      ],
      beforeImage: 'images/receipt-c.jpg',
      afterImage: 'images/receipt-v.jpg',
      beforeDescription: 'The original checkout confirmation receipt with dense text and basic formatting.',
      afterDescription: 'A structured, responsive confirmation page with clear highlights and a print-optimized design.'
    },
    {
      id: 'lotus-home-redesign',
      title: 'Lotus Car Rental Homepage',
      category: 'landing-page',
      shortDescription: 'A complete redesign of the Lotus Car Rental homepage to optimize user engagement and booking funnel entry.',
      date: '2026',
      featured: false,
      isLive: true,
      thumbnail: { gradient: '135deg, #06b6d4, #0891b2' },
      liveUrl: 'https://www.lotuscarrental.is/',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'CRO'],
      tags: ['Homepage', 'Landing Page', 'CRO', 'UX'],
      overview: 'A comprehensive redesign of the main homepage to increase search completion, decrease bounce rate, and drive more traffic into the booking funnel. The focus was on clarifying key value propositions and simplifying the search form.',
      whatChanged: [
        'Re-engineered the hero booking search widget with a cleaner, highly-responsive input layout.',
        'Restructured the key value propositions (no deposit, unlimited mileage) into high-contrast visual badges below the fold.',
        'Simplified the navigation header and prominent call-to-actions (CTAs) for mobile users.'
      ],
      frontendWork: [
        'Implemented custom date-picker and dropdown selector elements to improve usability and reduce input errors.',
        'Developed a responsive layout with smooth transitions for tabbed vehicle category highlights.',
        'Optimized media assets and critical CSS paths to ensure fast first-paint times on slow mobile connections.'
      ],
      technicalChallenges: [
        'Ensuring the search widget inputs validate correctly across different localization formats and time zones.',
        'Designing a lightweight slider for reviews and testimonials that remains fully performant without heavy dependencies.'
      ],
      beforeImage: 'images/lotuscarrental-home-c.jpg',
      afterImage: 'images/lotuscarrental-home-v.jpg',
      beforeDescription: 'The original homepage with a complex layout and cluttered booking widget.',
      afterDescription: 'The redesigned homepage featuring a clean hero area, simplified search widget, and clear value statements.'
    },
    {
      id: 'lucyandyak-pdp-size-redesign',
      title: 'Lucy & Yak Product Page Size Selector',
      category: 'product-page',
      shortDescription: 'A conversion-focused redesign of the size selection interface on the Lucy & Yak product detail pages.',
      date: '2026',
      featured: true,
      isLive: false,
      thumbnail: { gradient: '135deg, #ec4899, #8b5cf6' },
      liveUrl: 'https://lucyandyak.com/collections/new-in',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'CRO'],
      tags: ['Product Page', 'Size Selector', 'CRO', 'UX'],
      overview: 'An experiment designed to optimize the size selection experience on Lucy & Yak\'s product detail pages (PDP). By redesigning the size options layout and integrating clearer availability status, the goal was to reduce sizing hesitation and add-to-cart friction.',
      whatChanged: [
        'Redesigned the size selector layout from a traditional dropdown or basic grid into an interactive button list with clearer active states.',
        'Implemented visual strikes and lower opacity for out-of-stock sizes to immediately communicate availability.',
        'Integrated a highly accessible and intuitive sizing guide link directly above the size selector.'
      ],
      frontendWork: [
        'Built responsive size tile elements with clean focus rings and custom transition effects.',
        'Coded dynamic helper labels to display remaining inventory alerts (e.g. "Only 2 left") when selecting low-stock sizes.',
        'Engineered flexible flexbox/grid containers to handle variable size lists (e.g., standard vs. petite sizes) cleanly across screen dimensions.'
      ],
      technicalChallenges: [
        'Synchronizing the custom selected size state with the native Shopify e-commerce cart drawer system.',
        'Ensuring high accessibility compliance (WCAG 2.1 AA) for focus states and screen-reader announcements when sizing selections change.'
      ],
      beforeImage: 'images/lucyandyak-product-control.jpg',
      afterImage: 'images/lucyandyak-product-variant.jpg',
      beforeDescription: 'The original product detail page with less intuitive size selection layout.',
      afterDescription: 'The redesigned product detail page featuring a modernized size-selection interface with clear visual cues.'
    },
    {
      id: 'lucyandyak-collection-banner-redesign',
      title: 'Lucy & Yak Collection Grid Promo Banner',
      category: 'collection-page',
      shortDescription: 'Implementation and optimization of an inline promotional banner for gift cards within the product collection grid.',
      date: '2026',
      featured: false,
      isLive: false,
      thumbnail: { gradient: '135deg, #10b981, #3b82f6' },
      liveUrl: 'https://lucyandyak.com/collections',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'CRO'],
      tags: ['Collection Page', 'Promo Banner', 'CRO', 'UX'],
      overview: 'An A/B test targeting the collection pages to promote Lucy & Yak\'s gift card offerings. The variant introduces a highly engaging, brand-aligned promotional card ("Gift Card Boost") directly within the product grid list, utilizing empty space and high-intent browsing moments.',
      whatChanged: [
        'Designed and integrated a modular promotional grid card template styled specifically to blend with product items.',
        'Added compelling value messaging ("Gift Card Boost") with a distinct Call-to-Action to encourage gifting during active catalog browsing.',
        'Optimized the placement index in the product loop (e.g. after the 6th or 8th product card) for optimal visibility and click-through rates.'
      ],
      frontendWork: [
        'Developed a responsive grid banner using CSS Grid spanning 1 or 2 columns based on viewport sizes (mobile vs. desktop).',
        'Ensured consistent card height and vertical alignment matching neighboring product items.',
        'Coded smooth hover scaling animations and highlight outlines to increase promotional engagement.'
      ],
      technicalChallenges: [
        'Dynamically injecting the promotional banner component directly into the Shopify Liquid loop or Javascript collection rendering engine.',
        'Ensuring the custom injected card does not break keyboard navigation order (Tab index) or catalog layout flow.'
      ],
      beforeImage: 'images/lucyandyak-collection-control.jpg',
      afterImage: 'images/lucyandyak-collection-variant.jpg',
      beforeDescription: 'The original collection catalog grid displaying only product items without any inline promos.',
      afterDescription: 'The redesigned collection grid featuring an integrated "Gift Card Boost" promotional banner.'
    },
    {
      id: 'dutchbarn-pdp-social-proof',
      title: 'Dutch Barn Vodka Social Proof Banner',
      category: 'product-page',
      shortDescription: 'Implementation of a dynamic social proof and popularity banner overlaid on the main product image.',
      date: '2026',
      featured: false,
      isLive: false,
      thumbnail: { gradient: '135deg, #0f766e, #115e59' },
      liveUrl: 'https://dutchbarn.com/products/dutch-barn-vodka',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'CRO'],
      tags: ['Product Page', 'Social Proof', 'CRO', 'UX'],
      overview: 'An experiment designed to leverage social proof on the Dutch Barn Vodka product page. The variant introduces a dynamic popularity banner overlaid directly on the primary product image, indicating purchase velocity ("XXX sold in the last 24 hours") to build trust and urgency.',
      whatChanged: [
        'Designed and integrated a floating popularity banner overlay on the product media gallery component.',
        'Added real-time messaging displaying item velocity/popularity metrics based on recent sales.',
        'Optimized styling to align with Dutch Barn\'s premium, minimalist brand design.'
      ],
      frontendWork: [
        'Built an absolute-positioned floating banner component that overlays perfectly on the responsive image container across all viewport sizes.',
        'Implemented custom CSS layouts to ensure the banner remains legible and doesn\'t block key product details or zoom indicators.',
        'Added entry fade-in animations to draw subtle attention to the badge on page load.'
      ],
      technicalChallenges: [
        'Handling responsive positioning so the overlay stays in the correct relative position during mobile swipe gestures on the image gallery.',
        'Ensuring screen-readers correctly parse the accessibility descriptions of the visual overlay banner.'
      ],
      beforeImage: 'images/Product-dutch-barn-vodka-control.jpg',
      afterImage: 'images/Product-dutch-barn-vodka-variant.jpg',
      beforeDescription: 'The original product detail page showing only the clean product image.',
      afterDescription: 'The redesigned product page featuring a floating popularity and sales velocity banner overlay.'
    },
    {
      id: 'generationtux-pdp-sticky-bar',
      title: 'Generation Tux Sticky Customization Bar',
      category: 'product-page',
      shortDescription: 'Implementation of a sticky product configuration and action bar at the bottom of the product page.',
      date: '2026',
      featured: true,
      isLive: false,
      thumbnail: { gradient: '135deg, #1e293b, #0f172a' },
      liveUrl: 'https://generationtux.com/collection/tuxedos-and-suits/mystic-blue-peak-lapel-suit',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'CRO'],
      tags: ['Product Page', 'Sticky Bar', 'CRO', 'UX'],
      overview: 'An experiment designed to increase booking/customization progression on Generation Tux product pages. The variant adds a detailed sticky bottom bar that displays selected items, current pricing, and a clear call-to-action ("Customize Fit" or "Rent Suit") that remains accessible as users scroll through suit details.',
      whatChanged: [
        'Designed and built a sticky bottom bar component to display real-time configuration summary and price.',
        'Added prominent primary CTAs directly on the sticky bar for immediate access during scroll.',
        'Optimized styling to match Generation Tux\'s clean, luxury branding with subtle borders and shadows.'
      ],
      frontendWork: [
        'Implemented responsive CSS layout rules to show/hide specific options (e.g. detailed items vs. price/CTA only) based on screen width.',
        'Created smooth viewport-entry transitions when scrolling past the main configuration form.',
        'Ensured the sticky element has proper z-index layering to sit on top of product details but beneath modal dialogues.'
      ],
      technicalChallenges: [
        'Managing smooth intersection observation to transition the sticky footer in/out as the main add-to-cart button enters or leaves the viewport.',
        'Syncing the sticky bar options dynamically as users change colors, sizes, or custom items in the main builder.'
      ],
      beforeImage: 'images/generationtux-C.jpg',
      afterImage: 'images/generationtux-V.jpg',
      beforeDescription: 'The original product detail page without a sticky configuration summary or action bar.',
      afterDescription: 'The redesigned product page featuring a dynamic sticky bottom bar that summarizes details, price, and actions.'
    },
    {
      id: 'wefeedraw-hero-tabs',
      title: 'We Feed Raw Interactive Info Tabs',
      category: 'landing-page',
      shortDescription: 'An interactive, tabbed content switcher built directly below the hero section of the subscription landing page.',
      date: '2026',
      featured: false,
      isLive: false,
      thumbnail: { gradient: '135deg, #ea580c, #c2410c' },
      liveUrl: 'https://try.wefeedraw.com/meals-fb-mof',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'CRO'],
      tags: ['Landing Page', 'Interactive Tabs', 'CRO', 'UX'],
      overview: 'An A/B test on the primary subscription landing page for We Feed Raw. The variant replaces a static text layout below the hero with an interactive tab switcher, allowing prospective customers to quickly toggle between recipe plans, transition guides, and ingredient transparency details.',
      whatChanged: [
        'Designed and integrated a tabbed button navigation layout below the hero section.',
        'Developed modular content cards that switch visibility dynamically depending on the active tab selection.',
        'Simplified complex informational text into clean visual chunks separated by toggle states.'
      ],
      frontendWork: [
        'Coded a pure vanilla JavaScript tab state manager with accessibility keyboard controls (arrow keys, Space/Enter).',
        'Implemented smooth opacity and translation fade-in animations for tab content changes.',
        'Built a horizontal scroll fallback for mobile devices so all tab headers remain visible and readable.'
      ],
      technicalChallenges: [
        'Ensuring instant layout paint and preventing content shift (CLS) during tab switches on various screen heights.',
        'Tracking click events on individual tab options to feed analytics engines without slowing down UI transitions.'
      ],
      beforeImage: 'images/wefeedraw-home-c.jpg',
      afterImage: 'images/wefeedraw-home-V.jpg',
      beforeDescription: 'The original subscription landing page with static content blocks below the fold.',
      afterDescription: 'The redesigned landing page featuring a highly interactive tabbed navigation widget for streamlined information.'
    },
    {
      id: 'rasa-contact-redesign',
      title: 'Rasa Contact & Lead Gen Page',
      category: 'landing-page',
      shortDescription: 'A complete redesign of Rasa\'s B2B contact and lead generation page to streamline enterprise inquiries.',
      date: '2026',
      featured: true,
      isLive: false,
      thumbnail: { gradient: '135deg, #7c3aed, #4f46e5' },
      liveUrl: 'https://rasa.com/connect-with-rasa',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'CRO'],
      tags: ['Landing Page', 'Contact Form', 'CRO', 'UX'],
      overview: 'A comprehensive redesign of Rasa\'s core B2B contact and consultation landing page. The objective was to decrease form abandonment and elevate the quality of incoming developer and enterprise sales leads by restructuring page hierarchy and form UX.',
      whatChanged: [
        'Redesigned the layout into a clean two-column split, putting form fields on one side and trust-building social proof on the other.',
        'Re-engineered form fields with floating labels, clear field groupings, and customized input selectors.',
        'Improved mobile responsiveness to prevent page zoom behaviors during form interactions.'
      ],
      frontendWork: [
        'Coded highly responsive layout components that shift seamlessly from side-by-side on desktop to a stacked layout on mobile.',
        'Implemented advanced frontend input validation rules that check email formats (blocking generic domains like gmail/yahoo for enterprise leads) in real time.',
        'Built smooth transitions for input states (hover, focus, active, error) with modern border transitions.'
      ],
      technicalChallenges: [
        'Creating custom validation middleware that checks enterprise email requirements without introducing delays to the form submission process.',
        'Ensuring the custom form elements work reliably with HubSpot or Marketo integration script handlers.'
      ],
      beforeImage: 'images/Rasa-C.jpg',
      afterImage: 'images/Rasa-V.jpg',
      beforeDescription: 'The original contact page with traditional form styling and standard page hierarchy.',
      afterDescription: 'The completely redesigned contact page featuring modern form elements and streamlined information panels.'
    },
    {
      id: 'tenable-pricing-redesign',
      title: 'Tenable Nessus Campaign Pricing Page',
      category: 'pricing-page',
      shortDescription: 'A comprehensive redesign of the Nessus multi-product campaign purchase landing page to simplify licensing selection.',
      date: '2026',
      featured: false,
      isLive: true,
      thumbnail: { gradient: '135deg, #0284c7, #0369a1' },
      liveUrl: 'https://www.tenable.com/lp/campaigns/25/nessus-multiprdct/buy',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'CRO'],
      tags: ['Pricing Page', 'B2B Checkout', 'CRO', 'UX'],
      overview: 'An optimization test on Tenable\'s Nessus buy-flow landing page. The redesigned variant replaces the old, dense table-based buy layout with modern pricing cards, a clean quantity multiplier widget, and an optimized path to the cart.',
      whatChanged: [
        'Redesigned the Nessus pricing grid into elegant, high-contrast B2B product selection cards.',
        'Created an interactive licensing calculator that dynamically scales pricing based on seat counts and support tiers.',
        'Reorganized product details, technical requirements, and FAQ sections into clean tabs at the bottom to reduce scroll fatigue.'
      ],
      frontendWork: [
        'Developed modular CSS layouts using modern Flexbox grids for comparative product features.',
        'Coded a custom JS calculator component that instantly updates licensing quotes in real time based on user configurations.',
        'Optimized styling consistency across custom buttons and select states for a unified premium UI.'
      ],
      technicalChallenges: [
        'Synchronizing complex dynamic quantity pricing logic with the Eloqua/Salesforce backend e-commerce cart URL generation.',
        'Building custom keyboard accessible number sliders for license quantity inputs.'
      ],
      beforeImage: 'images/Tenable-LP-C.jpg',
      afterImage: 'images/Tenable-LP-V.jpg',
      beforeDescription: 'The original campaigns purchase page with complex tables and high cognitive load.',
      afterDescription: 'The redesigned campaigns page featuring simplified pricing cards and a dynamic quantity selector.'
    },
    {
      id: 'tenable-one-landing-redesign',
      title: 'Tenable One Campaign Landing Page',
      category: 'landing-page',
      shortDescription: 'A conversion-driven redesign of the Tenable One exposure management campaign landing page.',
      date: '2026',
      featured: false,
      isLive: true,
      thumbnail: { gradient: '135deg, #f97316, #c2410c' },
      liveUrl: 'https://www.tenable.com/lp/campaigns/25/tenable-one/',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'CRO'],
      tags: ['Landing Page', 'Lead Generation', 'CRO', 'UX'],
      overview: 'An enterprise-focused A/B test redesigning the campaign landing page for Tenable One. The variant replaces a traditional layout with a clean, high-impact hero structure, optimized benefit cards, and a simplified demo request flow to improve B2B customer acquisition.',
      whatChanged: [
        'Reconstructed the hero header with clear typography, bold call-to-actions, and an integrated product graphic.',
        'Redesigned the lead collection form with cleaner inputs, responsive grids, and reduced cognitive friction.',
        'Reorganized client testimonial sections and product feature highlights into highly readable sections below the fold.'
      ],
      frontendWork: [
        'Coded responsive flexbox benefit cards that scale beautifully across varying viewport widths.',
        'Implemented accessible, semantic HTML form controls with clear visual indicator states for focus and error.',
        'Optimized styling files and page rendering paths to ensure fast interactive responses on mobile networks.'
      ],
      technicalChallenges: [
        'Ensuring the custom form interacts perfectly with enterprise-wide marketing automation tracking codes.',
        'Handling responsive high-resolution assets without impacting overall page performance and LCP.'
      ],
      beforeImage: 'images/Tenable-5059-LP-C.jpg',
      afterImage: 'images/Tenable-5059-LP-V.jpg',
      beforeDescription: 'The original Tenable One campaign page with dense content and standard layout.',
      afterDescription: 'The redesigned campaign page featuring a modern hero design, organized benefits grid, and an optimized form.'
    },
    {
      id: 'invoicesimple-pricing-redesign',
      title: 'Invoice Simple Pricing & Plans',
      category: 'pricing-page',
      shortDescription: 'A sleek, conversion-focused redesign of the SaaS subscription pricing and packages page.',
      date: '2026',
      featured: false,
      isLive: false,
      thumbnail: { gradient: '135deg, #2563eb, #3b82f6' },
      liveUrl: 'https://www.invoicesimple.com/pricing-packages',
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'CRO'],
      tags: ['Pricing Page', 'SaaS Checkout', 'CRO', 'UX'],
      overview: 'An A/B test targeting the pricing page for Invoice Simple. The variant modernizes the SaaS plans presentation by introducing clean, comparative pricing cards, a billing cycle toggle (Monthly vs. Annual), and restructured benefit lists to reduce cart drop-offs.',
      whatChanged: [
        'Reconstructed the subscription card design with premium borders, typography, and clear visual tiering.',
        'Implemented a clean billing duration toggle (Monthly/Annual) showing explicit percentage savings.',
        'Simplified plan detail bullet points to focus on high-value features (e.g. unlimited invoices, client management).'
      ],
      frontendWork: [
        'Coded a custom interactive toggle button that dynamically updates the price values across all cards with swift animation transitions.',
        'Styled responsive cards that align side-by-side on desktop and stack into structured full-width cards on mobile.',
        'Ensured clean border highlights and active plan highlights to drive focus towards the recommended tier.'
      ],
      technicalChallenges: [
        'Developing dynamic JavaScript functions to update multiple price string states instantly without causing page layout shift (CLS).',
        'Making sure the checkout links generated for each plan dynamically adapt to selected coupon/annual discount codes.'
      ],
      beforeImage: 'images/Invoice-simple-C.jpg',
      afterImage: 'images/Invoice-simple-V.jpg',
      beforeDescription: 'The original pricing layout with complex details and less clear plan distinction.',
      afterDescription: 'The redesigned pricing page featuring comparative cards, billing toggle, and structured benefit highlights.'
    }
  ],

  webDevCategories: [
    { id: "all",       label: "All Projects", color: "#6366f1" },
    { id: "shopify",   label: "Shopify",      color: "#96bf48" },
    { id: "wordpress", label: "WordPress",    color: "#21759b" },
    { id: "react",     label: "React",        color: "#61dafb" },
    { id: "webflow",   label: "Webflow",      color: "#4353ff" }
  ],

  webProjects: [
    {
      id: 'buytruckwheels',
      title: 'BuyTruckWheels',
      category: 'shopify',
      shortDescription: 'E-commerce store for commercial truck wheels featuring Alcoa and Accuride products with technical specifications and financing integration.',
      date: '2021',
      featured: true,
      isLive: true,
      thumbnail: { gradient: '135deg, #96bf48, #5a8a1a' },
      liveUrl: 'https://buytruckwheels.com/',
      technologies: ['Shopify', 'Liquid', 'HTML', 'CSS', 'JavaScript'],
      tags: ['E-commerce', 'Shopify', 'Truck Wheels'],
      overview: 'BuyTruckWheels is an online retailer of commercial truck wheels operated by WS Trading LLC, specializing in USA-manufactured Alcoa aluminum and Accuride steel wheels. The site was designed with a utility-first approach, prioritizing getting trucking professionals to the right product quickly with detailed technical specifications.',
      keyFeatures: [
        'Product catalog with detailed technical specs including bolt circles, offsets, and wheel types',
        'Educational resource pages for Hub Pilot vs. Stud Pilot, Torque Specs, and Alcoa/Accuride crossover guides',
        'Affirm financing integration for higher-ticket purchases',
        'Transit time maps and warehouse location information',
        'Judge.me review integration for customer social proof',
        'Live chat support for real-time customer assistance'
      ],
      frontendWork: [
        'Customized Shopify theme using Liquid templating for product-specific technical data display',
        'Built responsive product catalog with detailed spec sheets and categorized navigation',
        'Integrated third-party apps including Affirm financing and Judge.me reviews',
        'Optimized mobile layout for field workers accessing the site from trucks and job sites'
      ],
      image: 'images/buytruckwheels-image.jpg'
    },
    {
      id: 'perkieprints',
      title: 'Perkie Prints',
      category: 'shopify',
      shortDescription: 'Custom pet portrait e-commerce store with an innovative instant preview tool and 20+ personalized products.',
      date: '2022',
      featured: true,
      isLive: true,
      thumbnail: { gradient: '135deg, #96bf48, #5a8a1a' },
      liveUrl: 'https://perkieprints.com/',
      technologies: ['Shopify', 'Liquid', 'HTML', 'CSS', 'JavaScript'],
      tags: ['E-commerce', 'Shopify', 'Pet Portraits'],
      overview: 'Perkie Prints transforms pet photos into custom artistic portraits across multiple art styles including Black & White, Color, Ink Wash, and Marker. The site offers a unique "preview before you pay" model with free digital previews and unlimited minor adjustments. Highly rated at 4.88/5 from 1,400+ reviews.',
      keyFeatures: [
        'Free instant preview tool — upload a pet photo and see it rendered in 4 art styles instantly',
        'Side-by-side comparison views showcasing original photo vs. artistic interpretations',
        'Intuitive step-by-step "How It Works" customer flow',
        'Before & After gallery showcasing real customer results',
        '20+ customizable product options from framed prints to apparel and accessories',
        'Junip review integration with 4.88/5 rating from 1,400+ reviews'
      ],
      frontendWork: [
        'Built conversion-optimized product pages with warm, pet-friendly aesthetics',
        'Implemented instant preview upload tool with multiple art style rendering',
        'Created side-by-side comparison views for customer photos vs. artistic output',
        'Designed mobile-first layout optimized for photo uploads from phone camera rolls'
      ],
      image: 'images/perkieprints-image.jpg'
    },
    {
      id: 'livegrowphotography',
      title: 'Live Grow Photography',
      category: 'wordpress',
      shortDescription: 'A visually stunning photography studio website featuring elegant gallery layouts and session booking for maternity, newborn, and portrait work.',
      date: '2021',
      featured: false,
      isLive: true,
      thumbnail: { gradient: '135deg, #21759b, #155a75' },
      liveUrl: 'https://www.livegrowphotography.com/',
      technologies: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'PHP'],
      tags: ['WordPress', 'Photography', 'Portfolio'],
      overview: 'Live Grow Photography is a professional portrait photography studio owned by photographer Vannessa, based in Holbrook, New York (Long Island). The site specializes in showcasing maternity, newborn, and portrait photography with a full-service studio experience including props, gowns, and professional retouching.',
      keyFeatures: [
        'Image-heavy gallery layouts optimized for showcasing photography portfolios',
        'Session booking and inquiry forms for client consultations',
        'Online gallery integration for client photo delivery',
        'Warm, brand-aligned design that reflects the studio\'s intimate style',
        'Mobile-optimized viewing experience for photo galleries'
      ],
      frontendWork: [
        'Designed and developed a visually stunning WordPress theme tailored for photography',
        'Built responsive image gallery layouts with lightbox functionality',
        'Implemented booking and contact forms with proper validation',
        'Optimized image loading performance for high-resolution photography content'
      ],
      image: 'images/livegrowphotography-image.jpg'
    },
    {
      id: 'groskylaw',
      title: 'Grosky Law Firm',
      category: 'wordpress',
      shortDescription: 'A professional, trust-building law firm website with structured practice area pages and lead conversion optimization.',
      date: '2021',
      featured: false,
      isLive: true,
      thumbnail: { gradient: '135deg, #21759b, #155a75' },
      liveUrl: 'https://groskylaw.com/',
      technologies: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'PHP'],
      tags: ['WordPress', 'Law Firm', 'Professional'],
      overview: 'Grosky Law Firm is a criminal defense law practice led by attorney Jason B. Grosky, a former prosecutor, serving Massachusetts and New Hampshire. The site was built to establish trust and authority while driving free consultation leads through prominent CTAs and structured practice area pages.',
      keyFeatures: [
        'Structured practice area pages for DUI/DWI, assault, juvenile law, and other criminal defense matters',
        'Prominent "FREE Consultation" CTAs positioned for maximum visibility',
        'Client testimonials and social proof sections for credibility',
        'Sticky phone number for immediate contact access',
        'Professional attorney imagery and trust-building design elements'
      ],
      frontendWork: [
        'Built a professional WordPress theme focused on trust and authority signals',
        'Implemented mobile-first responsive design with sticky contact elements',
        'Created structured practice area page templates for SEO optimization',
        'Optimized page load speed and cross-browser compatibility'
      ],
      image: 'images/groskylaw-image.jpg'
    },
    {
      id: 'zams-digital',
      title: 'ZAMS Digital',
      category: 'wordpress',
      shortDescription: 'A sleek agency website showcasing web development, branding, and digital marketing services with a modern professional layout.',
      date: '2020',
      featured: false,
      isLive: true,
      thumbnail: { gradient: '135deg, #21759b, #155a75' },
      liveUrl: 'http://stage.zams.digital/',
      technologies: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'PHP'],
      tags: ['WordPress', 'Agency', 'Digital Marketing'],
      overview: 'ZAMS Digital is a full-service digital agency offering website development (WordPress, Shopify, WooCommerce), branding (logo design, stationery), web application development, digital marketing (SEO, PPC, social media), and video animation services.',
      keyFeatures: [
        'Agency portfolio showcase highlighting past projects and case studies',
        'Service listing pages with detailed descriptions for each offering',
        'Modern layouts with clean typography and branding-focused design',
        'Contact and inquiry forms for lead generation',
        'Interactive portfolio sections with filtering capability'
      ],
      frontendWork: [
        'Developed a modern WordPress theme with clean, professional aesthetics',
        'Built service and portfolio page templates with dynamic content',
        'Implemented responsive design with smooth scrolling and animations',
        'Integrated contact forms and lead capture functionality'
      ],
      image: 'images/stage.zams.jpg'
    },
    {
      id: 'equalizer',
      title: 'Equalizer',
      category: 'wordpress',
      shortDescription: 'A custom WordPress website with tailored theme customizations and optimized content layout built during the staging phase.',
      date: '2021',
      featured: false,
      isLive: false,
      thumbnail: { gradient: '135deg, #21759b, #155a75' },
      liveUrl: 'https://equalizer918835316.wpcomstaging.com/',
      technologies: ['WordPress', 'HTML', 'CSS', 'JavaScript'],
      tags: ['WordPress', 'Custom Theme', 'Web Design'],
      overview: 'A custom WordPress website built on the WordPress.com platform. This project involved designing and developing a tailored theme with customized layouts, optimized content structure, and a polished user interface during the staging development phase.',
      keyFeatures: [
        'Custom WordPress theme design with tailored layouts',
        'Optimized content structure and information architecture',
        'Responsive design ensuring cross-device compatibility',
        'Clean typography and polished visual presentation',
        'WordPress CMS integration for easy content management'
      ],
      frontendWork: [
        'Built a custom WordPress theme on the WordPress.com Business tier platform',
        'Designed responsive page layouts with modern CSS techniques',
        'Implemented custom styling and typography for brand consistency',
        'Optimized for performance and SEO best practices'
      ],
      image: 'images/wpcomstaging-image.jpg'
    },
    {
      id: 'prestige-ny',
      title: 'Prestige NY',
      category: 'wordpress',
      shortDescription: 'A polished corporate website for a New York-based marketing and consulting firm with clean service pages and SEO-optimized content.',
      date: '2020',
      featured: false,
      isLive: true,
      thumbnail: { gradient: '135deg, #21759b, #155a75' },
      liveUrl: 'https://prestige-ny.com/',
      technologies: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'Yoast SEO'],
      tags: ['WordPress', 'Corporate', 'Marketing'],
      overview: 'Prestige NY is a marketing and consulting firm based in Melville, New York, specializing in customer acquisition, direct marketing campaigns, and brand ambassador training. They serve clients across telecommunications, financial services, smart home technology, and non-profit sectors.',
      keyFeatures: [
        'Clean corporate layout with professional service pages',
        'Team and culture sections showcasing the company\'s "promote from within" philosophy',
        'Career opportunities section with emphasis on growth culture',
        'SEO-optimized content powered by Yoast SEO plugin',
        'Contact forms and inquiry functionality for lead generation'
      ],
      frontendWork: [
        'Developed a polished WordPress theme with corporate brand identity',
        'Built structured service and about page templates',
        'Implemented Yoast SEO integration for search visibility optimization',
        'Created responsive design with clean navigation and professional imagery'
      ],
      image: 'images/prestige-ny-image.jpg'
    },
    {
      id: 'planetplaybellmore',
      title: 'Planet Play Bellmore',
      category: 'react',
      shortDescription: 'A vibrant React-based website for a premium indoor playground featuring online booking, party packages, and interactive event management.',
      date: '2022',
      featured: true,
      isLive: true,
      thumbnail: { gradient: '135deg, #61dafb, #2980b9' },
      liveUrl: 'https://www.planetplaybellmore.com/',
      technologies: ['React', 'JavaScript', 'HTML', 'CSS', 'Node.js'],
      tags: ['React', 'Booking System', 'Family Entertainment'],
      overview: 'Planet Play Bellmore is a premier indoor playground and party venue located at 418 Bedford Avenue, Bellmore, NY. The site features a wide range of attractions for children including a 700 sq ft two-level jungle gym, bounce house, arcade games, a dedicated toddler area, VR experiences, and a "Cosmic Cafe" for parents.',
      keyFeatures: [
        'Online booking and reservation system for "Open Play" sessions',
        'Birthday party package browser with customizable add-ons and electronic invitations',
        'Dynamic event calendar for scheduling and availability',
        'Digital waiver management system for streamlined check-in',
        'Vibrant, colorful UI designed to appeal to families with children',
        'VR experience and attraction showcase pages'
      ],
      frontendWork: [
        'Built the entire frontend using React with component-based architecture',
        'Developed an interactive booking system with real-time availability',
        'Created party package builder with dynamic pricing and add-on selection',
        'Implemented responsive, mobile-friendly design with vibrant animations'
      ],
      image: 'images/planetplaybellmore-image.jpg'
    },
    {
      id: 'veridian-brand',
      title: 'Veridian',
      category: 'webflow',
      shortDescription: 'A sleek Webflow-built brand and consulting website featuring modern design aesthetics, smooth animations, and CMS-driven content.',
      date: '2023',
      featured: false,
      isLive: true,
      thumbnail: { gradient: '135deg, #4353ff, #2d3abf' },
      liveUrl: 'https://veridian-brand1.webflow.io/',
      technologies: ['Webflow', 'HTML', 'CSS', 'JavaScript'],
      tags: ['Webflow', 'Agency', 'Brand Design'],
      overview: 'Veridian is a brand and consulting agency website built entirely on the Webflow platform. The site showcases a clean, professional layout with modern design aesthetics, smooth Webflow-native animations, and CMS-driven content management for a professional services firm.',
      keyFeatures: [
        'Built entirely on Webflow platform with native CMS integration',
        'Clean, professional consulting and agency layout',
        'Smooth Webflow-native interactions and animations',
        'Modern typography and cohesive branding elements',
        'Component-based design system for maintainability',
        'Responsive design across all device sizes'
      ],
      frontendWork: [
        'Designed and developed the complete site in Webflow Designer',
        'Implemented smooth scroll-triggered animations and interactions',
        'Built CMS collections for dynamic content management',
        'Created a component-based design system for visual consistency'
      ],
      image: 'images/veridian-brand1-image.jpg'
    },
    {
      id: 'anytimefitness-uat',
      title: 'Anytime Fitness (Location Page)',
      category: 'webflow',
      shortDescription: 'A location-specific landing page for the world\'s largest 24/7 gym franchise, built on Webflow with a scalable franchise design system.',
      date: '2023',
      featured: true,
      isLive: true,
      thumbnail: { gradient: '135deg, #4353ff, #2d3abf' },
      liveUrl: 'https://uat.anytimefitness.com/locations/algonac-michigan-4783',
      technologies: ['Webflow', 'HTML', 'CSS', 'JavaScript'],
      tags: ['Webflow', 'Fitness', 'Franchise'],
      overview: 'A location-specific detail page for Anytime Fitness Algonac, Michigan \u2014 part of the world\'s largest 24/7 gym franchise. This UAT version represents the broader migration from legacy systems to Webflow, featuring a scalable design system that serves thousands of franchise locations worldwide.',
      keyFeatures: [
        'Location-specific detail page with address, hours, and contact information',
        'Gym finder integration with map and proximity detection',
        'Amenity highlights and facility features listing',
        '"Try Us Free" and "Join Now" CTAs for lead conversion',
        'Hybrid Webflow + React architecture for interactive booking components',
        'Scalable design system serving thousands of franchise locations'
      ],
      frontendWork: [
        'Built location page template in Webflow with CMS-driven dynamic content',
        'Implemented gym finder and amenity listing components',
        'Created mobile-first responsive layout matching franchise brand guidelines',
        'Developed scalable design system for cross-location consistency'
      ],
      image: 'images/anytimefitness-image-uat.jpg'
    },
    {
      id: 'orangetheory',
      title: 'Orangetheory Fitness India',
      category: 'webflow',
      shortDescription: 'The India regional site for a global boutique fitness franchise, built on Webflow with integrated booking components and multi-region localization.',
      date: '2023',
      featured: true,
      isLive: true,
      thumbnail: { gradient: '135deg, #f36f21, #c95a1a' },
      liveUrl: 'https://www.orangetheory.com/en-in',
      technologies: ['Webflow', 'HTML', 'CSS', 'JavaScript', 'React'],
      tags: ['Webflow', 'Fitness', 'Enterprise'],
      overview: 'Orangetheory Fitness is a global franchise offering science-backed, heart-rate-based HIIT group workouts. The India regional site serves studios in cities like Mumbai and Hyderabad, offering class booking, membership information, and franchise opportunities. The site was migrated from the Adobe MarTech stack to Webflow.',
      keyFeatures: [
        'Enterprise-scale Webflow site managing thousands of studio locations globally',
        'Studio locator with location-specific detail pages',
        'Free introductory class booking flow for lead generation',
        'FAQ and educational content about the Orangetheory workout science',
        'Multi-language and regional localization (en-in for India)',
        'Bold orange brand identity with energetic, fitness-focused design'
      ],
      frontendWork: [
        'Developed regional pages in Webflow with CMS-driven studio content',
        'Integrated React-powered booking components for class registration',
        'Built responsive layouts with Orangetheory\'s bold brand identity',
        'Implemented localization for the Indian market with region-specific content'
      ],
      image: 'images/orangetheory-image.jpg'
    },
    {
      id: 'anytimefitness-main',
      title: 'Anytime Fitness',
      category: 'webflow',
      shortDescription: 'The flagship website for the world\'s largest 24/7 gym franchise, built on Webflow with a global gym finder and enterprise design system.',
      date: '2023',
      featured: true,
      isLive: true,
      thumbnail: { gradient: '135deg, #522398, #3a1a6e' },
      liveUrl: 'https://anytimefitness.com/',
      technologies: ['Webflow', 'HTML', 'CSS', 'JavaScript', 'React'],
      tags: ['Webflow', 'Fitness', 'Enterprise'],
      overview: 'Anytime Fitness is the world\'s largest and fastest-growing fitness franchise with over 5,000 locations across 40+ countries. Members get 24/7 access to any location worldwide using smartphone-enabled NFC keys. The site was migrated from WordPress and legacy systems to Webflow for better scalability and design team workflow.',
      keyFeatures: [
        'Global gym finder and locator with geolocation and interactive map',
        'Membership signup and free trial registration flows',
        'SmartCoaching platform and companion app showcase',
        'Scalable design system maintaining franchise brand consistency',
        'CMS managing content and location data across 5,000+ locations',
        'Localization support for global markets across 40+ countries'
      ],
      frontendWork: [
        'Developed the flagship Webflow site with enterprise-scale CMS architecture',
        'Built React-powered interactive components for gym finder and booking flows',
        'Created a scalable design system for franchise-wide brand consistency',
        'Implemented responsive mobile-first design with modern purple brand palette'
      ],
      image: 'images/anytimefitness-image.jpg'
    }
  ]
};
