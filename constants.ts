
import { Translation, CaseStudy } from './types';

export const TRANSLATIONS: Record<'en' | 'ur', Translation> = {
  en: {
    hero: {
      headline: "I design websites, AI chatbots & video experiences for global clients",
      subheadline: "Certified at SMIT & NAVTTC — Website & AI Chatbot Designer, Graphic Designer, Video Editor",
      primaryCTA: "Contact Me Now",
      secondaryCTA: "View Case Studies",
      trust: "Based in Quetta, Pakistan • English fluent • SMIT • NAVTTC",
    },
    services: {
      title: "Premium Creative Services",
      items: [
        {
          title: "Website & AI Chatbot Design",
          description: "Smart, conversational interfaces and high-performance websites integrated with modern LLMs.",
          deliverables: ["OpenAI Integration", "Conversation Design", "React/Next.js Dev"],
          timeline: "2-4 Weeks",
          price: "Starts at $800"
        },
        {
          title: "Video Editing & Motion",
          description: "Viral short-form content and cinematic long-form stories for YouTube and Instagram.",
          deliverables: ["Shorts/Reels", "YouTube Growth", "Dynamic Subtitles"],
          timeline: "3-5 Days",
          price: "Starts at $200"
        },
        {
          title: "Brand & Graphic Design",
          description: "Strategic visual identities that build trust and drive global conversions.",
          deliverables: ["Logo Systems", "Click-worthy Thumbnails", "Ad Creatives"],
          timeline: "1-2 Weeks",
          price: "Starts at $400"
        }
      ]
    },
    process: {
      title: "My Strategic Process",
      steps: [
        { title: "Discover", desc: "Deep dive into your brand goals and audience." },
        { title: "Prototype", desc: "Interactive wireframes and style scapes." },
        { title: "Build", desc: "Development with a focus on speed and SEO." },
        { title: "Deliver", desc: "Final testing, deployment, and documentation." }
      ]
    },
    pricing: {
      title: "Pricing & Packages",
      packages: [
        {
          name: "Starter",
          price: "$500+",
          features: ["Landing Page", "Basic Video Edit", "Asset Pack"],
          timeline: "7 Days"
        },
        {
          name: "Professional",
          price: "$1500+",
          features: ["Full Website", "AI Chatbot", "Monthly Content"],
          timeline: "21 Days"
        },
        {
          name: "Enterprise",
          price: "Custom",
          features: ["Complex Web Apps", "Custom AI Models", "Full Brand Suite"],
          timeline: "Custom"
        }
      ]
    },
    contact: {
      title: "Let's Scale Your Brand",
      form: {
        name: "Full Name",
        company: "Company",
        email: "Work Email",
        message: "Project Brief",
        submit: "Send Message"
      }
    }
  },
  ur: {
    hero: {
      headline: "میں عالمی کلائنٹس کے لیے ویب سائٹس، اے آئی چیٹ بوٹس اور ویڈیو تجربات ڈیزائن کرتا ہوں",
      subheadline: "SMIT اور NAVTTC سے سند یافتہ — ویب سائٹ اور اے آئی چیٹ بوٹ ڈیزائنر، گرافک ڈیزائنر، ویڈیو ایڈیٹر",
      primaryCTA: "مجھ سے رابطہ کریں",
      secondaryCTA: "کیس اسٹڈیز دیکھیں",
      trust: "کوئٹہ، پاکستان میں مقیم • انگلش روانی • SMIT • NAVTTC",
    },
    services: {
      title: "پریمیم تخلیقی خدمات",
      items: [
        {
          title: "ویب سائٹ اور اے آئی چیٹ بوٹ ڈیزائن",
          description: "جدید LLMs کے ساتھ مربوط سمارٹ چیٹ انٹرفیس اور ہائی پرفارمنس ویب سائٹس۔",
          deliverables: ["اوپن اے آئی انٹیگریشن", "کنورسیشن ڈیزائن", "ری ایکٹ ڈویلپمنٹ"],
          timeline: "2-4 ہفتے",
          price: "$800 سے شروع"
        },
        {
          title: "ویڈیو ایڈیٹنگ اور موشن",
          description: "یوٹیوب اور انسٹاگرام کے لیے وائرل شارٹ فارم اور سنیماٹک لانگ فارم کہانیاں۔",
          deliverables: ["شارٹس/ریلز", "یوٹیوب گروتھ", "ڈائنامک سب ٹائٹلز"],
          timeline: "3-5 دن",
          price: "$200 سے شروع"
        },
        {
          title: "برانڈ اور گرافک ڈیزائن",
          description: "اسٹریٹجک بصری شناختیں جو اعتماد پیدا کرتی ہیں اور عالمی تبادلوں کو چلاتی ہیں۔",
          deliverables: ["لوگو سسٹم", "تھمب نیلز", "اشتہاری تخلیقات"],
          timeline: "1-2 ہفتے",
          price: "$400 سے شروع"
        }
      ]
    },
    process: {
      title: "میرا اسٹریٹجک عمل",
      steps: [
        { title: "دریافت", desc: "آپ کے برانڈ کے اہداف اور سامعین کا گہرا مطالعہ۔" },
        { title: "پروٹو ٹائپ", desc: "انٹرایکٹو وائر فریمز اور اسٹائل اسکیپس۔" },
        { title: "تعمیر", desc: "رفتار اور SEO پر توجہ کے ساتھ ڈویلپمنٹ۔" },
        { title: "ترسیل", desc: "حتمی ٹیسٹنگ، تعیناتی اور دستاویزات۔" }
      ]
    },
    pricing: {
      title: "قیمتیں اور پیکیجز",
      packages: [
        {
          name: "سٹارٹر",
          price: "$500+",
          features: ["لینڈنگ پیج", "بنیادی ویڈیو ایڈیٹنگ", "اثاثہ پیک"],
          timeline: "7 دن"
        },
        {
          name: "پروفیشنل",
          price: "$1500+",
          features: ["مکمل ویب سائٹ", "اے آئی چیٹ بوٹ", "ماہانہ مواد"],
          timeline: "21 دن"
        },
        {
          name: "انٹرپرائز",
          price: "حسب ضرورت",
          features: ["پیچیدہ ویب ایپس", "حسب ضرورت اے آئی ماڈلز", "مکمل برانڈ سویٹ"],
          timeline: "حسب ضرورت"
        }
      ]
    },
    contact: {
      title: "آئیے آپ کے برانڈ کو وسعت دیں",
      form: {
        name: "پورا نام",
        company: "کمپنی",
        email: "ای میل",
        message: "پروجیکٹ کی تفصیل",
        submit: "پیغام بھیجیں"
      }
    }
  }
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "1",
    title: "AI Customer Support Automation",
    clientType: "International (USA)",
    challenge: "Scaling customer support without increasing headcount for a SaaS startup.",
    solution: "Custom-built Gemini-powered chatbot integrated with Zendesk and React frontend.",
    result: "Automated 65% of repetitive queries within 2 months.",
    metrics: [
      { label: "Reduction in Support Time", value: "40%" },
      { label: "Lead Conversion", value: "+18%" }
    ],
    image: "" // Image removed as per user request
  },
  {
    id: "2",
    title: "YouTube Personal Brand Growth",
    clientType: "International (UK)",
    challenge: "Low retention on 15-minute educational videos.",
    solution: "Fast-paced storytelling edit with motion graphics and strategic retention hooks.",
    result: "Average view duration increased from 3:00 to 7:45.",
    metrics: [
      { label: "Channel Subscribers", value: "+50k" },
      { label: "Ad Revenue Growth", value: "3x" }
    ],
    image: "" // Image removed as per user request
  },
  {
    id: "3",
    title: "Eco-Tech E-commerce Platform",
    clientType: "Local (Pakistan)",
    challenge: "Cluttered UI leading to high cart abandonment rates.",
    solution: "Clean, minimalist redesign using Next.js with focus on mobile responsiveness.",
    result: "Seamless checkout experience and increased local trust.",
    metrics: [
      { label: "Sales Increase", value: "+45%" },
      { label: "Load Speed", value: "<1.2s" }
    ],
    image: "" // Image removed as per user request
  }
];
