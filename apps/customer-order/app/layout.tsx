import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Order with Restova',
  description: 'A fast and simple restaurant ordering experience.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}