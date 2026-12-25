import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GreenScape | Landscaping & Garden Services',
  description: 'Explore landscape design, garden maintenance and hardscaping ideas for a more useful, welcoming outdoor space.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}