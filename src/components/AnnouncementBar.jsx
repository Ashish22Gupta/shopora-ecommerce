import { useEffect, useState } from 'react';
import Icon from './Icon';

const MESSAGES = [
  { icon: 'celebration', text: 'Use code', code: 'SAVE10', suffix: 'for 10% off your order' },
  { icon: 'local_shipping', text: 'Use code', code: 'FREESHIP', suffix: 'for free shipping' },
  { icon: 'sell', text: 'Use code', code: 'FLAT50', suffix: 'to get $50 off orders over $100' },
];

const AnnouncementBar = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % MESSAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const m = MESSAGES[index];

  return (
    <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white text-center text-xs sm:text-sm py-2 px-4 transition-all">
      <span className="font-medium">
        <Icon name={m.icon} size={16} className="mr-1" filled/>
        {m.text}{' '}
        <span className="font-mono font-bold bg-white/20 px-2 py-0.5 rounded tracking-wider">
          {m.code}
        </span>{' '}
        {m.suffix}
      </span>
    </div>
  );
};

export default AnnouncementBar;