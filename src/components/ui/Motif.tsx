import React from 'react';

export type MotifName = 'rosace' | 'losanges' | 'soleil' | 'vagues' | 'etoile';

/* Les ornements peints sur le car, repris en grand dans la page */
const Motif: React.FC<{ name: MotifName; colors: [string, string, string]; className?: string }> = ({ name, colors: [a, b, c], className }) => (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden="true">
        {name === 'rosace' && (
            <>
                {Array.from({ length: 12 }, (_, i) => (
                    <ellipse key={i} cx="0" cy="-60" rx="17" ry="38" fill={i % 2 ? a : b} transform={`rotate(${i * 30})`} />
                ))}
                <circle r="30" fill={c} />
                <circle r="13" fill={a} />
            </>
        )}
        {name === 'soleil' && (
            <>
                {Array.from({ length: 16 }, (_, i) => (
                    <path key={i} d="M-13 -48 L0 -98 L13 -48Z" fill={i % 2 ? a : b} transform={`rotate(${i * 22.5})`} />
                ))}
                <circle r="50" fill={c} />
                <circle r="32" fill={a} />
                <circle r="14" fill={b} />
            </>
        )}
        {name === 'etoile' && [98, 74, 50, 24].map((r, i) => (
            <path
                key={r}
                d={Array.from({ length: 16 }, (_, k) => {
                    const angle = (k / 16) * Math.PI * 2 - Math.PI / 2;
                    const radius = k % 2 ? r * 0.62 : r;
                    return `${k ? 'L' : 'M'}${(Math.cos(angle) * radius).toFixed(2)} ${(Math.sin(angle) * radius).toFixed(2)}`;
                }).join('') + 'Z'}
                fill={[a, b, c, a][i]}
            />
        ))}
        {name === 'losanges' && [98, 76, 54, 32, 14].map((r, i) => (
            <path key={r} d={`M0 ${-r} L${r} 0 L0 ${r} L${-r} 0Z`} fill={[a, b, c, a, b][i]} />
        ))}
        {name === 'vagues' && [96, 76, 56, 36, 16].map((r, i) => (
            <path
                key={r}
                d={Array.from({ length: 73 }, (_, k) => {
                    const angle = (k / 72) * Math.PI * 2;
                    const radius = r * (0.93 + 0.07 * Math.cos(angle * 12));
                    return `${k ? 'L' : 'M'}${(Math.cos(angle) * radius).toFixed(2)} ${(Math.sin(angle) * radius).toFixed(2)}`;
                }).join('') + 'Z'}
                fill={[a, b, c, a, b][i]}
            />
        ))}
    </svg>
);

export default Motif;
