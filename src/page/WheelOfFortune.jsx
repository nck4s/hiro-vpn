import React, { useMemo, useState } from 'react';
import RewardModal from './RewardModal';
import { initialPrizeId, spinGiftIconUrl, wheelBadgeUrl, wheelPrizes } from './wheelData';

const REPEAT_COUNT = 30;
const CENTER_CYCLE = 12;
const DAY_LABELS = ['1', '2', '3', '4', '5', '6', '7'];

function getConfig(isMobile) {
  return isMobile
    ? { viewportWidth: 295, cardWidth: 92, cardHeight: 180, gap: 8, spinDuration: 3600 }
    : { viewportWidth: 632, cardWidth: 120, cardHeight: 244, gap: 8, spinDuration: 4200 };
}

export default function WheelOfFortune({ variant = 'desktop' }) {
  const isMobile = variant === 'mobile';
  const { viewportWidth, cardWidth, cardHeight, gap, spinDuration } = getConfig(isMobile);

  const prizes = wheelPrizes;
  const initialPrizeIndex = prizes.findIndex((prize) => prize.id === initialPrizeId);
  const [activeTrackIndex, setActiveTrackIndex] = useState(CENTER_CYCLE * prizes.length + initialPrizeIndex);
  const [isSpinning, setIsSpinning] = useState(false);
  const [transitionDuration, setTransitionDuration] = useState(0);
  const [pendingPrize, setPendingPrize] = useState(null);
  const [resultPrize, setResultPrize] = useState(null);

  const trackItems = useMemo(
    () => Array.from({ length: REPEAT_COUNT }, () => prizes).flat(),
    [prizes]
  );

  const currentPrizeIndex = ((activeTrackIndex % prizes.length) + prizes.length) % prizes.length;
  const currentPrize = prizes[currentPrizeIndex];
  const centerOffset = (viewportWidth - cardWidth) / 2;
  const trackStep = cardWidth + gap;
  const translateX = activeTrackIndex * trackStep - centerOffset;

  const handleSpin = () => {
    if (isSpinning) return;

    const nextPrize = prizes[Math.floor(Math.random() * prizes.length)];
    const nextPrizeIndex = prizes.findIndex((prize) => prize.id === nextPrize.id);
    const delta = (nextPrizeIndex - currentPrizeIndex + prizes.length) % prizes.length;
    const extraLoops = (isMobile ? 4 : 5) + Math.floor(Math.random() * 2);
    const totalSteps = extraLoops * prizes.length + delta;

    setPendingPrize(nextPrize);
    setIsSpinning(true);
    setTransitionDuration(spinDuration);

    requestAnimationFrame(() => {
      setActiveTrackIndex((prev) => prev + totalSteps);
    });
  };

  const handleTransitionEnd = (event) => {
    if (event.propertyName !== 'transform' || !isSpinning || !pendingPrize) return;

    const normalizedIndex = CENTER_CYCLE * prizes.length + prizes.findIndex((prize) => prize.id === pendingPrize.id);

    setTransitionDuration(0);
    setActiveTrackIndex(normalizedIndex);
    setIsSpinning(false);
    setResultPrize(pendingPrize);
    setPendingPrize(null);
  };

  return (
    <>
      <div className={`wheel-game wheel-game--${variant}`}>
        <div className="wheel-game__header">
          <div className="wheel-game__header-text">
            <span className="wheel-game__title">Колесо фортуны</span>
            <span className="wheel-game__subtitle">
              Испытайте удачу раз в день и выигрывайте бонусы для VPN!
            </span>
          </div>

          <div className="wheel-game__badge">
            <div className="wheel-game__badge-ring" />
            <div
              className="wheel-game__badge-image"
              style={{ backgroundImage: `url(${wheelBadgeUrl})` }}
            />
          </div>
        </div>

        <div className="wheel-game__reel">
          <div className="wheel-game__viewport" style={{ width: viewportWidth, height: cardHeight }}>
            <div
              className="wheel-game__track"
              style={{
                gap,
                transform: `translateX(-${translateX}px)`,
                transitionDuration: `${transitionDuration}ms`,
              }}
              onTransitionEnd={handleTransitionEnd}
            >
              {trackItems.map((prize, index) => (
                <div
                  key={`${prize.id}-${index}`}
                  className={`wheel-game__card wheel-game__card--${prize.kind}`}
                  style={{ width: cardWidth, minWidth: cardWidth, height: cardHeight }}
                >
                  <span className="wheel-game__card-title">{prize.title}</span>
                  <div
                    className="wheel-game__card-image"
                    style={{ backgroundImage: `url(${prize.imageUrl})` }}
                  />
                  <span className="wheel-game__card-value">{prize.value}</span>
                </div>
              ))}
            </div>

            <div className="wheel-game__focus-frame" />
          </div>
        </div>

        <button
          type="button"
          className="wheel-game__spin-button"
          onClick={handleSpin}
          disabled={isSpinning}
        >
          <span>{isSpinning ? 'Крутится...' : 'Испытать удачу'}</span>
          <span
            className="wheel-game__spin-icon"
            style={{ backgroundImage: `url(${spinGiftIconUrl})` }}
          />
        </button>

        <div className="wheel-game__footer">
          <p className="wheel-game__description">
            Крути колесо 7 дней подряд без пропусков и получи на 7-й день гарантированный
            1 день подписки!
          </p>

          <div className="wheel-game__progress">
            <div className="wheel-game__progress-fill" />

            {DAY_LABELS.map((day, index) => (
              <div key={day} className={`wheel-game__progress-day ${index === 0 ? 'is-active' : ''}`}>
                {day}
              </div>
            ))}

            <div
              className="wheel-game__progress-gift"
              style={{ backgroundImage: `url(${currentPrize.imageUrl})` }}
            />
          </div>
        </div>
      </div>

      {resultPrize && <RewardModal prize={resultPrize} onClose={() => setResultPrize(null)} />}
    </>
  );
}
