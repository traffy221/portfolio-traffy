'use client';

import React from 'react';
import { Megaphone } from 'lucide-react';
import { HONK_EVENT } from '@/components/scene/SceneBackdrop';

const HonkButton: React.FC = () => (
    <button
        type="button"
        onClick={() => window.dispatchEvent(new Event(HONK_EVENT))}
        className="btn bg-white text-ink hover:bg-sun"
    >
        <Megaphone className="w-5 h-5" aria-hidden="true" />
        Klaxonner
    </button>
);

export default HonkButton;
