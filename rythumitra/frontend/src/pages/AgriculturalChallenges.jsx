import React, { useState } from 'react';
import { Search, Filter, CheckCircle2, AlertTriangle, Info, ArrowRight } from 'lucide-react';

const AgriculturalChallenges = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('All');
    const [selectedChallenge, setSelectedChallenge] = useState(null);

    const challenges = [
        {
            id: 1,
            title: "Paddy Stem Borer Infestation",
            type: "Pest",
            severity: "High",
            description: "Widespread stem borer sightings in East Godavari region. Symptoms include 'dead hearts' and 'whiteheads'.",
            updates: "2 hours ago",
            status: "Critical",
            checklist: [
                { item: "Monitor field every 3 days", done: true },
                { item: "Use light traps (1 trap/acre)", done: false },
                { item: "Apply Chlorantraniliprole 0.4G", done: false },
                { item: "Avoid excess nitrogen fertilizer", done: true }
            ]
        },
        {
            id: 2,
            title: "Groundwater Depletion - Kurnool",
            type: "Water",
            severity: "Medium",
            description: "Water table levels dropped by 15% in central Kurnool. Drought-resistant crop shift recommended.",
            updates: "Yesterday",
            status: "Warning",
            checklist: [
                { item: "Clean drip irrigation filters", done: true },
                { item: "Limit water usage during 10 AM - 4 PM", done: false },
                { item: "Switch to pearl millet if level drops further", done: false }
            ]
        },
        {
            id: 3,
            title: "Market Logistics Disruption",
            type: "Logistic",
            severity: "Medium",
            description: "Heavy rains causing road blocks on State Highway 12. Delays in transport to Hyderabad mandi.",
            updates: "5 hours ago",
            status: "Active",
            checklist: [
                { item: "Verify alternative routes via SH-14", done: false },
                { item: "Contact transport cooperative", done: true },
                { item: "Check cold storage availability", done: false }
            ]
        }
    ];

    const filteredChallenges = challenges.filter(c => 
        (activeFilter === 'All' || c.type === activeFilter) &&
        (c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.description.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div className="challenges-page animate-fade-in">
            <div className="page-header">
                <h1>Agricultural Challenges ⚠️</h1>
                <p>Track regional issues, pest alerts, and logistics disruptions with actionable checklists.</p>
            </div>

            <div className="flex justify-between items-center mb-xl gap-md">
                <div className="search-bar flex-1 max-w-md">
                    <Search className="search-icon" size={20} />
                    <input 
                        type="text" 
                        placeholder="Search challenges or issues..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="flex gap-sm">
                    {['All', 'Pest', 'Water', 'Logistic'].map(filter => (
                        <button 
                            key={filter}
                            className={`btn ${activeFilter === filter ? 'btn-primary' : 'btn-secondary'} card`}
                            style={{ 
                                padding: '0.5rem 1rem', 
                                background: activeFilter === filter ? 'var(--primary)' : 'var(--glass-bg)' 
                            }}
                            onClick={() => setActiveFilter(filter)}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-3">
                {filteredChallenges.map(challenge => (
                    <div 
                        key={challenge.id} 
                        className={`card challenge-card ${challenge.severity.toLowerCase()}`}
                        style={{ position: 'relative', overflow: 'hidden' }}
                    >
                        <div className="card-header mb-md">
                            <span className={`badge ${challenge.severity === 'High' ? 'badge-error' : 'badge-warning'}`}>
                                {challenge.type}
                            </span>
                            <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>{challenge.updates}</span>
                        </div>
                        <h3 className="mb-sm">{challenge.title}</h3>
                        <p className="text-secondary mb-lg line-clamp-2">{challenge.description}</p>
                        
                        <div className="flex justify-between items-center mt-auto">
                            <span style={{ 
                                color: challenge.severity === 'High' ? 'var(--error)' : 'var(--warning)',
                                fontWeight: '700',
                                fontSize: '0.8125rem'
                            }}>
                                {challenge.severity} Severity
                            </span>
                            <button 
                                onClick={() => setSelectedChallenge(challenge)}
                            >
                                Open Task List <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {selectedChallenge && (
                <div 
                    className="video-modal-overlay animate-fade-in" 
                    style={{
                        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', 
                        backdropFilter: 'blur(8px)',
                        zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem'
                    }}
                    onClick={() => setSelectedChallenge(null)}
                >
                    <div 
                        className="card" 
                        style={{ 
                            width: '100%', maxWidth: '600px', padding: '2rem',
                            border: '1px solid var(--glass-border)', background: 'var(--sidebar-gradient)'
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-xl">
                            <h2 style={{ color: 'var(--primary)' }}>{selectedChallenge.title}</h2>
                            <button className="btn btn-secondary" onClick={() => setSelectedChallenge(null)}>Close</button>
                        </div>

                        <div className="mb-xl">
                            <h4 className="mb-sm flex items-center gap-xs">
                                <Info size={16} /> Problem Overview
                            </h4>
                            <p className="text-secondary">{selectedChallenge.description}</p>
                        </div>

                        <div className="checklist-container">
                            <h4 className="mb-md flex items-center gap-xs">
                                <CheckCircle2 size={16} /> Actionable Checklist
                            </h4>
                            {selectedChallenge.checklist.map((task, idx) => (
                                <div key={idx} className="flex items-center gap-md mb-sm p-sm card" style={{ background: 'rgba(255,255,255,0.05)' }}>
                                    <input type="checkbox" checked={task.done} readOnly />
                                    <span style={{ opacity: task.done ? 0.5 : 1, textDecoration: task.done ? 'line-through' : 'none' }}>
                                        {task.item}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-xl p-md card bg-error-light flex gap-md items-center" style={{ background: 'rgba(239, 68, 68, 0.1)', borderColor: 'var(--error)' }}>
                            <AlertTriangle className="text-error" />
                            <p style={{ fontSize: '0.875rem' }}>
                                <strong>Safety Warning:</strong> Use protective gear while applying pesticides.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AgriculturalChallenges;
