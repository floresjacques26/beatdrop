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
        <div className="tech-grid">
          {[
            {
              name: 'React',
              year: '2013',
              logo: '⚛️',
              color: '#61dafb',
              desc: 'Criada pelo Facebook em 2013, React revolucionou o desenvolvimento frontend com seu modelo de componentes e Virtual DOM. Hoje é a biblioteca JavaScript mais popular do mundo, usada por Netflix, Instagram e Airbnb.',
            },
            {
              name: 'Vite',
              year: '2020',
              logo: '⚡',
              color: '#f0a500',
              desc: 'Lançado por Evan You (criador do Vue.js) em 2020, Vite trouxe uma nova era no build de frontends. Usando ES Modules nativos, oferece hot reload instantâneo e builds até 100x mais rápidas que o Webpack.',
            },
            {
              name: 'React Router',
              year: '2014',
              logo: '🛣️',
              color: '#ca8a04',
              desc: 'Desde 2014 é o padrão de navegação para apps React. Permite criar SPAs (Single Page Applications) com rotas declarativas, navegação dinâmica e histórico de browser — sem recarregar a página.',
            },
            {
              name: 'JavaScript ES2024',
              year: '1995',
              logo: '🟨',
              color: '#f7df1e',
              desc: 'A linguagem da web desde 1995, criada por Brendan Eich em apenas 10 dias na Netscape. Hoje, com ES2024, conta com Promises, async/await, módulos e muito mais — rodando em bilhões de dispositivos.',
            },
            {
              name: 'CSS3 / Glassmorphism',
              year: '2011',
              logo: '🎨',
              color: '#e879f9',
              desc: 'CSS3 trouxe animações, gradientes e flexbox/grid em 2011. O estilo Glassmorphism — popularizado em 2020 pelo macOS Big Sur — usa backdrop-filter e transparências para criar interfaces com efeito de vidro fosco.',
            },
            {
              name: 'Lucide React',
              year: '2021',
              logo: '🖊️',
              color: '#f0a500',
              desc: 'Fork do Feather Icons criado em 2021, Lucide oferece mais de 1.000 ícones SVG consistentes e acessíveis. Cada ícone é um componente React otimizado, com suporte a tamanho, cor e stroke customizáveis.',
            },
          ].map((tech) => (
            <div key={tech.name} className="tech-card">
              <div className="tech-header">
                <span className="tech-logo">{tech.logo}</span>
                <div>
                  <h3 className="tech-name">{tech.name}</h3>
                  <span className="tech-year">desde {tech.year}</span>
                </div>
              </div>
              <p className="tech-desc">{tech.desc}</p>
              <div className="tech-bar">
                <div className="tech-bar-fill" style={{ background: tech.color }} />
              </div>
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
