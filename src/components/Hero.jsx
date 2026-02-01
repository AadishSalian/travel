import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, MapPin, Search } from 'lucide-react';

const Hero = ({ onExplore }) => {
  const [destination, setDestination] = useState('');

  const handleSearch = () => {
    if (destination.trim()) {
      onExplore(destination);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="hero-section" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
      {/* Background Image with Overlay */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        style={{
          position: 'absolute',
          top: 0, left: 0,
          width: '100%', height: '100%',
          backgroundImage: 'url("https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=2070")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.7)',
          zIndex: -1
        }}
      />

      <div className="content-container" style={{ textAlign: 'center', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span style={{
            background: 'rgba(255, 255, 255, 0.2)',
            padding: '0.5rem 1.5rem',
            borderRadius: '100px',
            fontSize: '0.9rem',
            fontWeight: 500,
            color: 'white',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            marginBottom: '2rem',
            display: 'inline-block'
          }}>
            <Compass size={14} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
            Explore the World Differently
          </span>

          <h1 style={{
            fontSize: 'clamp(3rem, 8vw, 5rem)',
            fontWeight: 700,
            color: 'white',
            lineHeight: 1.1,
            marginBottom: '1.5rem'
          }}>
            Planning Your Next <br />
            <span style={{ color: 'var(--secondary)' }}>Epic Adventure</span>
          </h1>

          <p style={{
            color: 'rgba(255, 255, 255, 0.9)',
            fontSize: '1.2rem',
            maxWidth: '600px',
            margin: '0 auto 2.5rem',
            fontWeight: 300
          }}>
            Discover hidden gems, create day-by-day itineraries, and turn your travel dreams into reality with our immersive planner.
          </p>

          <motion.div
            style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}
          >
            <div className="glass-morphism" style={{
              padding: '0.5rem',
              display: 'flex',
              alignItems: 'center',
              width: '100%',
              maxWidth: '500px',
              paddingLeft: '1.5rem'
            }}>
              <MapPin size={20} color="white" style={{ marginRight: '1rem' }} />
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Where to next? (e.g. Bali, Iceland, Tokyo)"
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'white',
                  fontSize: '1rem',
                  flex: 1,
                  outline: 'none',
                  height: '3rem'
                }}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSearch}
                style={{
                  background: 'var(--primary)',
                  color: 'white',
                  padding: '1rem 2rem',
                  borderRadius: '15px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}
              >
                <Search size={18} />
                Plan Trip
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Elements for Parallax Effect */}
      <motion.div
        animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ position: 'absolute', bottom: '15%', left: '10%', padding: '1rem', borderRadius: '20px', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(5px)', color: 'white', cursor: 'pointer' }}
        onClick={() => onExplore('Amalfi Coast, Italy')}
      >
        <div style={{ fontWeight: 600 }}>Amalfi Coast</div>
        <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>Italy</div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        style={{ position: 'absolute', top: '20%', right: '15%', padding: '1rem', borderRadius: '20px', background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(5px)', color: 'white', cursor: 'pointer' }}
        onClick={() => onExplore('Kyoto, Japan')}
      >
        <div style={{ fontWeight: 600 }}>Kyoto Temples</div>
        <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>Japan</div>
      </motion.div>
    </div>
  );
};

export default Hero;
