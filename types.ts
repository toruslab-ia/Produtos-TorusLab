import { LucideIcon } from 'lucide-react';

export interface ProductData {
  id: string;
  title: string;
  description: string;
  differential: string;
  icon: LucideIcon;
}

export interface SectionContent {
  title: string;
  subtitle: string;
}
