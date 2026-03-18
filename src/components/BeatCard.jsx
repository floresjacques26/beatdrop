import { Play, Pause, Heart, ShoppingCart, Music } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Link } from 'react-router-dom';

export default function BeatCard({ beat, compact = false }) {
  const { currentBeat, isPlaying, playBeat, addToCart, favorites, toggleFavorite } = useApp();
  const isActive = currentBeat?.id === beat.id;
  const isFav = favorites.includes(beat.id);

  const formatNumber = (n) => {
    if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
    return n;
  };

  return (
    <div className={`beat-card ${isActive ? 'active' : ''} ${compact ? 'compact' : ''}`}>
      <div className="beat-cover" onClick={() => playBeat(beat)}>
        <img src={beat.cover} alt={beat.title} loading="lazy" />
        <div className="beat-overlay">
          <button className="play-btn">
            {isActive && isPlaying ? <Pause size={28} fill="white" /> : <Play size={28} fill="white" />}
          </button>
        </div>
        <span className="beat-genre-badge">{beat.genre}</span>
        {beat.trending && <span className="trending-badge">🔥 Hot</span>}
      </div>
      <div className="beat-info">
        <div className="beat-title-row">
          <div>
            <Link to={`/beat/${beat.id}`} className="beat-title">{beat.title}</Link>
            <Link to={`/producer/${beat.producerId}`} className="beat-producer">{beat.producer}</Link>
          </div>
          <button
            className={`fav-btn ${isFav ? 'active' : ''}`}
            onClick={() => toggleFavorite(beat.id)}
          >
            <Heart size={16} fill={isFav ? '#ea05c8' : 'none'} />
          </button>
        </div>
        {!compact && (
          <div className="beat-meta">
            <span><Music size={12} /> {beat.bpm} BPM</span>
            <span>{beat.key}</span>
            <span>▶ {formatNumber(beat.plays)}</span>
          </div>
        )}
        <div className="beat-footer">
          <span className="beat-price">R$ {beat.price.toFixed(2)}</span>
          <button
            className="btn-buy"
            onClick={() => addToCart(beat, beat.licenses[0])}
          >
            <ShoppingCart size={14} />
            {!compact && 'Comprar'}
          </button>
        </div>
      </div>
    </div>
  );
}
