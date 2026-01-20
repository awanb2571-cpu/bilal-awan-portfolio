
export type Language = 'en' | 'ur';

export interface Translation {
  hero: {
    headline: string;
    subheadline: string;
    primaryCTA: string;
    secondaryCTA: string;
    trust: string;
  };
  services: {
    title: string;
    items: ServiceItem[];
  };
  process: {
    title: string;
    steps: ProcessStep[];
  };
  pricing: {
    title: string;
    packages: PricingPackage[];
  };
  contact: {
    title: string;
    form: {
      name: string;
      company: string;
      email: string;
      message: string;
      submit: string;
    };
  };
}

export interface ServiceItem {
  title: string;
  description: string;
  deliverables: string[];
  timeline: string;
  price: string;
}

export interface ProcessStep {
  title: string;
  desc: string;
}

export interface PricingPackage {
  name: string;
  price: string;
  features: string[];
  timeline: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  clientType: string;
  challenge: string;
  solution: string;
  result: string;
  metrics: { label: string; value: string }[];
  image: string;
}
