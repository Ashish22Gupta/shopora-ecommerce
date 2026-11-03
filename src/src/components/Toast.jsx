import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Icon from './Icon';

const Toast = ({ id, message, type, onRemove }) => {
  const toastRef = useRef(null);

  useEffect(() => {
    if (!toastRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        toastRef.current,
        { x: 100, opacity: 0, scale: 0.9 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 0.4,
          ease: 'back.out(1.7)',
          clearProps: 'transform,opacity',
        }
      );
    });
    return () => ctx.revert();
  }, []);

  const styles = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    warning: 'bg-yellow-500',
    info: 'bg-blue-500',
  };

const icons = {
  success: 'check_circle',
  error: 'error',
  warning: 'warning',
  info: 'info',
};

  const bg = styles[type] || styles.success;

  return (
    <div
      ref={toastRef}
      className={`${bg} text-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-3 min-w-[250px]`}
    >
      <span className="text-lg font-bold"><Icon name={icons[type] || 'check_circle'} size={20} filled className="text-white" /></span>
      <span className="font-medium flex-grow">{message}</span>
      <button
        onClick={() => onRemove(id)}
        className="text-white/80 hover:text-white font-bold text-lg leading-none"
        aria-label="Dismiss"
      >
        &times;
      </button>
    </div>
  );
};

export default Toast;