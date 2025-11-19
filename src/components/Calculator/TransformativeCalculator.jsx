import React, { useState } from 'react';

const LEVEL_MULTIPLIERS = {
    80: 1077.44,
    90: 1446.85,
};

const REACTION_MULTIPLIERS = {
    'Superconduct': 0.5,
    'Swirl': 0.6,
    'Electro-Charged': 1.2,
    'Shatter': 1.5,
    'Overload': 2.0,
    'Bloom': 2.0,
    'Hyperbloom': 3.0,
    'Burgeon': 3.0,
};

export default function TransformativeCalculator() {
    const [level, setLevel] = useState(90);
    const [em, setEm] = useState(0);
    const [reaction, setReaction] = useState('Overload');
    const [res, setRes] = useState(10);

    const calculateDamage = () => {
        const base = LEVEL_MULTIPLIERS[level] || 1446.85;
        const reactionMult = REACTION_MULTIPLIERS[reaction];
        const emBonus = (16 * em) / (em + 2000);
        const resMult = res >= 0 ? (1 - res / 100) : (1 - res / 200); // Simplified RES formula

        // Formula: Base * ReactionMult * (1 + EMBonus) * ResMult
        const damage = base * reactionMult * (1 + emBonus) * resMult;
        return Math.round(damage);
    };

    return (
        <div style={{ padding: '1rem', border: '1px solid var(--theme-divider)', borderRadius: '8px', marginTop: '1rem' }}>
            <h3>Transformative Damage Calculator</h3>
            <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>Character Level</label>
                    <select
                        value={level}
                        onChange={(e) => setLevel(Number(e.target.value))}
                        style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', color: 'black' }}
                    >
                        <option value={80}>80</option>
                        <option value={90}>90</option>
                    </select>
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>Reaction</label>
                    <select
                        value={reaction}
                        onChange={(e) => setReaction(e.target.value)}
                        style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', color: 'black' }}
                    >
                        {Object.keys(REACTION_MULTIPLIERS).map(r => (
                            <option key={r} value={r}>{r}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>Elemental Mastery</label>
                    <input
                        type="number"
                        value={em}
                        onChange={(e) => setEm(Number(e.target.value))}
                        style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', color: 'black' }}
                    />
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>Enemy RES (%)</label>
                    <input
                        type="number"
                        value={res}
                        onChange={(e) => setRes(Number(e.target.value))}
                        style={{ width: '100%', padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc', color: 'black' }}
                    />
                </div>
            </div>
            <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: 'var(--theme-bg-accent)', borderRadius: '4px', textAlign: 'center' }}>
                <strong style={{ fontSize: '1.2rem', color: 'var(--theme-text-accent)' }}>Estimated Damage: {calculateDamage()}</strong>
            </div>
        </div>
    );
}
