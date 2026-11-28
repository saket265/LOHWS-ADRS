import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LOHWS | Light of Human Welfare Society, Jabalpur',
  description:
    'Light of Human Welfare Society (LOHWS) is a volunteer-run NGO in Jabalpur giving children free education, healthcare, and humanitarian aid since 2016.',
  keywords: ['NGO Jabalpur', 'LOHWS', 'Child education', 'Blanket distribution', 'Blood donation helpline'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Mukta:wght@400;600;700&family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased selection:bg-brand selection:text-white">
        {children}
      </body>
    </html>
  );
}
