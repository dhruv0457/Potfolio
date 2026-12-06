import type { Metadata } from 'next';
import IsolatedStorePage from '@/components/IsolatedStorePage';

export const metadata: Metadata = {
  title: 'Client Builds & Services — Dhruv Gupta Portfolio',
  description:
    'Launch-ready starter kits, custom full-stack MVP builds, frontend revamps, and dedicated freelance engineering retainers by Dhruv Gupta.',
};

export default function GiftsStorePage() {
  return <IsolatedStorePage storeKey="gifts" />;
}
