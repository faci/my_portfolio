import { LucideProps } from "lucide-react";
import { ForwardRefExoticComponent, RefAttributes } from "react";

export interface Experience {
  id: number;
  challenge: string,
  approach: string[],
  engineeringDecisions: string[],
  keyLearnings: string[],
}

export interface MainExperience {
  id: number;
  cover: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
  title: string;
  subtitle: string;
  skills: string[];
  challenge: string;
  role: string;
  roles: string[];
  impacts: {value: string, label: string}[];
}
