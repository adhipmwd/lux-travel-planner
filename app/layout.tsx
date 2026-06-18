import './globals.css';
import { ReactNode } from 'react';
import { Provider } from '../store/useStore';
import { AnalyticsBanner } from '../components/AnalyticsBanner';

export const metadata = {
  title: 'Lux Travel Planner',
  description: 'Ultra-luxurious travel planner — demo'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-black text-white antialiased min-h-screen">
        <Provider>{children}</Provider>
        <AnalyticsBanner />
      </body>
    </html>
  );
}
