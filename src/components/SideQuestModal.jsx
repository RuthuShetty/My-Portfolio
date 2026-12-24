import React from 'react';
import { SIDE_QUEST_POKEDEX } from '../config/portfolioData';
import { PixelModal } from './PixelModal';

export function SideQuestModal({ activeQuest, onClose, triggerRef }) {
  const entry = activeQuest ? SIDE_QUEST_POKEDEX[activeQuest] : null;

  return (
    <PixelModal
      isOpen={Boolean(entry)}
      onClose={onClose}
      triggerRef={triggerRef}
      ariaLabel={entry ? `${entry.label} Pokédex — press Escape or click outside to close` : undefined}
      dialogClassName="pixel-modal-dialog--pokedex"
    >
      {entry && (
        <img
          key={entry.id}
          src={entry.src}
          alt={entry.alt}
          className="pokedex-modal-img"
          draggable={false}
          data-sfx-skip="true"
        />
      )}
    </PixelModal>
  );
}
