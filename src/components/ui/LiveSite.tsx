'use client';

import React, { useRef, useState } from 'react';
import { X } from 'lucide-react';
import { Project } from '@/lib/projects-data';

/* Le vrai site du client, ouvert dans une fenêtre sans quitter le portfolio */
const LiveSite: React.FC<{ project: Project }> = ({ project }) => {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [isOpen, setIsOpen] = useState(false);

    const open = () => {
        setIsOpen(true);
        dialogRef.current?.showModal();
        document.documentElement.style.overflow = 'hidden';
    };
    const handleClose = () => {
        setIsOpen(false);
        document.documentElement.style.overflow = '';
    };

    return (
        <>
            <button type="button" onClick={open} className="btn hidden lg:inline-flex bg-ink text-white hover:bg-white hover:text-ink">
                Essayer le site ici
            </button>
            <dialog
                ref={dialogRef}
                onClose={handleClose}
                aria-label={`${project.title}, site en direct`}
                className="live-site w-[94vw] h-[92vh] max-w-none max-h-none p-0 bg-white text-ink"
            >
                <div className="h-full flex flex-col">
                    <div className="flex items-center justify-between gap-4 pl-5">
                        <p className="font-semibold">{project.title}</p>
                        <button type="button" onClick={() => dialogRef.current?.close()} className="btn bg-ink text-white hover:bg-sun hover:text-ink">
                            <X className="w-5 h-5" aria-hidden="true" />
                            Fermer
                        </button>
                    </div>
                    {isOpen && (
                        <iframe
                            src={project.liveUrl}
                            title={`Site ${project.title}`}
                            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                            className="flex-1 w-full border-0"
                        />
                    )}
                </div>
            </dialog>
        </>
    );
};

export default LiveSite;
