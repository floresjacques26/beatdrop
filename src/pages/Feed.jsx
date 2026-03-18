import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Grid3x3, List, X, TrendingUp, Clock, DollarSign } from 'lucide-react';
import { beats, genres } from '../data/beats';
import BeatCard from '../components/BeatCard';

export default function Feed() {
  const [search, setSearch] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [sortBy, setSortBy] = useState('trending');
  const [bpmMin, setBpmMin] = useState('');
  const [bpmMax, setBpmMax] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [view, setView] = useState('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...beats];

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(b =>
        b.title.toLowerCase().includes(q) ||
        b.producer.toLowerCase().includes(q) ||
        b.genre.toLowerCase().includes(q) ||
        b.tags.some(t => t.includes(q))
      );
    }
    if (selectedGenre) {
      list = list.filter(b => b.genre.toLowerCase() === selectedGenre.toLowerCase());
    }
    if (bpmMin) list = list.filter(b => b.bpm >= +bpmMin);
    if (bpmMax) list = list.filter(b => b.bpm <= +bpmMax);
    if (maxPrice) list = list.filter(b => b.price <= +maxPrice);

    if (sortBy === 'trending') list.sort((a, b) => (b.trending ? 1 : 0) - (a.trending ? 1 : 0));
    else if (sortBy === 'plays') list.sort((a, b) => b.plays - a.plays);
    else if (sortBy === 'price_asc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price_desc') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'new') list.sort((a, b) => b.id - a.id);

    return list;
  }, [search, selectedGenre, sortBy, bpmMin, bpmMax, maxPrice]);

  const clearFilters = () => {
    setSearch('');
    setSelectedGenre('');
    setBpmMin('');
    setBpmMax('');
    setMaxPrice('');
    setSortBy('trending');
  };

  const hasFilters = search || selectedGenre || bpmMin || bpmMax || maxPrice;

  return (
    <div className="feed-page">
      <div className="feed-header">
        <h1>Explorar Beats</h1>
        <p>{filtered.length} beats encontrados</p>
      </div>

      <div className="feed-toolbar">
        <div className="search-bar">
          <Search size={18} />
          <input
            type="text"
            placeholder="Buscar beats, produtores, gêneros..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && <button className="clear-search" onClick={() => setSearch('')}><X size={16} /></button>}
        </div>

        <div className="toolbar-right">
          <button className={`filter-btn ${filtersOpen ? 'active' : ''}`} onClick={() => setFiltersOpen(!filtersOpen)}>
            <SlidersHorizontal size={18} />
            Filtros
            {hasFilters && <span className="filter-dot" />}
          </button>

          <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="trending"><TrendingUp size={14} /> Trending</option>
            <option value="plays">Mais Tocados</option>
            <option value="new">Mais Novos</option>
            <option value="price_asc">Menor Preço</option>
            <option value="price_desc">Maior Preço</option>
          </select>

          <div className="view-toggle">
            <button className={view === 'grid' ? 'active' : ''} onClick={() => setView('grid')}>
              <Grid3x3 size={18} />
            </button>
            <button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')}>
              <List size={18} />
            </button>
          </div>
        </div>
      </div>

      {filtersOpen && (
        <div className="filters-panel">
          <div className="filter-group">
            <label>Gênero</label>
            <div className="genre-pills">
              <button
                className={`genre-pill ${!selectedGenre ? 'active' : ''}`}
                onClick={() => setSelectedGenre('')}
              >Todos</button>
              {genres.map(g => (
                <button
                  key={g.id}
                  className={`genre-pill ${selectedGenre === g.name ? 'active' : ''}`}
                  onClick={() => setSelectedGenre(selectedGenre === g.name ? '' : g.name)}
                >{g.name}</button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <label>BPM</label>
            <div className="range-inputs">
              <input type="number" placeholder="Min" value={bpmMin} onChange={e => setBpmMin(e.target.value)} />
              <span>—</span>
              <input type="number" placeholder="Max" value={bpmMax} onChange={e => setBpmMax(e.target.value)} />
            </div>
          </div>
          <div className="filter-group">
            <label>Preço máximo (R$)</label>
            <input type="number" placeholder="Ex: 50" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} className="price-input" />
          </div>
          {hasFilters && (
            <button className="clear-filters-btn" onClick={clearFilters}>
              <X size={14} /> Limpar filtros
            </button>
          )}
        </div>
      )}

      <div className={`beats-grid ${view === 'list' ? 'list-view' : ''}`}>
        {filtered.length === 0 ? (
          <div className="no-results">
            <Search size={48} strokeWidth={1} />
            <p>Nenhum beat encontrado</p>
            <button className="btn-outline" onClick={clearFilters}>Limpar filtros</button>
          </div>
        ) : (
          filtered.map(beat => (
            <BeatCard key={beat.id} beat={beat} compact={view === 'list'} />
          ))
        )}
      </div>
    </div>
  );
}
