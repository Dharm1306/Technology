import React from 'react';

const ScrollProgress = () => {
  const [scale, setScale] = React.useState(0);

  React.useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScale(height > 0 ? Math.min(1, Math.max(0, top / height)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent pointer-events-none">
      <div
        className="h-full bg-gradient-brand origin-left transition-transform duration-75"
        style={{ transform: `scaleX(${scale})` }}
      />
    </div>
  );
};

export default ScrollProgress;
