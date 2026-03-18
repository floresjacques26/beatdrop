import { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, X, Heart, ShoppingCart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { beats } from '../data/beats';

export default function AudioPlayer() {
  const { currentBeat, isPlaying, setIsPlaying, playBeat, addToCart, favorites, toggleFavorite } = useApp();
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(80);
  const [muted, setMuted] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            clearInterval(intervalRef.current);
            setIsPlaying(false);
            return 0;
          }
          return p + 0.5;
        });
      }, 150);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, currentBeat]);

  useEffect(() => {
    setProgress(0);
  }, [currentBeat]);

  if (!currentBeat) return null;

  const isFav = favorites.includes(currentBeat.id);
  const currentIndex = beats.findIndex(b => b.id === currentBeat.id);

  const skipPrev = () => {
    const idx = currentIndex > 0 ? currentIndex - 1 : beats.length - 1;
    playBeat(beats[idx]);
  };

  const skipNext = () => {
    const idx = currentIndex < beats.length - 1 ? currentIndex + 1 : 0;
    playBeat(beats[idx]);
  };

  const formatTime = (pct) => {
    const total = 180;
    const secs = Math.floor((pct / 100) * total);
    return `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
  };

  return (
    <div className="audio-player">
      <div className="player-beat-info">
        <img src={currentBeat.cover} alt={currentBeat.title} />
        <div>
          <span className="player-title">{currentBeat.title}</span>
          <span className="player-producer">{currentBeat.producer}</span>
        </div>
        <button className={`player-fav ${isFav ? 'active' : ''}`} onClick={() => toggleFavorite(currentBeat.id)}>
          <Heart size={16} fill={isFav ? '#ea05c8' : 'none'} />
        </button>
      </div>

      <div className="player-controls">
        <button className="player-btn" onClick={skipPrev}><SkipBack size={18} /></button>
        <button className="player-play" onClick={() => setIsPlaying(!isPlaying)}>
          {isPlaying ? <Pause size={22} fill="white" /> : <Play size={22} fill="white" />}
        </button>
        <button className="player-btn" onClick={skipNext}><SkipForward size={18} /></button>
        <div className="player-progress-wrap">
          <span className="player-time">{formatTime(progress)}</span>
          <div className="player-progress" onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setProgress(((e.clientX - rect.left) / rect.width) * 100);
          }}>
            <div className="player-progress-fill" style={{ width: `${progress}%` }} />
            <div className="player-progress-thumb" style={{ left: `${progress}%` }} />
          </div>
          <span className="player-time">3:00</span>
        </div>
      </div>

      <div className="player-right">
        <div className="player-volume">
          <button className="player-btn" onClick={() => setMuted(!muted)}>
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <input
            type="range" min="0" max="100" value={muted ? 0 : volume}
            onChange={e => { setVolume(+e.target.value); setMuted(false); }}
            className="volume-slider"
          />
        </div>
        <button className="btn-buy-player" onClick={() => addToCart(currentBeat, currentBeat.licenses[0])}>
          <ShoppingCart size={14} /> R$ {currentBeat.price.toFixed(2)}
        </button>
      </div>
    </div>
  );
}
