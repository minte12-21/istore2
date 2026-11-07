import './globals.css';
import Providers from '@/components/Providers';
import Loader from '@/components/Loader';

export const metadata = {
  title: 'I Store by Dev Equb – Suzuki Dzire Equb',
  description: 'Save together, drive together. Join the Suzuki Dzire Equb.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: '#f4f9f6',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Loader />
          {children}
        </Providers>
      </body>
    </html>
  );
}