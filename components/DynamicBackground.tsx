import React, { useEffect } from 'react';

declare global {
  interface Window {
    tsParticles: any;
  }
}

const DynamicBackground: React.FC = () => {
  useEffect(() => {
    let isMounted = true;

    const loadParticles = async () => {
      if (!window.tsParticles || !isMounted) return;

      const config = {
        fpsLimit: 30,
        fullScreen: { enable: false },
        background: { color: 'transparent' },
        interactivity: {
          events: {
            onHover: { enable: false },
            onClick: { enable: false },
            resize: true,
          },
        },
        particles: {
          number: {
            value: 26,
            density: { enable: true, area: 900 },
          },
          color: { value: '#06B6D4' },
          shape: { type: 'circle' },
          opacity: { value: 0.45 },
          size: { value: { min: 1, max: 2.5 } },
          links: {
            enable: true,
            distance: 140,
            color: '#06B6D4',
            opacity: 0.22,
            width: 1,
          },
          move: {
            enable: true,
            speed: 0.9,
            direction: 'none',
            random: false,
            straight: false,
            outModes: { default: 'out' },
          },
        },
        detectRetina: false,
      };

      await window.tsParticles.load('tsparticles', config);
    };

    const checkInterval = setInterval(() => {
      if (window.tsParticles) {
        loadParticles();
        clearInterval(checkInterval);
      }
    }, 150);

    return () => {
      isMounted = false;
      clearInterval(checkInterval);
    };
  }, []);

  return (
    <div id="tsparticles" className="fixed inset-0 z-0 pointer-events-none bg-transparent" />
  );
};

export default DynamicBackground;
