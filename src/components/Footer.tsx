import React from 'react';
import LocalTime from '@/components/ui/LocalTime';

const Footer: React.FC = () => (
    <footer className="relative bg-ink text-white px-5 sm:px-8 py-6 flex flex-wrap justify-between gap-x-8 gap-y-2 font-medium">
        <p>© {new Date().getFullYear()} Papa Daouda Ndiaye</p>
        <p>Conçu et développé à Thiès, Sénégal<LocalTime /></p>
    </footer>
);

export default Footer;
