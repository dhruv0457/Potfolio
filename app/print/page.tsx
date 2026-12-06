import type { Metadata } from 'next';
import IsolatedStorePage from '@/components/IsolatedStorePage';

export const metadata: Metadata = {
  title: 'UI/UX & Interactive Studios — Dhruv Gupta Portfolio',
  description:
    'Explore design systems, interactive live preview studios, visual page builders, and high-craft frontend engineering by Dhruv Gupta.',
};

export default function PrintStudioPage() {
  return <IsolatedStorePage storeKey="printing" />;
}
