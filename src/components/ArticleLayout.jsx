import { Link } from 'react-router-dom';
import SEOHead from './SEOHead';
import AuthorBio from './AuthorBio';

export default function ArticleLayout({ seo, authorId, date, children, relatedLinks = [], breadcrumb = [] }) {
  const faqSchema = seo.faqs ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: seo.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  } : null;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: seo.title,
    description: seo.description,
    dateModified: '2025-03-15',
    author: { '@type': 'Person', name: seo.authorName || 'Almanya Bahis Editör' },
  };

  const schemas = [articleSchema];
  if (faqSchema) schemas.push(faqSchema);

  return (
    <div className="pt-20 pb-16 px-4">
      <SEOHead
        title={seo.title}
        description={seo.description}
        path={seo.path}
        schema={schemas}
      />

      <div className="max-w-4xl mx-auto">
        {breadcrumb.length > 0 && (
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link to="/" className="hover:text-ab-accent">Ana Sayfa</Link>
            {breadcrumb.map((crumb, i) => (
              <span key={i} className="flex items-center gap-2">
                <span>/</span>
                {crumb.path ? (
                  <Link to={crumb.path} className="hover:text-ab-accent">{crumb.label}</Link>
                ) : (
                  <span className="text-gray-400">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <AuthorBio authorId={authorId} date={date} />

        <article className="prose prose-invert max-w-none">
          {children}
        </article>

        {relatedLinks.length > 0 && (
          <div className="mt-12 glass rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">🔗 İlgili İçerikler</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {relatedLinks.map((link, i) => (
                <Link
                  key={i}
                  to={link.path}
                  className="flex items-center gap-2 text-gray-300 hover:text-ab-accent transition-colors text-sm"
                >
                  <span>→</span> {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
