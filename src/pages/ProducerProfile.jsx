import { useParams, Link } from 'react-router-dom';
import { producers, beats } from '../data/beats';
import BeatCard from '../components/BeatCard';
import { Music, Users, TrendingUp } from 'lucide-react';

export default function ProducerProfile() {
  const { id } = useParams();
  const producer = producers.find(p => p.id === +id);
  const producerBeats = beats.filter(b => b.producerId === +id);

  if (!producer) return <div className="not-found">Produtor não encontrado</div>;

  const totalPlays = producerBeats.reduce((s, b) => s + b.plays, 0);

  return (
    <div className="producer-profile-page">
      <div className="producer-profile-header">
        <div className="producer-profile-bg">
          {producerBeats.slice(0, 5).map(b => (
            <img key={b.id} src={b.cover} alt="" />
          ))}
        </div>
        <div className="producer-profile-info">
          <img src={producer.avatar} alt={producer.name} className="producer-profile-avatar" />
          <div>
            <h1>{producer.name}</h1>
            <div className="producer-profile-stats">
              <div><Music size={16} /><span>{producer.beats} beats</span></div>
              <div><Users size={16} /><span>{(producer.followers / 1000).toFixed(1)}k seguidores</span></div>
              <div><TrendingUp size={16} /><span>{(totalPlays / 1000).toFixed(1)}k plays</span></div>
            </div>
          </div>
          <button className="btn-primary">Seguir</button>
        </div>
      </div>

      <div className="section" style={{ padding: '2rem' }}>
        <h2>Beats de {producer.name}</h2>
        <div className="beats-grid">
          {producerBeats.map(beat => <BeatCard key={beat.id} beat={beat} />)}
        </div>
        {producerBeats.length === 0 && <p>Nenhum beat disponível</p>}
      </div>
    </div>
  );
}
