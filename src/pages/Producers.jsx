import { Link } from 'react-router-dom';
import { producers, beats } from '../data/beats';
import { Music, Users } from 'lucide-react';

export default function Producers() {
  return (
    <div className="producers-page">
      <div className="page-header">
        <h1>Produtores</h1>
        <p>Descubra os melhores beatmakers do Brasil</p>
      </div>
      <div className="producers-grid-full">
        {producers.map(p => {
          const producerBeats = beats.filter(b => b.producerId === p.id);
          return (
            <Link key={p.id} to={`/producer/${p.id}`} className="producer-full-card">
              <div className="producer-cover">
                {producerBeats.slice(0, 3).map((b, i) => (
                  <img key={b.id} src={b.cover} alt="" style={{ '--i': i }} />
                ))}
              </div>
              <div className="producer-full-info">
                <img src={p.avatar} alt={p.name} className="producer-avatar" />
                <h3>{p.name}</h3>
                <div className="producer-full-stats">
                  <span><Music size={14} /> {p.beats} beats</span>
                  <span><Users size={14} /> {(p.followers / 1000).toFixed(1)}k</span>
                </div>
                <div className="producer-genres">
                  {producerBeats.map(b => b.genre).filter((g, i, a) => a.indexOf(g) === i).slice(0, 3).map(g => (
                    <span key={g} className="genre-pill-sm">{g}</span>
                  ))}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
