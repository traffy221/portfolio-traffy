import React from 'react';
import Image from 'next/image';

/* Le même panneau de bord de route que dans la scène 3D, posé dans la page */
const Billboard: React.FC<{ src: string; alt: string }> = ({ src, alt }) => (
    <div className="relative">
        <Image src={src} alt={alt} width={1440} height={900} priority className="relative z-10 w-full h-auto border-[8px] sm:border-[12px] border-[#2B2533]" />
        <div aria-hidden="true" className="mx-auto h-16 lg:h-28 w-4 sm:w-6 bg-[#2B2533]" />
    </div>
);

export default Billboard;
