import { HelmetProvider, Helmet } from 'react-helmet-async';
import { shopInfo } from '../data/shopData';

export default function SEO() {
  const title = `${shopInfo.name} | Trusted Medical Store & Pharmacy`;
  const description = `${shopInfo.name} — Your trusted licensed medical store offering genuine medicines, doctor consultations, baby care, surgical supplies & more. Serving since 2009. Call ${shopInfo.phone}.`;
  const url = 'https://shankarmedical.in';
  const image = `${url}/og-image.jpg`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Pharmacy',
    name: shopInfo.name,
    description,
    url,
    telephone: shopInfo.phoneRaw,
    email: shopInfo.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: shopInfo.address,
      addressCountry: 'IN',
    },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '21:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday'], opens: '09:00', closes: '18:00' },
    ],
    priceRange: '₹',
    image,
    sameAs: [shopInfo.social.facebook, shopInfo.social.instagram],
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '500' },
  };

  return (
    <Helmet>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content="medical store, pharmacy, genuine medicines, doctor consultation, baby care, surgical supplies, Shankar Medical, healthcare" />
      <meta name="robots" content="index, follow" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:type" content="business.business" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={shopInfo.name} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>

      {/* Theme color */}
      <meta name="theme-color" content="#0077B6" />
    </Helmet>
  );
}
