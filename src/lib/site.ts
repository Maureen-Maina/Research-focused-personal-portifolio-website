import paperAsset from "@/assets/research-paper.pdf.asset.json";
import cvAsset from "@/assets/cv.pdf.asset.json";
import resumeAsset from "@/assets/resume.pdf.asset.json";

export const author = {
  name: "Wandia Eric Muriithi",
  shortName: "Eric Wandia",
  title: "Researcher in Penology, Corrections & International Relations",
  email: "wandiaeric@gmail.com",
  linkedin: "https://www.linkedin.com/in/eric-wandia-34564b236",
};

export const paper = {
  title: "The Influence of Socioeconomic Factors on Criminal Behavior in Kenya",
  author: "Wandia Eric Muriithi",
  institution: "Moi University, Bomet University College",
  degree: "Bachelor of Arts in Penology, Correction and Administration",
  supervisor: "Dr. Elijah O. S. Odhiambo, PhD",
  date: "April 2025",
  year: "2025",
  pages: 75,
  pdfUrl: paperAsset.url,
  fileName: "Wandia_Eric_Socioeconomic_Factors_Crime_Kenya.pdf",
};

export type SiteDocument = {
  id: "paper" | "cv" | "resume";
  label: string;
  title: string;
  description: string;
  pages: number;
  url: string;
  fileName: string;
};

export const documents: SiteDocument[] = [
  {
    id: "paper",
    label: "Research Paper",
    title: paper.title,
    description: "Undergraduate research project, Moi University, April 2025.",
    pages: paper.pages,
    url: paper.pdfUrl,
    fileName: paper.fileName,
  },
  {
    id: "cv",
    label: "Curriculum Vitae",
    title: "Full Academic CV",
    description: "Academic profile, education, field experience, competencies and referees.",
    pages: 7,
    url: cvAsset.url,
    fileName: "Wandia_Eric_CV.pdf",
  },
  {
    id: "resume",
    label: "Résumé",
    title: "Two-Page Résumé",
    description: "A concise summary of education, experience and core skills.",
    pages: 2,
    url: resumeAsset.url,
    fileName: "Wandia_Eric_Resume.pdf",
  },
];
