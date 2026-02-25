import { type Breach } from '../services/hibp';
interface BreachResultProps {
    breaches: Breach[];
    searched: boolean;
}

export const BreachResult: React.FC<BreachResultProps> = ({ breaches, searched }) => {
    if (!searched) return null;

    if (breaches.length === 0) {
        return (
            <div className="safe-message glass-panel">
                <span className="safe-icon">🛡️</span>
                <h2 className="gradient-text" style={{ fontSize: '2rem', margin: '0 0 1rem' }}>Good News!</h2>
                <p style={{ fontSize: '1.2rem', color: '#cbd5e1' }}>
                    No breaches were found for this email address.
                </p>
            </div>
        );
    }

    return (
        <div className="results-container">
            <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '2rem' }}>
                Found <span style={{ color: '#ef4444' }}>{breaches.length}</span> Data Breaches
            </h2>
            <div className="results-grid">
                {breaches.map((breach) => (
                    <div key={breach.Name} className="breach-card">
                        <div className="breach-header">
                            <img
                                src={breach.LogoPath}
                                alt={`${breach.Title} logo`}
                                className="breach-logo"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).style.display = 'none';
                                }}
                            />
                            <div>
                                <h3 className="breach-title">{breach.Title}</h3>
                                <span className="breach-date">{breach.BreachDate}</span>
                            </div>
                        </div>
                        <div
                            className="breach-desc"
                            dangerouslySetInnerHTML={{ __html: breach.Description }}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};
