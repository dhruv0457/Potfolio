import type { Metadata } from 'next';
import ShopkeeperPortal from '@/components/ShopkeeperPortal';

export const metadata: Metadata = {
  title: 'Portfolio Admin Studio — Dhruv Gupta',
  description:
    'Private owner dashboard for Dhruv Gupta Portfolio: manage incoming client project briefs, showcase builds, testimonials, and live visual editing.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function ShopkeeperPage() {
  return <ShopkeeperPortal />;
}
