import React, { useState, useEffect } from 'react';
import { Wind, Play, Pause, RotateCcw } from 'lucide-react';

const Meditation = () => {
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(300);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="p-6 max-w-7xl mx-auto flex flex-col items-center">
      <header className="mb-12 text-center w-full">
        <h1 className="text-3xl font-bold text-gray-900">Mindfulness & Breathing</h1>
        <p className="text-gray-600 mt-2">Take a moment for yourself.</p>
      </header>

      <div className="relative flex items-center justify-center w-full max-w-md aspect-square mb-12">
        {/* Breathing Bubble Background */}
        <div className={`absolute inset-0 breathing-bubble ${isActive ? 'block' : 'hidden opacity-0'}`}></div>
        
        {/* Timer */}
        <div className="relative z-10 text-center">
          <Wind className="w-16 h-16 text-teal-500 mx-auto mb-4" />
          <div className="text-6xl font-bold text-gray-900 mb-2">{formatTime(timeLeft)}</div>
          <p className="text-lg font-medium text-teal-600 uppercase tracking-widest">
            {isActive ? 'Inhale... Exhale...' : 'Ready to start?'}
          </p>
        </div>
      </div>

      <div className="flex gap-4">
        <button 
          onClick={toggleTimer}
          className="bg-teal-500 text-white px-10 py-4 rounded-3xl font-bold text-xl flex items-center space-x-3 hover:bg-teal-600 shadow-lg transition-all active:scale-95"
        >
          {isActive ? <Pause className="fill-current" /> : <Play className="fill-current" />}
          <span>{isActive ? 'Pause' : 'Start'}</span>
        </button>
        <button 
          onClick={resetTimer}
          className="bg-white text-gray-400 p-4 rounded-3xl border border-gray-100 hover:text-teal-500 hover:border-teal-200 transition-all"
        >
          <RotateCcw />
        </button>
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        <div className="bg-white p-6 rounded-3xl border border-gray-100">
          <h3 className="font-bold text-lg mb-2">Guided Breathing</h3>
          <p className="text-gray-500">Box breathing technique for stress relief. 4s inhale, 4s hold, 4s exhale, 4s hold.</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100">
          <h3 className="font-bold text-lg mb-2">Deep Meditation</h3>
          <p className="text-gray-500">A calming soundscape to help you focus and find inner peace.</p>
        </div>
      </div>
    </div>
  );
};

export default Meditation;
