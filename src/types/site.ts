export type IconName =
  | 'Code2'
  | 'Database'
  | 'Cloud'
  | 'Layers'
  | 'Workflow'
  | 'Server'
  | 'Cpu'
  | 'Rocket'
  | 'ShieldCheck'
  | 'Sparkles'
  | 'Terminal'
  | 'GitBranch'
  | 'BarChart3'
  | 'Zap'
  | 'Users'
  | 'Award'
  | 'Compass'
  | 'MessageSquareCode'
  | 'Briefcase'
  | 'BookOpen';

export interface CourseHero {
  brandName: string;
  brandTagline: string;
  courseTitle: string;
  badgeText: string;
  headline: string;
  headlineHighlight: string;
  description: string;
  primaryCtaText: string;
  secondaryCtaText: string;
  duration: string;
  level: string;
  format: string;
  cohortStart: string;
  heroVideoUrl: string;
  heroVideoThumbnail: string;
  heroVideoDuration: string;
  heroVideoTitle: string;
  highlights: { label: string; value: string }[];
}

export interface InstructorProfile {
  fullName: string;
  designation: string;
  yearsExperience: string;
  portraitUrl: string;
  bio: string;
  extendedBio: string;
  currentCompany: string;
  previousCompanies: string[];
  expertise: string[];
  achievements: string[];
  linkedinUrl: string;
}

export interface LearningTopic {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  tag: string;
}

export interface CurriculumModule {
  id: string;
  moduleNumber: string;
  title: string;
  summary: string;
  duration: string;
  topics: string[];
  videoPreviewUrl?: string;
  videoPreviewTitle?: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  description: string;
  thumbnail: string;
  technologies: string[];
  skillsGained: string[];
  architectureHighlights?: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  previousRole?: string;
  company?: string;
  photo?: string;
  review: string;
  careerStory?: string;
  rating: number;
  videoUrl?: string;
  cohort?: string;
}

export interface CareerPathItem {
  id: string;
  role: string;
  description: string;
  skillsRequired: string[];
  industries: string[];
  growthPath: string;
}

export interface ProgramTier {
  id: string;
  name: string;
  descriptor: string;
  priceLabel: string;
  priceNote: string;
  summary: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
}

export interface PricingConfig {
  planName: string;
  subtitle: string;
  currency: 'INR' | 'USD';
  originalPrice: number;
  currentPrice: number;
  limitedOfferEnabled: boolean;
  limitedOfferLabel: string;
  limitedOfferEndsAt: string;
  inclusions: string[];
  paymentProvider: 'none' | 'razorpay' | 'stripe';
  paymentNote: string;
  ctaText: string;
  seatsNote: string;
  programs?: ProgramTier[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface FinalCtaConfig {
  headline: string;
  description: string;
  buttonText: string;
  secondaryNote: string;
}

export interface FooterConfig {
  email: string;
  phone: string;
  whatsappNumber?: string;
  location: string;
  linkedinUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  instructorBlurb: string;
  copyrightName: string;
}

export interface MediaAsset {
  id: string;
  label: string;
  url: string;
  type: 'image' | 'video';
  usage: string;
}

import { OfferPlaceholders } from '../data/offerContent';

export interface SiteSettings {
  hero: CourseHero;
  instructor: InstructorProfile;
  whyChoose: WhyChooseItem[];
  careerPaths: CareerPathItem[];
  pricing: PricingConfig;
  finalCta: FinalCtaConfig;
  footer: FooterConfig;
  mediaLibrary: MediaAsset[];
  placeholders?: OfferPlaceholders;
}

export interface EnrollmentRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  programTier?: string;
  currentRole: string;
  experienceLevel: string;
  goals: string;
  notes?: string;
  status: 'pending' | 'contacted' | 'enrolled' | 'cancelled';
  paymentStatus: 'awaiting_gateway' | 'pending' | 'paid' | 'refunded';
  amountQuoted: number;
  currency: string;
  createdAt: string;
  updatedAt?: string;
}

export interface SiteData {
  settings: SiteSettings;
  learningTopics: LearningTopic[];
  curriculum: CurriculumModule[];
  projects: ProjectItem[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  enrollments: EnrollmentRecord[];
}
