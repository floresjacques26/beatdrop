import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import AudioPlayer from './components/AudioPlayer';
import Cart from './components/Cart';
import Home from './pages/Home';
import Feed from './pages/Feed';
import BeatDetail from './pages/BeatDetail';
import Producers from './pages/Producers';
import ProducerProfile from './pages/ProducerProfile';
import Playlists from './pages/Playlists';
import { Login, Register } from './pages/Auth';
import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Navbar />
        <div className="page-wrapper">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/feed" element={<Feed />} />
            <Route path="/beat/:id" element={<BeatDetail />} />
            <Route path="/producers" element={<Producers />} />
            <Route path="/producer/:id" element={<ProducerProfile />} />
            <Route path="/playlists" element={<Playlists />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
        <AudioPlayer />
        <Cart />
      </AppProvider>
    </BrowserRouter>
  );
}
