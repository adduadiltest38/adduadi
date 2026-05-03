import './globals.css';

export const metadata = {
  title: 'Abdula Adil — Full Stack Developer & AI Engineer',
  description:
    'Full Stack Developer & AI Engineer building enterprise platforms end-to-end — React, React Native & Angular frontends, .NET backends, and AI features with Semantic Kernel, Ollama, and model fine-tuning.',
  keywords: [
    'Abdula Adil',
    'Full Stack Developer',
    'AI Engineer',
    'React Developer',
    'React Native',
    '.NET Developer',
    'Semantic Kernel',
    'Ollama',
    'Abu Dhabi',
    'UAE',
  ],
  authors: [{ name: 'Abdula Adil' }],
  creator: 'Abdula Adil',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Abdula Adil — Full Stack Developer & AI Engineer',
    description:
      'Building enterprise platforms end-to-end — React, .NET, Semantic Kernel, Ollama. Employee of the Month ×2 at Velosi Asset Integrity.',
    siteName: 'Abdula Adil Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abdula Adil — Full Stack Developer & AI Engineer',
    description:
      'Building enterprise platforms end-to-end — React, .NET, Semantic Kernel, Ollama.',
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

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Abdula Adil',
              jobTitle: 'Full Stack Developer',
              worksFor: {
                '@type': 'Organization',
                name: 'Velosi Asset Integrity',
              },
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Abu Dhabi',
                addressCountry: 'UAE',
              },
              knowsAbout: [
                'React',
                'React Native',
                'Angular',
                '.NET Web API',
                'Semantic Kernel',
                'Ollama',
                'AI Engineering',
                'Full Stack Development',
              ],
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
