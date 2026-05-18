'use client';

import { useEffect } from 'react';

type Props = {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
};

export default function Toast({ message, type, onClose }: Props) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed bottom-6 right-6 px-6 py-4 rounded-2xl shadow-lg text-sm font-medium z-50 transition-all ${
      type === 'success'
        ? 'bg-green-500/20 border border-green-500/30 text-green-400'
        : 'bg-red-500/20 border border-red-500/30 text-red-400'
    }`}>
      {message}
    </div>
  );
}