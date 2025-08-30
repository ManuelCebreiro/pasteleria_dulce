import HomeContent from '@/components/organisms/HomeContent';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pastelería Dulce - Pastelería Artesanal | Los Mejores Pasteles y Postres',
  description: 'Descubre los pasteles más deliciosos en Pastelería Dulce. Repostería artesanal con ingredientes frescos, tartas personalizadas y postres únicos. ¡Endulza tus momentos especiales!',
  keywords: 'pastelería, pasteles, tartas, postres, repostería artesanal, dulces, cumpleaños, bodas, eventos',
  openGraph: {
    title: 'Pastelería Dulce - Pastelería Artesanal',
    description: 'Los pasteles más deliciosos hechos con amor y ingredientes frescos',
    type: 'website',
    locale: 'es_ES',
    siteName: 'Pastelería Dulce'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pastelería Dulce - Pastelería Artesanal',
    description: 'Los pasteles más deliciosos hechos con amor y ingredientes frescos'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function Home() {
  return <HomeContent />;
}
