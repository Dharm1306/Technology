import React, { useState } from 'react';
import Modal from '../common/Modal';

const ProjectGallery = ({ screenshots = [] }) => {
  const [selected, setSelected] = useState(null);
  if (!screenshots.length) return null;

  return (
    <div className="space-y-4">
      <h3 className="font-heading text-2xl font-bold text-[#09090B]">Project Screenshots</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {screenshots.map((shot, idx) => (
          <button
            type="button"
            key={`${shot.url}-${idx}`}
            onClick={() => setSelected(shot)}
            className="group overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#FAFAFA] aspect-[16/10]"
          >
            <img
              src={shot.url}
              alt={shot.altText || `Screenshot ${idx + 1}`}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </button>
        ))}
      </div>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.altText || 'Screenshot Preview'}
        maxWidth="max-w-5xl"
      >
        {selected ? (
          <img
            src={selected.url}
            alt={selected.altText || ''}
            className="w-full h-auto rounded-xl border border-[#E4E4E7]"
          />
        ) : null}
      </Modal>
    </div>
  );
};

export default ProjectGallery;
