import { Link } from 'react-router-dom';

export default function PlatformCard({ platform, rank }) {
  return (
    <div className="glass rounded-2xl p-6 hover:bg-white/[0.07] transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {rank && (
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-ab-gold to-ab-green flex items-center justify-center text-sm font-bold text-white">
              {rank}
            </span>
          )}
          <span className="text-3xl">{platform.logo}</span>
          <div>
            <h3 className="text-lg font-bold text-white group-hover:text-ab-accent transition-colors">{platform.name}</h3>
            <p className="text-xs text-gray-500">{platform.license}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-ab-gold">{platform.rating}</div>
          <div className="text-xs text-gray-500">/10</div>
        </div>
      </div>

      <p className="text-gray-400 text-sm mb-4">{platform.description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {platform.features.map(f => (
          <span key={f} className="px-2 py-1 rounded-md bg-ab-green/20 text-ab-accent text-xs">{f}</span>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3 text-center mb-4">
        <div className="glass rounded-lg p-2">
          <div className="text-xs text-gray-500">Bonus</div>
          <div className="text-sm font-bold text-white">{platform.bonus}</div>
        </div>
        <div className="glass rounded-lg p-2">
          <div className="text-xs text-gray-500">Min. Yatırım</div>
          <div className="text-sm font-bold text-white">{platform.minDeposit}</div>
        </div>
        <div className="glass rounded-lg p-2">
          <div className="text-xs text-gray-500">Çekim</div>
          <div className="text-sm font-bold text-white">{platform.withdrawal}</div>
        </div>
      </div>

      <div className="flex gap-2">
        <Link
          to={`/giris/${platform.slug}`}
          className="flex-1 text-center px-4 py-2.5 rounded-xl bg-gradient-to-r from-ab-green to-ab-accent text-white font-bold text-sm hover:scale-[1.02] transition-transform"
        >
          Siteye Git
        </Link>
        <Link
          to={`/inceleme/${platform.slug}`}
          className="px-4 py-2.5 rounded-xl border border-white/20 text-gray-300 font-medium text-sm hover:bg-white/5 transition-colors"
        >
          İncele
        </Link>
      </div>
    </div>
  );
}
