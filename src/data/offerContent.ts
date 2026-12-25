export interface OfferPlaceholders {
  calendlyUrl: string;
  teamTrainingFormat: string;
  webinarDate: string;
  workshopFormat: string;
  proofBlock: string;
}

export const PLACEHOLDER_LABELS: Record<keyof OfferPlaceholders, string> = {
  calendlyUrl: '[[PLACEHOLDER: Calendly link]]',
  teamTrainingFormat: '[[PLACEHOLDER: length and group size]]',
  webinarDate: '[[PLACEHOLDER: date and time, US and India]]',
  workshopFormat: '[[PLACEHOLDER: date and length]]',
  proofBlock: '[[PLACEHOLDER: one client result, with written permission: who, the problem, what changed]]',
};

export function isPlaceholderFilled(value?: string): boolean {
  const trimmed = (value || '').trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('[[PLACEHOLDER')) return false;
  return true;
}

export const DEFAULT_OFFER_PLACEHOLDERS: OfferPlaceholders = {
  calendlyUrl: '',
  teamTrainingFormat: '',
  webinarDate: '',
  workshopFormat: '',
  proofBlock: '',
};

export const OFFER_COPY = {
  seo: {
    homeTitle: 'Product Rise by Priyanka | US readiness and AI product coaching',
    homeDescription:
      'Get your tech company ready to sell in the US, or test your startup idea before you build it. Work directly with Priyanka, ex-Disney, PwC and ADP.',
    workTitle: 'Work With Me | Product Rise by Priyanka',
    workDescription:
      'US Readiness Diagnostic, team AI training, and founder workshops. See what you leave with and book a free fit call.',
  },
  home: {
    headline: 'Know who to sell to, what to offer and what to say.',
    subhead:
      "Product Rise helps tech companies get ready to sell in the US, and helps founders turn an idea into something people will pay for. You work directly with me, Priyanka. I've spent about 20 years in product at Disney, PwC and ADP.",
    primaryCta: 'Book a free fit call',
    secondaryLink: 'See how we can work together',
    segmentTitle: 'Which one sounds like you?',
    segments: [
      {
        id: 'tech-company',
        title: 'I run a tech company',
        quote: "We do good work, but our US pitch sounds like every other vendor's.",
        linkLabel: 'Get US-ready',
        href: '/work-with-me#companies',
        tone: 'butter' as const,
      },
      {
        id: 'founder',
        title: "I'm a founder",
        quote: "I have an idea, or I've built something, and nobody's buying yet.",
        linkLabel: 'Test my idea',
        href: '/work-with-me#founders',
        tone: 'peach' as const,
      },
      {
        id: 'team-leader',
        title: 'I lead a team',
        quote: "Our people know their jobs. They don't know how to build with AI yet.",
        linkLabel: 'Train my team',
        href: '/work-with-me#teams',
        tone: 'lavender' as const,
      },
    ],
  },
  workWithMe: {
    headline: 'Start with the problem in front of you.',
    intro:
      'Every option below ends with something you can use: a decision, a pitch, a plan or a tested idea. If you\'re not sure where to start, book a call and I\'ll tell you, even if the answer is "not yet."',
  },
  companies: {
    sectionTitle: 'Get ready to sell in the US',
    sectionText: 'For IT services and software companies outside the US that already have paying clients at home.',
    diagnostic: {
      eyebrow: 'Featured offer',
      title: 'US Readiness Diagnostic',
      line: 'In two weeks, know which US buyer to go after, what to offer them and what to say.',
      deliverablesTitle: 'You leave with:',
      deliverables: [
        'One US target: the industry, company size and job title to focus on, and who to ignore',
        'One clear offer: what you sell, the result, the price range and your proof',
        'A rewritten pitch: a one-line message, a 5-slide sales deck and answers to your top 5 objections',
        'Three outreach messages and the criteria for building a list of 50 target companies',
        'A 90-day plan with weekly actions, owners and numbers to track',
      ],
      stepsTitle: 'How it works:',
      steps: [
        {
          label: 'Days 1–3, understand:',
          text: 'I interview your CEO and sales lead, and review your deck, past clients and lost deals.',
        },
        {
          label: 'Days 4–6, choose:',
          text: 'we pick your US target and shape the offer.',
        },
        {
          label: 'Days 7–9, write:',
          text: 'we write the pitch and outreach, and your team sends the first 10 messages.',
        },
        {
          label: 'Day 10, plan:',
          text: "I present the 90-day plan and we decide what's next.",
        },
      ],
      goodFit: 'you have revenue, a decision-maker can join, and the US is a priority in the next 6 to 12 months.',
      notFit: 'you need someone to find leads or close deals for you.',
      notIncluded:
        'lead generation, booked meetings or a promise of new clients. Your team does the selling. One round of revisions is included.',
      priceLine: 'Pilot price shared on your fit call.',
      buttonText: 'Book a fit call',
    },
    program: {
      eyebrow: 'Next step',
      title: 'US Market Readiness Program',
      line: 'Three live working sessions to take your leadership team from "we want US clients" to a launch plan.',
      sessions: [
        {
          title: 'Where You Win:',
          text: 'a capability map and a clear statement of why clients choose you',
        },
        {
          title: 'US Beachhead and Offer:',
          text: 'one US segment, one named offer and a pricing structure to test',
        },
        {
          title: 'AI Launch and 90-Day Plan:',
          text: 'which AI services to add, how to deliver them, and your first two sales channels',
        },
      ],
      bestFor: 'companies ready to involve the whole leadership team.',
      note: "this is readiness work. Lead generation isn't included.",
      priceLine: 'Priced by scope.',
      buttonText: 'Talk about the program',
    },
  },
  teams: {
    eyebrow: 'For teams',
    title: 'AI and Product Training',
    line: 'Help your people understand AI, think like product managers and build something real.',
    tracks: [
      {
        name: 'Enterprise AI:',
        text: 'AI from a product, program and architecture view. For people with IT experience.',
      },
      {
        name: 'AI Literacy and Build:',
        text: 'learn the basics live, then build a product in class.',
      },
    ],
    youLeaveWith: 'a shared way to judge AI ideas, and hands-on practice your team can use on its own work.',
    formatPrefix: 'live, for one company at a time.',
    priceLine: 'Priced by team size.',
    buttonText: 'Ask about team training',
  },
  founders: {
    sectionTitle: 'Test it before you spend on it',
    webinar: {
      eyebrow: 'Free webinar',
      title: 'Build Your First Real AI Application in One Weekend',
      line: 'See how an idea in your Notes app becomes a working prototype, without writing code.',
      price: 'Free',
      buttonText: 'Save my seat',
    },
    workshop: {
      eyebrow: 'Live workshop',
      title: 'Product and Idea Workshop',
      line: 'Put your idea through the questions a product manager would ask before anyone builds it.',
      deliverables: [
        'A clear problem and a specific buyer',
        "An Idea Autopsy: what's strong, what's risky and what to test first",
        'A simple plan to test it with real people',
      ],
      formatPrefix: 'live.',
      price: '$500',
      buttonText: 'Join the workshop',
    },
    cohort: {
      eyebrow: 'Small group',
      title: 'Build and Launch Cohort',
      line: 'A small group of founders who validate, build with AI and start selling together.',
      workOn:
        'choosing a buyer, building a prototype, setting an offer and price, and having real sales conversations.',
      status: 'Waitlist open. Dates and price come once the group is ready.',
      buttonText: 'Join the waitlist',
    },
  },
  about: {
    headline: "I've been on the inside.",
    paragraph1:
      "I've spent about 20 years in product at Disney, PwC and ADP, most recently as Lead Product Manager for AI enablement. I know how large US companies think about new products, and why good ideas stall inside them. Now I run Product Rise full-time and bring that view to smaller companies and founders.",
    paragraph2:
      "You work with me directly. I'll tell you what I'd do, and when I think you shouldn't spend the money yet.",
    signature: 'Priyanka, Founder, Product Rise by Priyanka',
  },
  questions: [
    {
      id: 'q-1',
      question: 'Will you find US customers for us?',
      answer:
        'No. I help you choose the right buyer, sharpen the offer and prepare the outreach. Your team runs the sales.',
    },
    {
      id: 'q-2',
      question: 'What does the fit call cost?',
      answer:
        "Nothing. It's 30 minutes. You tell me what's stuck, and I'll say whether I can help.",
    },
    {
      id: 'q-3',
      question: "We don't have revenue yet. Can we do the diagnostic?",
      answer: "It's probably too early. Start with the free webinar or the $500 workshop.",
    },
    {
      id: 'q-4',
      question: 'Do I need to code?',
      answer: 'No.',
    },
    {
      id: 'q-5',
      question: 'Do you work with companies in India?',
      answer: "Yes. I'm in the US Eastern time zone and work with clients in India and the US.",
    },
    {
      id: 'q-6',
      question: 'Can you keep working with us afterwards?',
      answer:
        "Sometimes. If there's a clear need after a project, we can talk about monthly advisory work.",
    },
  ],
  finalBanner: {
    headline: "Not sure where to start? Tell me what's stuck.",
    buttonText: 'Book a free fit call',
  },
};
