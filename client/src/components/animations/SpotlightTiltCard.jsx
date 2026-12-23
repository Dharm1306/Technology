import React, { useRef, useState } from 'react';

const SpotlightTiltCard = ({
  children,
  className = '',
  tilt = false,
  as: Component = 'div',
  ...props
}) => {
  const ref = useRef(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const [transform, setTransform] = useState('perspective(950px) rotateX(0deg) rotateY(0deg)');

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    setSpot({ x: (px / rect.width) * 100, y: (py / rect.height) * 100, active: true });
    if (tilt) {
      const rx = ((py / rect.height) - 0.5) * -4;
      const ry = ((px / rect.width) - 0.5) * 4;
      setTransform(`perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`);
    }
  };

  const handleLeave = () => {
    setSpot((p) => ({ ...p, active: false }));
    setTransform('perspective(950px) rotateX(0deg) rotateY(0deg)');
  };

  return (
    <Component
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: tilt ? transform : undefined,
        transition: spot.active
          ? 'border-color 0.25s ease, box-shadow 0.25s ease'
          : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease',
      }}
      className={`aww-card rounded-2xl relative overflow-hidden ${className}`}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${spot.x}% ${spot.y}%, rgba(37,99,235,0.08), rgba(124,58,237,0.05) 38%, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
};

export default SpotlightTiltCard;
