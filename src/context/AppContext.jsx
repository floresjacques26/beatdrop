import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [currentBeat, setCurrentBeat] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const playBeat = (beat) => {
    if (currentBeat?.id === beat.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentBeat(beat);
      setIsPlaying(true);
    }
  };

  const addToCart = (beat, license) => {
    const key = `${beat.id}-${license.name}`;
    if (!cart.find(i => i.key === key)) {
      setCart([...cart, { ...beat, license, key }]);
    }
  };

  const removeFromCart = (key) => {
    setCart(cart.filter(i => i.key !== key));
  };

  const toggleFavorite = (beatId) => {
    setFavorites(prev =>
      prev.includes(beatId) ? prev.filter(id => id !== beatId) : [...prev, beatId]
    );
  };

  const cartTotal = cart.reduce((sum, i) => sum + i.license.price, 0);

  return (
    <AppContext.Provider value={{
      currentBeat, setCurrentBeat,
      isPlaying, setIsPlaying,
      playBeat,
      cart, addToCart, removeFromCart, cartTotal,
      cartOpen, setCartOpen,
      favorites, toggleFavorite,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
