import { features } from '../config/features';
export interface Article {
  section: 'areas' | 'services' | 'blog';
  slug: string;
  title: string;
  description: string;
  paragraphs: string[];
}
// Add only original, reviewed material. No generated location lists.
export const articles: Article[] = [];
export const published = articles.filter((a) => a.section !== 'blog' || features.blog);
