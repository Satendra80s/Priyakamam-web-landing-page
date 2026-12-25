import { SiteData } from '../types/site';
import { DEFAULT_OFFER_PLACEHOLDERS } from './offerContent';

const asset = (relPath: string) => `${import.meta.env.BASE_URL}${relPath.replace(/^\/+/, '')}`;

export const DEFAULT_SITE_DATA: SiteData = {
  settings: {
    hero: {
      brandName: 'Product Rise',
      brandTagline: 'with PRiyanka',
      courseTitle: 'The Ecosystem Growth Strategy Masterclass',
      badgeText: 'FREE LIVE MASTERCLASS  ·  90 MINUTES',
      headline: 'Grow through strategy.',
      headlineHighlight: 'Scale through ecosystems.',
      description:
        'Connect your positioning, offers, routes to market, and trusted relationships into a repeatable ecosystem-led growth engine — targeting 30%+ of pipeline in 90 days without relying only on your own resources.',
      primaryCtaText: 'Reserve a free seat',
      secondaryCtaText: 'Explore Curriculum',
      duration: '90 Min · Live Working Session',
      level: 'Founders & B2B Leaders',
      format: 'Live Online + Workbook',
      cohortStart: 'Strategy before tactics · Built for lean, ambitious teams',
      heroVideoUrl: '',
      heroVideoThumbnail: asset('images/project-lakehouse.jpg'),
      heroVideoDuration: '02:45',
      heroVideoTitle: 'The Product Rise with PRiyanka Method',
      highlights: [
        { label: 'Target Pipeline', value: '30%+' },
        { label: 'Core Moves', value: '3' },
        { label: 'Sprint Window', value: '90 Days' },
        { label: 'Workbook', value: 'Included' },
      ],
    },
    instructor: {
      fullName: 'Priyanka Puthran',
      designation: 'Founder, Product Rise with PRiyanka · Ecosystem-Led Growth Strategist',
      yearsExperience: 'Strategy & Ecosystems',
      portraitUrl: asset('images/instructor-portrait.jpg'),
      bio: 'Priyanka Puthran helps ambitious B2B technology ventures, service firms, and agencies move beyond linear, effort-heavy growth into clear, repeatable ecosystem-led growth engines.',
      extendedBio:
        'Through Product Rise with PRiyanka, she connects strategic direction, complementary offers, routes to market, and co-selling execution — equipping leaders and lean teams with practical frameworks, playbooks, and operating rhythms rather than disconnected tactics.',
      currentCompany: 'Product Rise with PRiyanka',
      previousCompanies: ['B2B Technology Ventures', 'Services & Agencies', 'Adjacent B2B Ecosystems'],
      expertise: [
        'Growth Thesis & Positioning',
        'Ecosystem Mapping',
        'Shared Offer Design',
        'Co-Selling & Alliances',
        'Routes to Market',
        'Partner Marketing Playbooks',
        '90-Day Operating Rhythm',
        'CRM & Opportunity Tracking',
      ],
      achievements: [
        'Designed the 3-move Product Rise with PRiyanka method connecting strategy, ecosystem design, and weekly execution cadence.',
        'Created the 30-Day Ecosystem Sprint to help teams map 20 strategic relationships and open 5 shared-opportunity conversations.',
        'Built practical assets including the Ecosystem Mapping Workbook, One-Page Growth Brief, and AI outreach prompt engine.',
        'Advises founders and GTM leaders across B2B technology, services, and adjacent industries on compounding partner-led pipeline.',
      ],
      linkedinUrl: 'https://www.linkedin.com',
    },
    whyChoose: [
      {
        id: 'why-1',
        title: 'Strategy Before Tactics',
        description:
          'Stop running disconnected campaigns. Define one clear growth thesis about where your business will win before scaling outreach.',
        icon: 'Compass',
      },
      {
        id: 'why-2',
        title: 'Linear to Ecosystem Leverage',
        description:
          'Shift away from rising cost per opportunity and daily internal effort toward shared momentum with complementary partners.',
        icon: 'Layers',
      },
      {
        id: 'why-3',
        title: '90-Minute Working Session',
        description:
          'Not a passive slide deck — leave the live masterclass with your priorities clarified and a tangible next-step action plan.',
        icon: 'Zap',
      },
      {
        id: 'why-4',
        title: 'Practical Workbooks Included',
        description:
          'Get the ecosystem mapping workbook and one-page growth brief template to turn discussion directly into execution.',
        icon: 'BookOpen',
      },
      {
        id: 'why-5',
        title: '30-Day Ecosystem Sprint',
        description:
          'Follow concrete milestones: define your growth thesis, map 20 ecosystem relationships, and open 5 shared-opportunity conversations.',
        icon: 'Rocket',
      },
      {
        id: 'why-6',
        title: 'Co-Selling & GTM Playbooks',
        description:
          'Learn how complementary products, services, channels, advisors, and alliances align around a stronger customer outcome.',
        icon: 'Workflow',
      },
      {
        id: 'why-7',
        title: 'Support Tiers That Scale',
        description:
          'Start free with the live masterclass, then choose Silver foundations, Gold implementation, or Diamond high-touch advisory.',
        icon: 'Award',
      },
      {
        id: 'why-8',
        title: 'Private Community & Live Q&A',
        description:
          'Connect with lean, ambitious B2B leaders building repeatable ecosystem-sourced pipeline alongside weekly live guidance.',
        icon: 'Users',
      },
    ],
    careerPaths: [
      {
        id: 'career-1',
        role: 'B2B Technology Ventures',
        description:
          'Move beyond direct outbound bottlenecks by connecting your product with complementary platforms, integrations, and trusted advisors.',
        skillsRequired: ['Growth Thesis', 'Ecosystem Mapping', 'Co-Sell Offers', 'Pipeline Attribution'],
        industries: ['SaaS', 'Cloud & Data', 'DevTools', 'Enterprise Tech'],
        growthPath: 'Linear Direct Growth → Ecosystem-Connected → Compounding Partner Pipeline',
      },
      {
        id: 'career-2',
        role: 'Services & Agencies',
        description:
          'Replace unpredictable referral streaks with deliberate, repeatable routes to market alongside technology and advisory partners.',
        skillsRequired: ['Shared Value Design', 'Joint Campaigns', 'Delivery Positioning', 'Review Cadence'],
        industries: ['Digital Agencies', 'IT Consulting', 'RevOps', 'Implementation Firms'],
        growthPath: 'Ad-Hoc Referrals → Structured Alliances → Repeatable Shared Opportunities',
      },
      {
        id: 'career-3',
        role: 'Adjacent B2B Businesses',
        description:
          'Align the organizations already serving your target customer to expand deal leverage, trust, and total customer value.',
        skillsRequired: ['Customer Insight', 'Channel Strategy', 'Opportunity Tracking', '90-Day Planning'],
        industries: ['FinTech', 'B2B Marketplaces', 'Advisory', 'Training & EdTech'],
        growthPath: 'Internal Effort Only → Aligned Ecosystem → Strategic Co-Selling Engine',
      },
      {
        id: 'career-4',
        role: 'Founders & Partnership Leaders',
        description:
          'Bring marketing, sales, product, and partnerships under one shared strategic thesis with clear owners and weekly rhythm.',
        skillsRequired: ['Cross-Functional Alignment', 'Executive Storytelling', 'CRM Setup', 'Deal-Making'],
        industries: ['Growth-Stage Startups', 'Mid-Market B2B', 'Scale-Ups', 'Venture Studios'],
        growthPath: 'Disconnected Tactics → Connected System → Scalable Operating Rhythm',
      },
    ],
    pricing: {
      planName: 'The Ecosystem Growth Strategy Masterclass',
      subtitle:
        'Start with the free 90-minute live working session, or choose the program tier that matches your stage of growth.',
      currency: 'USD',
      originalPrice: 199,
      currentPrice: 0,
      limitedOfferEnabled: true,
      limitedOfferLabel: 'Free Live Working Session · Workbook & Growth Brief Included',
      limitedOfferEndsAt: '2026-12-31T23:59:59Z',
      inclusions: [
        '90-minute live online working session led by Priyanka Puthran',
        'Move 01: Set your strategic growth direction & thesis',
        'Move 02: Design your ecosystem map & shared customer value',
        'Move 03: Connect routes to market, owners & next steps',
        'Ecosystem mapping workbook (CSV template)',
        'One-page ecosystem growth brief template',
        '30-day sprint roadmap for opening 5 shared opportunities',
        'Clear guidance on Silver, Gold & Diamond next steps',
      ],
      paymentProvider: 'none',
      paymentNote:
        'The live masterclass working session is completely free to reserve. Paid program enrollments (Silver, Gold, Diamond) connect cleanly to Razorpay or Stripe once configured.',
      ctaText: 'Reserve my free seat',
      seatsNote: 'Free · Practical working session · No credit card required.',
      programs: [
        {
          id: 'silver',
          name: 'Silver',
          descriptor: 'Strategy Foundations',
          priceLabel: '$97–$199',
          priceNote: 'Foundational access',
          summary: 'Clarify your growth strategy and build the foundations of a valuable business ecosystem.',
          features: [
            'Pre-recorded Strategy and Ecosystem Foundations curriculum',
            'AI ecosystem-mapping and outreach prompt engine',
            'Essential strategy, offer, and pitch templates',
            'Private community access',
          ],
        },
        {
          id: 'gold',
          name: 'Gold',
          descriptor: 'The Ecosystem Engine',
          priceLabel: '$997–$1,997',
          priceNote: 'Full implementation program',
          summary: 'Turn your strategy into an operating growth system with live support and curated connections.',
          badge: 'Most complete',
          highlighted: true,
          features: [
            'Full strategy and ecosystem SOP library',
            'Go-to-market and partner marketing playbooks',
            'Opportunity and co-selling CRM setup',
            'Weekly live Q&A and hot-seat calls',
            'Curated ecosystem matchmaking',
          ],
        },
        {
          id: 'diamond',
          name: 'Diamond',
          descriptor: 'Inner Circle',
          priceLabel: '$5,000+',
          priceNote: 'High-touch advisory',
          summary: 'Bring senior strategy, ecosystem design, and deal-making experience into your corner.',
          features: [
            'Direct strategic introductions',
            'Fractional growth and ecosystem advisory',
            'Custom GTM and ecosystem-launch audits',
            'Semi-annual retreats and masterminds',
          ],
        },
      ],
    },
    finalCta: {
      headline: 'Your next best strategic move starts here.',
      description:
        'Turn your business strategy into a repeatable ecosystem-led growth engine — clarifying where you win, aligning trusted relationships, and executing your next 90 days.',
      buttonText: 'Reserve my free seat',
      secondaryNote: 'Free 90-minute working session · Includes the ecosystem mapping workbook & one-page growth brief.',
    },
    footer: {
      email: 'hello@priyankaputhran.example',
      phone: '+91 98765 43210',
      whatsappNumber: '919876543210',
      location: 'Live Online Worldwide · Product Rise with PRiyanka',
      linkedinUrl: 'https://www.linkedin.com',
      instagramUrl: 'https://www.instagram.com',
      youtubeUrl: 'https://www.youtube.com',
      instructorBlurb:
        'Helping ambitious businesses connect clear strategy, valuable relationships, and ecosystem-led execution. Founded by Priyanka Puthran.',
      copyrightName: 'Product Rise with PRiyanka · Priyanka Puthran',
    },
    mediaLibrary: [
      {
        id: 'media-1',
        label: 'Priyanka Puthran Portrait',
        url: asset('images/instructor-portrait.jpg'),
        type: 'image',
        usage: 'About Instructor & Hero Pill',
      },
      {
        id: 'media-2',
        label: 'Ecosystem Architecture Visual',
        url: asset('images/project-lakehouse.jpg'),
        type: 'image',
        usage: 'Hero Video Preview & Framework 1',
      },
      {
        id: 'media-3',
        label: 'Connected Systems Visual',
        url: asset('images/project-warehouse.jpg'),
        type: 'image',
        usage: 'Framework 2 Thumbnail',
      },
      {
        id: 'media-4',
        label: 'Client Portrait — Rohan',
        url: asset('images/student-1.jpg'),
        type: 'image',
        usage: 'Testimonial Card 1',
      },
    ],
    placeholders: DEFAULT_OFFER_PLACEHOLDERS,
  },
  learningTopics: [
    {
      id: 'topic-1',
      title: 'Fix Misaligned Priorities',
      description:
        'Unite marketing, sales, product, and partnerships around one clear strategic growth thesis so teams stop pulling in different directions.',
      icon: 'Compass',
      tag: 'Bottleneck 01',
    },
    {
      id: 'topic-2',
      title: 'Break Linear Growth Limits',
      description:
        'Move beyond growth models where every opportunity depends solely on your own budget, outreach, and daily internal effort.',
      icon: 'Zap',
      tag: 'Bottleneck 02',
    },
    {
      id: 'topic-3',
      title: 'Systemize Execution',
      description:
        'Connect good ideas to clear owners, shared opportunities, measurable milestones, and a repeatable weekly operating rhythm.',
      icon: 'Workflow',
      tag: 'Bottleneck 03',
    },
    {
      id: 'topic-4',
      title: 'Set Strategic Direction',
      description:
        'Move 01: Choose the customers, opportunities, and competitive advantages that deserve your focus now — not every possible path.',
      icon: 'Layers',
      tag: 'Move 01',
    },
    {
      id: 'topic-5',
      title: 'Design the Ecosystem',
      description:
        'Move 02: Connect complementary products, services, channels, advisors, and alliances around a stronger shared customer outcome.',
      icon: 'Users',
      tag: 'Move 02',
    },
    {
      id: 'topic-6',
      title: 'Shape Shared Offers',
      description:
        'Craft joint value propositions and co-selling pitches that give partners a compelling reason to promote and build alongside you.',
      icon: 'Sparkles',
      tag: 'Shared Value',
    },
    {
      id: 'topic-7',
      title: 'Build Routes to Market',
      description:
        'Turn joint campaigns, referrals, integrations, and trusted relationships into visible, repeatable ecosystem-sourced pipeline.',
      icon: 'BarChart3',
      tag: 'Pipeline',
    },
    {
      id: 'topic-8',
      title: 'Activate a 90-Day Rhythm',
      description:
        'Move 03: Launch your 30-day sprint, track opportunities in CRM, and maintain momentum with weekly reviews and clear ownership.',
      icon: 'Rocket',
      tag: 'Move 03',
    },
  ],
  curriculum: [
    {
      id: 'mod-1',
      moduleNumber: '01',
      title: 'Why Growth Stalls: Linear vs. Ecosystem-Led Models',
      summary: 'Diagnose why effort keeps rising while leverage stalls, and reframe your growth report around shared momentum.',
      duration: '15 Min · Session Block',
      topics: [
        'Spotting disconnected tactics and rising cost per opportunity',
        'Aligning marketing, sales, product, and partnerships on one thesis',
        'Comparing daily internal effort against compounding ecosystem leverage',
        'Setting a realistic target toward 30%+ ecosystem-sourced pipeline',
      ],
      videoPreviewTitle: 'Preview: Shifting From Linear Effort to Ecosystem Leverage',
      videoPreviewUrl: '',
    },
    {
      id: 'mod-2',
      moduleNumber: '02',
      title: 'Move 01 — Set the Strategic Direction',
      summary: 'Choose the customers, opportunities, and advantages that deserve your focus right now.',
      duration: '20 Min · Working Block',
      topics: [
        'Drafting a sharp one-page strategic growth thesis',
        'Pinpointing the customer outcome your business uniquely improves',
        'Deciding what to prioritize — and what to deliberately ignore',
        'Aligning leadership and lean teams around clear strategic choices',
      ],
      videoPreviewTitle: 'Preview: Writing Your One-Page Growth Thesis',
      videoPreviewUrl: '',
    },
    {
      id: 'mod-3',
      moduleNumber: '03',
      title: 'Move 02 — Design the Ecosystem Advantage',
      summary: 'Connect complementary products, services, channels, advisors, and communities into one connected map.',
      duration: '25 Min · Working Block',
      topics: [
        'Mapping the 20 best-fit organizations already serving your customers',
        'Evaluating strategic alignment, shared value, and warm paths',
        'Designing a shared offer more valuable than acting alone',
        'Structuring co-selling and joint go-to-market routes to market',
      ],
      videoPreviewTitle: 'Preview: Using the Ecosystem Mapping Workbook',
      videoPreviewUrl: '',
    },
    {
      id: 'mod-4',
      moduleNumber: '04',
      title: 'Move 03 — Build the Operating Rhythm',
      summary: 'Turn strategy into clear owners, shared opportunities, measurable milestones, and repeatable execution.',
      duration: '20 Min · Working Block',
      topics: [
        'Assigning owners and weekly cadence to active relationships',
        'Making ecosystem-sourced opportunities visible from first touch to revenue',
        'Setting up lightweight opportunity & co-selling CRM tracking',
        'Reviewing milestones inside a 90-day operating scoreboard',
      ],
    },
    {
      id: 'mod-5',
      moduleNumber: '05',
      title: 'Your 30-Day Ecosystem Sprint & Live Q&A',
      summary: 'Walk out with three concrete milestones to turn strategic intent into immediate market movement.',
      duration: '10 Min · Action Plan',
      topics: [
        'Milestone 01: Finalize one clear strategic growth thesis',
        'Milestone 02: Prioritize 20 high-fit ecosystem relationships',
        'Milestone 03: Open 5 concrete shared-opportunity conversations',
        'Open Q&A and next-step guidance across Silver, Gold & Diamond',
      ],
    },
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'One-Page Ecosystem Growth Brief',
      category: 'Included Workbook',
      description:
        'A crisp working blueprint covering your strategic growth thesis, customer outcome, ecosystem advantage, shared offer, route to market, and 90-day scoreboard.',
      thumbnail: asset('images/project-lakehouse.jpg'),
      technologies: ['Growth Thesis', 'Shared Offer', '90-Day Scoreboard'],
      skillsGained: [
        'Strategic clarity across teams',
        'Sharp customer outcome framing',
        'Defined joint value proposition',
        'Clear owner accountability',
      ],
      architectureHighlights: 'Included free inside the 90-minute live working session.',
    },
    {
      id: 'proj-2',
      name: 'Ecosystem Mapping Workbook & CRM Matrix',
      category: 'Execution Tool',
      description:
        'A structured CSV workbook to prioritize complementary products, services, channels, advisors, and communities by shared customer, strategic fit, warm path, and next action.',
      thumbnail: asset('images/project-warehouse.jpg'),
      technologies: ['Ecosystem Map', 'Warm Paths', 'Co-Sell Tracking'],
      skillsGained: [
        'Prioritizing top 20 relationships',
        'Evaluating partner fit objectively',
        'Tracking first shared actions',
        'Building pipeline visibility',
      ],
      architectureHighlights: 'Transforms partner lists from passive spreadsheets into active opportunity engines.',
    },
    {
      id: 'proj-3',
      name: '30-Day Ecosystem Sprint Blueprint',
      category: 'Market Activation',
      description:
        'A step-by-step milestone cadence guiding you from one clear growth thesis to 20 prioritized relationships and 5 active shared-opportunity conversations.',
      thumbnail: asset('images/project-lakehouse.jpg'),
      technologies: ['Milestone 01–03', 'Outreach Prompts', 'Weekly Cadence'],
      skillsGained: [
        'Opening high-trust partner dialogs',
        'Validating shared customer value',
        'Agreeing on useful first actions',
        'Sustaining weekly execution momentum',
      ],
      architectureHighlights: 'Built for lean teams committing three focused hours per week.',
    },
    {
      id: 'proj-4',
      name: 'Growth Strategy Scorecard Framework',
      category: 'Readiness Diagnostic',
      description:
        'Evaluate your readiness across 6 core dimensions — growth thesis, ecosystem map, shared offer, routes to market, attribution reporting, and protected weekly execution.',
      thumbnail: asset('images/project-warehouse.jpg'),
      technologies: ['Foundation Stage', 'Momentum Stage', 'Scale Stage'],
      skillsGained: [
        'Pinpointing your real bottleneck',
        'Choosing the right program tier',
        'Focusing on highest-leverage steps',
        'Measuring progress over 90 days',
      ],
      architectureHighlights: 'Reveals whether to start with Silver foundations, Gold systems, or Diamond advisory.',
    },
  ],
  testimonials: [
    {
      id: 'test-1',
      name: 'Rohan Kulkarni',
      role: 'Founder & Managing Partner',
      previousRole: 'Outbound-Only Growth',
      company: 'FinEdge Advisory',
      photo: asset('images/student-1.jpg'),
      review:
        'Priyanka helped us stop treating partnerships as random coffee chats. Mapping our top 20 complementary firms and agreeing on one shared offer completely changed how we build pipeline.',
      careerStory: 'Shifted from ad-hoc referrals to a structured co-selling motion with clear weekly reviews.',
      rating: 5,
      cohort: 'Masterclass Attendee',
    },
    {
      id: 'test-2',
      name: 'Ananya Deshmukh',
      role: 'Head of Alliances',
      previousRole: 'Enterprise Sales Lead',
      company: 'BrightCart B2B',
      photo: '',
      review:
        'The One-Page Growth Brief finally brought product, sales, and marketing into alignment. Every move in the Product Rise method is sharp, practical, and immediately usable.',
      careerStory: 'Unified cross-functional GTM teams around a shared 90-day ecosystem scoreboard.',
      rating: 5,
      cohort: 'Gold — Ecosystem Engine',
    },
    {
      id: 'test-3',
      name: 'Karthik Nair',
      role: 'Co-Founder',
      previousRole: 'Agency Director',
      company: 'ScaleGrid Digital',
      photo: '',
      review:
        'Our growth used to stall whenever internal outreach slowed down. The 30-day sprint pushed us to open five real shared-opportunity conversations with technology partners we already respected.',
      careerStory: 'Added partner-sourced routes to market alongside direct client acquisition.',
      rating: 5,
      cohort: 'Silver — Strategy Foundations',
    },
    {
      id: 'test-4',
      name: 'Meera Iyer',
      role: 'VP of Growth Strategy',
      previousRole: 'Product Marketing Lead',
      company: 'NovaCloud Ventures',
      photo: '',
      review:
        'Clear, strategic, and zero fluff. Instead of throwing more tactics at our team, we built a simple operating rhythm where every alliance has an owner, milestone, and measurable outcome.',
      careerStory: 'Established CRM-tracked ecosystem attribution from first touch to closed revenue.',
      rating: 5,
      cohort: 'Diamond — Inner Circle',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'Who is this masterclass and program designed for?',
      answer:
        'It is designed for leaders shaping B2B technology ventures, services and agencies, and adjacent B2B businesses who want to grow beyond their own direct resources through ecosystem-led strategy.',
      category: 'Audience',
    },
    {
      id: 'faq-2',
      question: 'What happens during the free 90-minute live masterclass?',
      answer:
        'It is a practical working session — not a slide dump. You will clarify the growth opportunities that matter most, design shared value around a real customer outcome, and connect routes to market, owners, and measurable next steps.',
      category: 'Masterclass',
    },
    {
      id: 'faq-3',
      question: 'What templates or tools are included with registration?',
      answer:
        'Every attendee receives the Ecosystem Mapping Workbook (structured template to evaluate your top 20 relationships) and the One-Page Ecosystem Growth Brief.',
      category: 'Resources',
    },
    {
      id: 'faq-4',
      question: 'What is the difference between Silver, Gold, and Diamond?',
      answer:
        'Silver ($97–$199) delivers Strategy Foundations with curriculum, AI prompts, and templates. Gold ($997–$1,997) is The Ecosystem Engine with full SOPs, GTM playbooks, CRM setup, live Q&A, and matchmaking. Diamond ($5,000+) provides high-touch Inner Circle advisory, custom audits, and direct strategic introductions.',
      category: 'Programs',
    },
    {
      id: 'faq-5',
      question: 'How much weekly time do we need to execute this?',
      answer:
        'The system is built for lean, ambitious teams. Protecting three focused hours each week is enough to complete your 30-day sprint and maintain a consistent 90-day ecosystem operating rhythm.',
      category: 'Commitment',
    },
    {
      id: 'faq-6',
      question: 'Do you guarantee 30%+ pipeline or specific revenue results?',
      answer:
        'No — 30%+ ecosystem-sourced pipeline is a strategic target and benchmark, not a guarantee. Real outcomes depend on your market, offer fit, relationship quality, and consistent weekly execution.',
      category: 'Outcomes',
    },
    {
      id: 'faq-7',
      question: 'How do I reserve my seat or enroll in a program?',
      answer:
        'Click "Reserve a free seat" or choose any program tier (Silver, Gold, or Diamond) to submit your registration details. Online payment checkout activates cleanly once payment gateway keys are configured.',
      category: 'Enrollment',
    },
  ],
  enrollments: [
    {
      id: 'enr-seed-1',
      fullName: 'Siddharth Verma',
      email: 'siddharth.v@example.com',
      phone: '+91 98111 22334',
      currentRole: 'Founder · B2B SaaS',
      experienceLevel: 'Momentum Stage',
      goals: 'Reserve free masterclass & explore Gold — The Ecosystem Engine.',
      status: 'enrolled',
      paymentStatus: 'paid',
      amountQuoted: 0,
      currency: 'USD',
      createdAt: '2026-12-14T10:20:00Z',
    },
    {
      id: 'enr-seed-2',
      fullName: 'Neha Rao',
      email: 'neha.rao@example.com',
      phone: '+91 99002 44556',
      currentRole: 'Agency Partner',
      experienceLevel: 'Foundation Stage',
      goals: 'Build a repeatable partner mapping system over the next 90 days.',
      status: 'contacted',
      paymentStatus: 'pending',
      amountQuoted: 0,
      currency: 'USD',
      createdAt: '2026-12-17T15:45:00Z',
    },
  ],
};
