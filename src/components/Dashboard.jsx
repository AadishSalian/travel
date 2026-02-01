import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Calendar,
    MapPin,
    Clock,
    Plus,
    ChevronRight,
    Cloud,
    CheckCircle2,
    MoreHorizontal,
    Utensils,
    Camera,
    Coffee,
    Plane,
    Waves,
    Mountain,
    Snowflake
} from 'lucide-react';

const destinationData = {
    'Bali': {
        activities: [
            { id: 1, type: 'Sightseeing', title: 'Uluwatu Temple Sunset', time: '05:00 PM', location: 'Uluwatu', icon: <Camera size={18} />, color: '#3b82f6' },
            { id: 2, type: 'Food', title: 'Beachfront Seafood Dinner', time: '08:00 PM', location: 'Jimbaran Bay', icon: <Utensils size={18} />, color: '#f59e0b' },
            { id: 3, type: 'Nature', title: 'Tegalalang Rice Terrace', time: '09:00 AM', location: 'Ubud', icon: <Waves size={18} />, color: '#10b981' },
        ],
        packing: ['Swmimer', 'Sunscreen', 'Insect Repellent', 'International Adapter'],
        weather: '30°C',
        mapImg: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=600'
    },
    'Iceland': {
        activities: [
            { id: 1, type: 'Nature', title: 'Northern Lights Hunt', time: '10:00 PM', location: 'Reykjavik Outskirts', icon: <Snowflake size={18} />, color: '#6366f1' },
            { id: 2, type: 'Adventure', title: 'Blue Lagoon Spa', time: '02:00 PM', location: 'Grindavík', icon: <Waves size={18} />, color: '#0ea5e9' },
            { id: 3, type: 'Sightseeing', title: 'Golden Circle Tour', time: '08:00 AM', location: 'Thingvellir', icon: <Mountain size={18} />, color: '#10b981' },
        ],
        packing: ['Thermal Layers', 'Waterproof Boots', 'Camera Gear', 'Gloves & Hat'],
        weather: '2°C',
        mapImg: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&q=80&w=600'
    },
    'Amalfi Coast': {
        activities: [
            { id: 1, type: 'Sightseeing', title: 'Positano Village Walk', time: '10:00 AM', location: 'Positano', icon: <Camera size={18} />, color: '#3b82f6' },
            { id: 2, type: 'Food', title: 'Limoncello Tasting', time: '04:00 PM', location: 'Amalfi Town', icon: <Utensils size={18} />, color: '#f59e0b' },
            { id: 3, type: 'Transport', title: 'Ferry to Capri', time: '09:00 AM', location: 'Sorrento Port', icon: <Plane size={18} />, color: '#10b981' },
        ],
        packing: ['Linens', 'Sunglasses', 'Walking Shoes', 'Italian Phrasebook'],
        weather: '22°C',
        mapImg: 'https://images.unsplash.com/photo-1621252179027-94459d278660?auto=format&fit=crop&q=80&w=600'
    }
};

const defaultActivities = [
    { id: 1, type: 'Sightseeing', title: 'Local Landmark Visit', time: '09:00 AM', location: 'Downtown', icon: <Camera size={18} />, color: '#3b82f6' },
    { id: 2, type: 'Food', title: 'Authentic Local Dinner', time: '07:30 PM', location: 'Cultural Quarter', icon: <Utensils size={18} />, color: '#f59e0b' },
    { id: 3, type: 'Experience', title: 'Guided City Walk', time: '11:00 AM', location: 'Main Square', icon: <MapPin size={18} />, color: '#10b981' },
];

const ItineraryCard = ({ day, date, isActive, onClick, data }) => {
    return (
        <motion.div
            layout
            className={`glass-morphism ${isActive ? 'active' : ''}`}
            style={{
                padding: '1.5rem',
                marginBottom: '1rem',
                cursor: 'pointer',
                boxShadow: 'var(--card-shadow)',
                position: 'relative',
                overflow: 'hidden',
                borderLeft: isActive ? '6px solid var(--primary)' : '1px solid var(--glass-border)'
            }}
            onClick={onClick}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        Day {day}
                    </div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 600, margin: '0.2rem 0' }}>{date}</h3>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', opacity: 0.7 }}>
                            <Cloud size={14} /> {data.weather || '24°C'}
                        </div>
                    </div>
                    <motion.div
                        animate={{ rotate: isActive ? 90 : 0 }}
                    >
                        <ChevronRight size={20} />
                    </motion.div>
                </div>
            </div>

            <AnimatePresence>
                {isActive && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        style={{ marginTop: '1.5rem' }}
                    >
                        <div className="activities-list">
                            {(data.activities || defaultActivities).map((activity, idx) => (
                                <motion.div
                                    key={activity.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    style={{
                                        display: 'flex',
                                        gap: '1rem',
                                        marginBottom: '1.2rem',
                                        padding: '1rem',
                                        borderRadius: '15px',
                                        background: 'rgba(255,255,255,0.4)',
                                        border: '1px solid rgba(255,255,255,0.2)'
                                    }}
                                >
                                    <div style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '12px',
                                        background: activity.color,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'white'
                                    }}>
                                        {activity.icon}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: '0.7rem', fontWeight: 600, opacity: 0.6 }}>{activity.time}</div>
                                        <div style={{ fontWeight: 600 }}>{activity.title}</div>
                                        <div style={{ fontSize: '0.8rem', opacity: 0.8, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                                            <MapPin size={12} /> {activity.location}
                                        </div>
                                    </div>
                                    <button style={{ opacity: 0.4 }}><MoreHorizontal size={18} /></button>
                                </motion.div>
                            ))}
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            style={{
                                width: '100%',
                                padding: '1rem',
                                borderRadius: '15px',
                                border: '2px dashed var(--glass-border)',
                                color: 'var(--primary)',
                                fontWeight: 600,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem',
                                marginTop: '1rem'
                            }}
                        >
                            <Plus size={18} /> Add Activity
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const Dashboard = ({ destination = "Kyoto, Japan" }) => {
    const [activeDay, setActiveDay] = useState(1);

    // Find matching data or use defaults
    const normalizedDest = Object.keys(destinationData).find(key =>
        destination.toLowerCase().includes(key.toLowerCase())
    );
    const data = normalizedDest ? destinationData[normalizedDest] : {
        activities: defaultActivities,
        packing: ['Passport', 'Travel Insurance', 'Power Bank', 'Walking Shoes'],
        weather: '24°C',
        mapImg: null
    };

    return (
        <div className="dashboard-container" style={{ minHeight: '100vh', paddingTop: '5rem', paddingBottom: '5rem' }}>
            <div className="content-container">
                <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: 600, marginBottom: '0.5rem' }}
                        >
                            <Calendar size={18} />
                            Upcoming Trip
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{ fontSize: '2.5rem', fontWeight: 700 }}
                        >
                            {destination || 'Untitled Trip'}
                        </motion.h2>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.9rem', opacity: 0.6 }}>Trip Progress</div>
                        <div style={{ width: '200px', height: '8px', background: 'var(--primary-light)', borderRadius: '10px', marginTop: '0.5rem', position: 'relative' }}>
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: '45%' }}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                style={{ height: '100%', background: 'var(--primary)', borderRadius: '100px' }}
                            />
                        </div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 600, marginTop: '0.3rem' }}>45% Planned</div>
                    </div>
                </header>

                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem' }}>
                    {/* Itinerary Column */}
                    <div className="itinerary-scroll">
                        {[
                            { day: 1, date: 'Monday, Day 1' },
                            { day: 2, date: 'Tuesday, Day 2' },
                            { day: 3, date: 'Wednesday, Day 3' },
                            { day: 4, date: 'Thursday, Day 4' },
                        ].map((d) => (
                            <ItineraryCard
                                key={d.day}
                                day={d.day}
                                date={d.date}
                                isActive={activeDay === d.day}
                                onClick={() => setActiveDay(d.day)}
                                data={data}
                            />
                        ))}
                    </div>

                    {/* Map & Context Column */}
                    <div>
                        <div className="glass-morphism" style={{ height: '400px', marginBottom: '1.5rem', position: 'relative', overflow: 'hidden' }}>
                            <div style={{
                                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                                backgroundImage: `url("${data.mapImg || 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=600'}")`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                filter: 'grayscale(0.3) contrast(1.1)'
                            }}>
                            </div>

                            {/* Mock Pins */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                                style={{ position: 'absolute', top: '45%', left: '55%', color: 'var(--primary)', zIndex: 10 }}
                            >
                                <MapPin fill="var(--primary)" size={32} />
                            </motion.div>

                            <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', zIndex: 10 }}>
                                <span className="glass-morphism" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', fontWeight: 600, color: 'white' }}>Live Preview</span>
                            </div>
                        </div>

                        <div className="glass-morphism" style={{ padding: '1.5rem' }}>
                            <h4 style={{ fontWeight: 600, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <CheckCircle2 size={18} color="var(--accent)" />
                                Packing Checklist
                            </h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                                {data.packing.map((item, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '0.9rem' }}>
                                        <input type="checkbox" style={{ width: '18px', height: '18px' }} defaultChecked={i < 1} />
                                        <span style={{ opacity: i < 1 ? 0.5 : 1 }}>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating Action Button */}
            <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                style={{
                    position: 'fixed',
                    bottom: '2rem',
                    right: '2rem',
                    width: '64px',
                    height: '64px',
                    borderRadius: '50%',
                    background: 'var(--primary)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 10px 25px rgba(59, 130, 246, 0.4)',
                    zIndex: 100
                }}
            >
                <Plus size={32} />
            </motion.button>
        </div>
    );
};

export default Dashboard;
