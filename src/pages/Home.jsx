import { Link } from 'react-router-dom';
import { Play, TrendingUp, Shield, Download, FileText, Users, Search, ChevronRight } from 'lucide-react';
import { genres, beats, producers, playlists } from '../data/beats';
import BeatCard from '../components/BeatCard';
import { useApp } from '../context/AppContext';

export default function Home() {
  const { playBeat } = useApp();
  const trending = beats.filter(b => b.trending).slice(0, 6);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <div className="hero-badge">🎵 O Marketplace de Beats #1 do Brasil</div>
          <h1 className="hero-title">
            O Marketplace<br />
            <span className="gradient-text">definitivo</span> para<br />
            seus beats
          </h1>
          <p className="hero-subtitle">
            Compras seguras · Contratos automáticos · Entrega imediata
          </p>
          <div className="hero-actions">
            <Link to="/feed" className="btn-primary btn-lg">
              <Search size={20} /> Explorar Beats
            </Link>
            <Link to="/register" className="btn-outline btn-lg">
              Começar a Vender
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat"><span className="stat-num">12k+</span><span>Beats</span></div>
            <div className="stat-divider" />
            <div className="stat"><span className="stat-num">3.4k</span><span>Produtores</span></div>
            <div className="stat-divider" />
            <div className="stat"><span className="stat-num">50k+</span><span>Artistas</span></div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-beats-preview">
            {beats.slice(0, 4).map((beat, i) => (
              <div key={beat.id} className="hero-mini-card" style={{ '--i': i }}>
                <img src={beat.cover} alt={beat.title} />
                <button className="hero-mini-play" onClick={() => playBeat(beat)}>
                  <Play size={16} fill="white" />
                </button>
                <div className="hero-mini-info">
                  <span>{beat.title}</span>
                  <span>{beat.producer}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Genres */}
      <section className="section">
        <div className="section-header">
          <h2>Explorar por Gênero</h2>
          <Link to="/feed" className="see-all">Ver todos <ChevronRight size={16} /></Link>
        </div>
        <div className="genres-grid">
          {genres.map(g => (
            <Link key={g.id} to={`/feed?genre=${g.id}`} className="genre-card">
              <img src={g.img} alt={g.name} />
              <div className="genre-overlay" style={{ '--color': g.color }} />
              <span className="genre-name">{g.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="section">
        <div className="section-header">
          <h2><TrendingUp size={22} className="inline-icon" /> Trending Agora</h2>
          <Link to="/feed?sort=trending" className="see-all">Ver todos <ChevronRight size={16} /></Link>
        </div>
        <div className="beats-grid">
          {trending.map(beat => (
            <BeatCard key={beat.id} beat={beat} />
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="section features-section">
        <h2 className="section-center-title">Por que escolher o BeatDrop?</h2>
        <div className="features-grid">
          {[
            { icon: <Shield size={32} />, title: 'Proteção Total', desc: 'Pagamentos 100% seguros com criptografia de ponta' },
            { icon: <Download size={32} />, title: 'Download Instantâneo', desc: 'Acesse seus beats em WAV/MP3 imediatamente após a compra' },
            { icon: <FileText size={32} />, title: 'Contratos Prontos', desc: 'Licenciamento automático gerado na hora da compra' },
            { icon: <Play size={32} />, title: 'Preview Gratuito', desc: 'Ouça qualquer beat antes de comprar, sem cadastro' },
            { icon: <Users size={32} />, title: 'Comunidade Ativa', desc: 'Conecte-se com milhares de produtores e artistas' },
            { icon: <Search size={32} />, title: 'Busca Inteligente', desc: 'Filtros por BPM, tom, gênero e muito mais' },
          ].map((f, i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Top Producers */}
      <section className="section">
        <div className="section-header">
          <h2>Top Produtores</h2>
          <Link to="/producers" className="see-all">Ver todos <ChevronRight size={16} /></Link>
        </div>
        <div className="producers-row">
          {producers.map(p => (
            <Link key={p.id} to={`/producer/${p.id}`} className="producer-card">
              <img src={p.avatar} alt={p.name} />
              <span className="producer-name">{p.name}</span>
              <span className="producer-beats">{p.beats} beats</span>
              <span className="producer-followers">{(p.followers / 1000).toFixed(1)}k seguidores</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Playlists */}
      <section className="section">
        <div className="section-header">
          <h2>Playlists em Destaque</h2>
          <Link to="/playlists" className="see-all">Ver todas <ChevronRight size={16} /></Link>
        </div>
        <div className="playlists-row">
          {playlists.map(pl => (
            <Link key={pl.id} to={`/playlist/${pl.id}`} className="playlist-card">
              <img src={pl.cover} alt={pl.title} />
              <div className="playlist-info">
                <span className="playlist-title">{pl.title}</span>
                <span className="playlist-count">{pl.beats} beats</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="section tech-section">
        <h2 className="section-center-title">Tecnologias Utilizadas</h2>
        <div className="tech-pills-row">
          {[
            { name: 'React', logo: '⚛️' },
            { name: 'Vite', logo: '⚡' },
            { name: 'React Router', logo: '🛣️' },
            { name: 'JavaScript', logo: '🟨' },
            { name: 'CSS3', logo: '🎨' },
            { name: 'Lucide React', logo: '🖊️' },
          ].map((tech) => (
            <div key={tech.name} className="tech-pill">
              <span>{tech.logo}</span>
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Pronto para vender seus beats?</h2>
          <p>Junte-se a mais de 3.400 produtores e comece a monetizar seu trabalho hoje.</p>
          <Link to="/register" className="btn-primary btn-lg">Criar Conta Grátis</Link>
        </div>
      </section>
    </div>
  );
}
