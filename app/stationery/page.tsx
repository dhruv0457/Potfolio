import type { Metadata } from 'next';
import IsolatedStorePage from '@/components/IsolatedStorePage';

export const metadata: Metadata = {
  title: 'Web Apps & SaaS Projects — Dhruv Gupta Portfolio',
  description:
    'Full-stack Next.js, TypeScript, real-time cloud dashboards, commerce engines, and backend systems engineered by Dhruv Gupta.',
};

export default function StationeryStorePage() {
  return <IsolatedStorePage storeKey="stationery" />;
}
