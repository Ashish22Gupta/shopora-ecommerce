import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Icon from './Icon';

const ImageGallery = ({ images = [], alt = 'Product' }) => {
  const [active, setActive] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const mainRef = useRef(null);
  const imagesSafe = images.length > 0 ? images : [''];

  useEffect(() => {
    if (!mainRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        mainRef.current,
        { opacity: 0, scale: 0.98 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.35,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    });
    return () => ctx.revert();
  }, [active]);

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4">
      {imagesSafe.length > 1 && (
        <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible md:w-20 shrink-0">
          {imagesSafe.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden border-2 transition shrink-0 ${
                active === i
                  ? 'border-blue-600 shadow-md ring-2 ring-blue-200 dark:ring-blue-900/50'
                  : 'border-gray-200 dark:border-gray-700 hover:border-blue-300'
              }`}
            >
              <img
                src={img}
                alt={`${alt} ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      <div
        ref={mainRef}
        className="relative flex-grow rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-700 h-[400px] md:h-[500px] cursor-zoom-in"
        onClick={() => setIsZoomed(true)}
      >
        <img
          src={imagesSafe[active]}
          alt={alt}
          className="w-full h-full object-cover"
        />
      </div>

      {isZoomed && (
        <div
          className="fixed inset-0 z-[80] bg-black/90 flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setIsZoomed(false)}
        >
          <img
            src={imagesSafe[active]}
            alt={alt}
            className="max-w-full max-h-full rounded-lg shadow-2xl"
          />
          <button
            className="absolute top-4 right-4 text-white text-4xl leading-none hover:text-gray-300"
            onClick={() => setIsZoomed(false)}
            aria-label="Close"
          >
            <Icon name="close" size={40} />
          </button>
        </div>
      )}
    </div>
  );
};

export default ImageGallery;