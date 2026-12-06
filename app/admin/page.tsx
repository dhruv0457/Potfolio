import type { Metadata } from 'next';
import ShopkeeperPortal from '@/components/ShopkeeperPortal';

export const metadata: Metadata = {
  title: 'Admin Studio — Dhruv Gupta Portfolio',
  description:
    'Private admin dashboard for Dhruv Gupta Portfolio: manage incoming client project briefs, showcase builds, testimonials, and live visual editing.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <ShopkeeperPortal />;
}
