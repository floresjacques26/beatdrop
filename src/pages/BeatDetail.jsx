import { useParams, Link } from 'react-router-dom';
import { Play, Pause, Heart, ShoppingCart, Music, Share2, Download, Tag } from 'lucide-react';
import { beats } from '../data/beats';
import { useApp } from '../context/AppContext';
import BeatCard from '../components/BeatCard';

export default function BeatDetail() {
  const { id } = useParams();
  const beat = beats.find(b => b.id === +id);
  const { currentBeat, isPlaying, playBeat, addToCart, favorites, toggleFavorite } = useApp();

  if (!beat) return <div className="not-found">Beat não encontrado</div>;

  const isActive = currentBeat?.id === beat.id;
  const isFav = favorites.includes(beat.id);
  const related = beats.filter(b => b.genre === beat.genre && b.id !== beat.id).slice(0, 4);

  const formatNum = n => n >= 1000 ? (n / 1000).toFixed(1) + 'k' : n;

  return (
    <div className="beat-detail-page">
      <div className="beat-detail-hero">
        <div className="beat-detail-cover">
          <img src={beat.cover} alt={beat.title} />
          <button className="beat-detail-play" onClick={() => playBeat(beat)}>
            {isActive && isPlaying ? <Pause size={40} fill="white" /> : <Play size={40} fill="white" />}
          </button>
        </div>

        <div className="beat-detail-info">
          <div className="beat-detail-genre">{beat.genre}</div>
          <h1 className="beat-detail-title">{beat.title}</h1>
          <Link to={`/producer/${beat.producerId}`} className="beat-detail-producer">
            by {beat.producer}
          </Link>

          <div className="beat-detail-stats">
            <div className="stat-item"><Music size={16} /><span>{beat.bpm} BPM</span></div>
            <div className="stat-item"><span>🎵</span><span>Tom: {beat.key}</span></div>
            <div className="stat-item"><span>▶</span><span>{formatNum(beat.plays)} plays</span></div>
            <div className="stat-item"><Heart size={16} /><span>{formatNum(beat.likes)}</span></div>
          </div>

          <div className="beat-detail-tags">
            {beat.tags.map(t => (
              <span key={t} className="tag"><Tag size={12} />{t}</span>
            ))}
          </div>

          <div className="beat-detail-actions">
            <button className={`btn-fav-large ${isFav ? 'active' : ''}`} onClick={() => toggleFavorite(beat.id)}>
              <Heart size={18} fill={isFav ? '#ea05c8' : 'none'} />
              {isFav ? 'Favoritado' : 'Favoritar'}
            </button>
            <button className="btn-share">
              <Share2 size={18} /> Compartilhar
            </button>
          </div>

          {/* Licenses */}
          <div className="licenses">
            <h3>Escolha sua Licença</h3>
            <div className="licenses-grid">
              {beat.licenses.map((lic, i) => (
                <div key={lic.name} className={`license-card ${i === 1 ? 'featured' : ''}`}>
                  {i === 1 && <span className="license-badge">Mais Popular</span>}
                  <h4>{lic.name}</h4>
                  <p className="license-desc">{lic.desc}</p>
                  <div className="license-price">R$ {lic.price.toFixed(2)}</div>
                  <button className="btn-license" onClick={() => addToCart(beat, lic)}>
                    <ShoppingCart size={16} /> Comprar
                  </button>
                  {lic.name !== 'Exclusivo' && (
                    <button className="btn-preview-dl">
                      <Download size={14} /> Preview
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="related-section">
          <h2>Beats Relacionados ({beat.genre})</h2>
          <div className="beats-grid">
            {related.map(b => <BeatCard key={b.id} beat={b} />)}
          </div>
        </div>
      )}
    </div>
  );
}
