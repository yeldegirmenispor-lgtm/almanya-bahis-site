import { Link } from 'react-router-dom';
import { authors } from '../data/platforms';

export default function AuthorBio({ authorId, date = 'Mart 2025' }) {
  const author = authors.find(a => a.id === authorId);
  if (!author) return null;

  return (
    <div className="glass rounded-2xl p-6 mb-8">
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-ab-green to-ab-accent flex items-center justify-center text-2xl font-bold text-white shrink-0">
          {author.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <Link to={`/yazar/${author.id}`} className="text-white font-bold text-lg hover:text-ab-accent transition-colors">
            {author.name}
          </Link>
          <p className="text-ab-accent text-sm">{author.title}</p>
          <p className="text-gray-400 text-sm mt-1">{author.bio}</p>
          <div className="flex flex-wrap gap-3 mt-2 text-xs text-gray-500">
            <span>🎓 {author.education}</span>
            {author.certifications.map(cert => (
              <span key={cert}>✅ {cert}</span>
            ))}
            <span>📅 Son güncelleme: {date}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
