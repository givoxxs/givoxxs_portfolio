import React, { useState, useEffect, useRef } from 'react';
import { BIO, PROFILE_CARD } from '../constants';
import { BookOpen, GraduationCap, User, Heart, GripHorizontal } from 'lucide-react';

const HangingTag: React.FC = () => {
  // Initial position logic (Right side)
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const dragOffset = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Initialize position on client side to avoid SSR mismatch
    const initialX = window.innerWidth > 768 ? window.innerWidth - 300 : window.innerWidth - 280;
    setPosition({ x: initialX, y: -10 });
    setInitialized(true);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragOffset.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y
    };
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragOffset.current.x,
      y: e.clientY - dragOffset.current.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  if (!initialized) return null;

  return (
    <div 
        className="fixed z-50 cursor-move touch-none"
        style={{ left: position.x, top: position.y }}
        onMouseDown={handleMouseDown}
    >
      {/* The String */}
      <div className="h-24 w-0.5 bg-gray-400 mx-auto relative left-0 transition-[height] duration-300 ease-out"></div>
      
      {/* The Tag - Swinging Container */}
      <div className={`origin-top ${!isDragging ? 'animate-swing' : ''} hover:[animation-play-state:paused]`}>
        
        {/* The Card */}
        <div className="bg-white p-4 rounded-lg shadow-xl border border-gray-200 w-64 transform -rotate-1 relative select-none">
          
          {/* Grip indicator */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-gray-400 opacity-0 hover:opacity-100 transition-opacity">
             <GripHorizontal size={24} />
          </div>

          {/* Hole Punch */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-gray-800 rounded-full z-10 border-2 border-gray-300"></div>
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-0.5 h-6 bg-gray-400 -z-10"></div>

          {/* Header / Avatar */}
          <div className="flex items-center gap-3 mb-3 border-b border-gray-100 pb-2">
            <div className="w-12 h-12 rounded-full overflow-hidden shadow-inner border border-gray-100 flex-shrink-0">
                <img src={BIO.avatarUrl} alt="Profile" className="w-full h-full object-cover" />
            </div>
            <div>
                <h3 className="font-bold font-sans text-scholar-ink leading-tight text-sm">{BIO.name}</h3>
                <p className="text-xs text-gray-500 font-serif italic">{BIO.alias}</p>
            </div>
          </div>

          {/* Info Rows */}
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-gray-700">
                <User size={14} className="text-energy-orange" />
                <span className="font-semibold text-xs">Student</span>
                <span className="text-gray-500 text-[10px] ml-auto">{PROFILE_CARD.age}</span>
            </div>
            
            <div className="flex items-center gap-2 text-gray-700">
                <GraduationCap size={14} className="text-tech-blue" />
                <span className="text-[11px] font-medium truncate" title={PROFILE_CARD.school}>{PROFILE_CARD.school}</span>
            </div>

            <div className="flex items-center gap-2 text-gray-700">
                <Heart size={14} className="text-red-500" />
                <div className="flex flex-wrap gap-1">
                    {PROFILE_CARD.hobbies.map(h => (
                        <span key={h} className="text-[9px] px-1.5 py-0.5 bg-red-50 text-red-600 rounded-full">{h}</span>
                    ))}
                </div>
            </div>

            {/* Reading Status */}
            <div className="mt-3 pt-2 border-t border-dashed border-gray-200">
                <div className="flex items-center gap-1.5 text-gray-500 text-xs mb-1">
                    <BookOpen size={12} />
                    <span className="uppercase tracking-wider font-bold text-[10px]">Reading Now</span>
                </div>
                <div className="bg-orange-50 p-2 rounded border border-orange-100">
                    <p className="text-sm font-serif font-bold text-scholar-ink text-center leading-tight">
                        {PROFILE_CARD.currentRead}
                    </p>
                    <p className="text-[10px] text-center text-gray-500 mt-1">
                        — {PROFILE_CARD.favoriteAuthor}
                    </p>
                </div>
            </div>
          </div>

          {/* Decorative barcode */}
          <div className="mt-3 h-4 w-full opacity-20 bg-[url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAYAAAB/qH1jAAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAB3RJTUUH5wQJFxo0N6u7BgAAABl0RVh0Q29tbWVudABDcmVhdGVkIHdpdGggR0lNUFeBDhcAAAAVSURBVAjXY2BgYDBgYGD4z8DA8B8AAgQA/wsF5xIAAAAASUVORK5CYII=')] bg-repeat-x"></div>

        </div>
      </div>
    </div>
  );
};

export default HangingTag;