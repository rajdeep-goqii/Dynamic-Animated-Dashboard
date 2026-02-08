'use client';

import { PageTransition } from '../src/components/animations';
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <PageTransition
          duration={0.6}
          stiffness={100}
          damping={20}
          mass={1}
          initialY={20}
          exitY={-20}
        >
          {children}
        </PageTransition>
      </body>
    </html>
  );
}
