import React from 'react';
import Image from 'next/image';

export function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 sm:gap-2.5 ${className}`}>
      <Image
        src="/Logo[2].png"
        alt="Ash-Shafi Medical Center logo"
        width={48}
        height={48}
        className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12"
      />
      <span className="font-headline text-base font-bold leading-tight sm:text-xl">
        Ash-Shafi Medical Center
      </span>
    </div>
  );
}
