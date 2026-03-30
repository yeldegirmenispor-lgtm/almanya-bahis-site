import { Helmet } from 'react-helmet-async';

export default function SEOHead({ title, description, path = '/', schema, noIndex = false }) {
  const baseUrl = 'https://berlinkaplani.com';
  const fullUrl = `${baseUrl}${path}`;

  return (
    <Helmet>
      <html lang="tr" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noIndex ? 'noindex,nofollow' : 'index,follow'} />
      <link rel="canonical" href={fullUrl} />
      <link rel="alternate" hrefLang="tr" href={fullUrl} />
      <link rel="alternate" hrefLang="tr-TR" href={fullUrl} />
      <link rel="alternate" hrefLang="x-default" href={fullUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="tr_TR" />
      <meta property="og:site_name" content="Almanya Bahis Siteleri" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {schema && (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      )}
    </Helmet>
  );
}
