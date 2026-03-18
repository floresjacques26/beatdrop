import { Link } from 'react-router-dom';
import { playlists } from '../data/beats';
import { Music, Play } from 'lucide-react';

export default function Playlists() {
  return (
    <div className="playlists-page">
      <div className="page-header">
        <h1>Playlists</h1>
        <p>Coleções curadas pelos nossos editores</p>
      </div>
      <div className="playlists-grid-full">
        {playlists.map(pl => (
          <Link key={pl.id} to={`/playlist/${pl.id}`} className="playlist-full-card">
            <div className="playlist-full-cover">
              <img src={pl.cover} alt={pl.title} />
              <div className="playlist-play-overlay">
                <Play size={36} fill="white" />
              </div>
            </div>
            <div className="playlist-full-info">
              <h3>{pl.title}</h3>
              <span><Music size={14} /> {pl.beats} beats</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
