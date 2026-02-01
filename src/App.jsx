import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Map } from 'lucide-react';

function App() {
  const [view, setView] = useState('hero'); // 'hero' or 'dashboard'
  const [darkMode, setDarkMode] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState('');

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(!darkMode);

  const handleExplore = (destination) => {
    setSelectedDestination(destination);
    setView('dashboard');
  };

  return (
    <div className={`app-wrapper ${darkMode ? 'dark' : ''}`}>
      {/* Navigation Overlay */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        padding: '1.5rem 2rem',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        pointerEvents: 'none'
      }}>
        <motion.div
          onClick={() => setView('hero')}
          style={{
            pointerEvents: 'auto',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.8rem',
            color: view === 'hero' ? 'white' : 'var(--text-dark)'
          }}
        >
          <div style={{
            width: '40px',
            height: '40px',
            background: 'var(--primary)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
          }}>
            <Map size={24} />
          </div>
          <span style={{ fontWeight: 700, fontSize: '1.2rem', letterSpacing: '-0.5px' }}>Voyager.</span>
        </motion.div>

        <div style={{ pointerEvents: 'auto', display: 'flex', gap: '1rem' }}>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            style={{
              width: '45px',
              height: '45px',
              borderRadius: '50%',
              background: 'var(--glass-bg)',
              backdropFilter: 'blur(10px)',
              border: '1px solid var(--glass-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-dark)'
            }}
          >
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </motion.button>

          {view === 'dashboard' && (
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => setView('hero')}
              style={{
                padding: '0.5rem 1.5rem',
                borderRadius: '100px',
                background: 'var(--primary)',
                color: 'white',
                fontWeight: 600,
                fontSize: '0.9rem'
              }}
            >
              New Search
            </motion.button>
          )}
        </div>
      </nav>

      <main>
        <AnimatePresence mode="wait">
          {view === 'hero' ? (
            <motion.div
              key="hero"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <Hero onExplore={handleExplore} />
            </motion.div>
          ) : (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Dashboard destination={selectedDestination} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Background patterns/blobs for aesthetic */}
      <div style={{
        position: 'fixed',
        top: '10%',
        right: '-5%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, var(--primary-light) 0%, transparent 70%)',
        opacity: 0.4,
        zIndex: -2,
        filter: 'blur(60px)'
      }} />
      <div style={{
        position: 'fixed',
        bottom: '10%',
        left: '-5%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, var(--secondary) 0%, transparent 70%)',
        opacity: 0.2,
        zIndex: -2,
        filter: 'blur(60px)',
        display: darkMode ? 'none' : 'block'
      }} />
    </div>
  );
}

export default App;
