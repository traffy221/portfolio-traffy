import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-ink px-5 sm:px-8 py-8 flex flex-wrap justify-between gap-x-8 gap-y-3 text-sm text-muted">
            <p>© {new Date().getFullYear()} Papa Daouda Ndiaye</p>
            <p>Conçu et développé à Thiès, Sénégal</p>
        </footer>
    );
};

export default Footer;
