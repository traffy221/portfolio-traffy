import React from 'react';

/* Bandeau défilant jaune et noir, comme la livrée des taxis de Dakar */
const Tape: React.FC<{ items: string[]; reverse?: boolean; className?: string }> = ({ items, reverse = false, className = '' }) => {
    return (
        <div className={`ticker overflow-hidden bg-taxi text-ink py-3 ${className}`} aria-hidden="true">
            <div className={`ticker-track flex w-max ${reverse ? 'ticker-reverse' : ''}`}>
                {[0, 1].map((copy) => (
                    <div key={copy} className="flex shrink-0">
                        {[...items, ...items, ...items].map((item, i) => (
                            <span key={i} className="px-6 font-mono text-sm font-medium uppercase whitespace-nowrap border-r border-ink/40">
                                {item}
                            </span>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Tape;
