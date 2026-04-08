import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';

function getModalTitle(prize) {
  if (prize.kind === 'lose') return 'В другой раз повезёт!';
  return (
    <>
      Поздравляем!
      <br />
      Вы выиграли
    </>
  );
}

export default function RewardModal({ prize, onClose }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const modal = (
    <div className="reward-modal__overlay" onClick={onClose}>
      <div className="reward-modal" onClick={(event) => event.stopPropagation()}>
        <div className="reward-modal__title">{getModalTitle(prize)}</div>

        <div className="reward-modal__prize">
          <span className="reward-modal__prize-kind">{prize.title}</span>
          <div
            className="reward-modal__prize-image"
            style={{ backgroundImage: `url(${prize.imageUrl})` }}
          />
          <span className="reward-modal__prize-value">{prize.value}</span>
        </div>

        {prize.kind !== 'lose' && (
          <div className="reward-modal__note">{prize.modalNote}</div>
        )}

        <button type="button" className="reward-modal__button" onClick={onClose}>
          Продолжить
        </button>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
}
