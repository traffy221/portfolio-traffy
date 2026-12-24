'use client';

import React, { useEffect, useState } from 'react';

const formatter = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Dakar' });

/* Heure du Sénégal, affichée après le chargement car la page est générée à l'avance */
const LocalTime: React.FC = () => {
    const [time, setTime] = useState<string | null>(null);

    useEffect(() => {
        const update = () => setTime(formatter.format(new Date()));
        const first = window.setTimeout(update, 0);
        const interval = window.setInterval(update, 15_000);
        return () => {
            window.clearTimeout(first);
            window.clearInterval(interval);
        };
    }, []);

    return time ? <> · il y est <time>{time}</time></> : null;
};

export default LocalTime;
