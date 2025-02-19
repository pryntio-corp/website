import { type LucideIcon } from "lucide-react";

export interface INavigation {
  title: string;
  url: string;
  icon: LucideIcon;
  items?: Omit<INavigation[], 'items'| 'icon'>
}