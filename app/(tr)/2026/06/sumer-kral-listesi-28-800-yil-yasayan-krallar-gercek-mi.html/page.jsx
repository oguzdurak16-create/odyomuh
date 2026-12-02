import ContentPage from '../../../[...slug]/page';
import { englishPathForCanonicalTurkishPath } from '../../../../../lib/content-collections';

const slug = [
  '2026',
  '06',
  'sumer-kral-listesi-28-800-yil-yasayan-krallar-gercek-mi.html',
];
const canonical = '/2026/06/sumer-kral-listesi-28-800-yil-yasayan-krallar-gercek-mi.html';
const englishPath = englishPathForCanonicalTurkishPath(canonical);
const title = 'Sümer Kral Listesi: Krallar Neden Binlerce Yıl Yaşıyor?';
const description = 'Sümer Kral Listesi neden 28.800 ve 36.000 yıllık hükümdarlıklar yazar? Tufan öncesi krallar, sayı sistemi ve tarihsel kanıtları kısa ve açık biçimde inceleyin.';

export const metadata = {
  title,
  description,
  keywords: [
    'Sümer Kral Listesi',
    'Sümer kralları',
    'tufan öncesi krallar',
    'Alulim',
    'Sümer sayı sistemi',
    '28800 yıl Sümer',
  ],
  alternates: {
    canonical,
    languages: { 'tr-TR': canonical, en: englishPath, 'x-default': englishPath },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'article',
    title,
    description,
    url: canonical,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export default function Page() {
  return ContentPage({ params: { slug } });
}
