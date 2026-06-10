export interface Specialist {
  id: string;
  name: string;
  nameEn: string;
  specialty: string;
  specialtyEn: string;
  experience: number;
  degree: string;
  degreeEn: string;
  publications: number;
  currentTrialsCount: number;
  imageUrl: string;
  bio: string;
  bioEn: string;
}

export interface ClinicalTrial {
  id: string;
  title: string;
  titleEn: string;
  area: string;
  areaEn: string;
  phase: string;
  description: string;
  descriptionEn: string;
  eligibility: string;
  eligibilityEn: string;
  status: "Active" | "Recruiting" | "Completed";
  statusEn: "Active" | "Recruiting" | "Completed";
  duration: string;
  sponsor: string;
}

export interface Course {
  id: string;
  title: string;
  titleEn: string;
  audience: "residents" | "doctors" | "researchers";
  duration: string;
  price: string;
  priceUSD: string;
  features: string[];
  featuresEn: string[];
}

export interface ScienceProject {
  id: string;
  title: string;
  titleEn: string;
  lead: string;
  budget: string;
  grantor: string;
  status: string;
  publications: string[];
}

export type Language = "ru" | "en" | "uz" | "tr" | "ar";
