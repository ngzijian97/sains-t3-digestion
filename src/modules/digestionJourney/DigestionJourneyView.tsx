import React from 'react';
import { DigestiveSystemSvg } from './DigestiveSystemSvg';
import { OrganDetailCard } from './OrganDetailCard';
import { SmallIntestineModal } from './SmallIntestineModal';

export const DigestionJourneyView: React.FC = () => {
  return (
    <div className="h-full w-full max-w-[1600px] mx-auto px-6 py-4 pb-20 grid grid-cols-10 gap-5 min-h-0">
      <div className="col-span-7 h-full min-h-0">
        <DigestiveSystemSvg />
      </div>
      <div className="col-span-3 h-full min-h-0">
        <OrganDetailCard />
      </div>
      <SmallIntestineModal />
    </div>
  );
};
