import React, { useRef, useState } from 'react';
import { BOOKS } from '../constants';
import { Book as BookIcon, MoveHorizontal, Heart } from 'lucide-react';

const Bookshelf: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Scroll-fast
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section id="books" className="py-20 bg-[#f5f2eb] border-y border-gray-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
                <div className="flex items-center gap-2 text-energy-orange mb-2">
                    <BookIcon size={20} />
                    <span className="font-bold uppercase tracking-wider text-sm">My Library</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold font-sans text-scholar-ink">
                    The Scholar's Shelf
                </h2>
            </div>
            <div className="md:w-1/2 flex flex-col items-end">
                <p className="text-gray-600 font-serif italic text-right border-r-4 border-energy-orange pr-4 mb-4">
                    "I love books. They are the quietest and most constant of friends... and the most patient of teachers."
                </p>
                <div className="flex items-center gap-2 text-xs text-gray-400 font-sans">
                    <MoveHorizontal size={16} />
                    <span>Drag shelf to explore</span>
                </div>
            </div>
          </div>

        {/* Shelf Container */}
        <div className="relative mt-4 perspective-1000">
          
          {/* The Books Container (Draggable) */}
          {/* Added significantly more top padding (pt-40) so the tooltips that appear above books aren't clipped by the overflow container */}
          <div 
            ref={scrollRef}
            className={`flex items-end gap-8 px-12 pb-32 pt-40 overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing ${isDragging ? 'scale-[0.99]' : ''} transition-transform duration-200`}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            style={{ perspective: '1000px' }}
          >
            {BOOKS.map((book, idx) => (
              <div 
                key={idx}
                className="group relative flex-shrink-0 transition-all duration-300 hover:-translate-y-6 hover:z-50"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Book 3D Object */}
                <div className="relative w-32 md:w-40 aspect-[2/3] rounded-r-md shadow-2xl transform group-hover:rotate-y-[-10deg] transition-transform duration-300 origin-left bg-white">
                    {/* Spine (Left side) */}
                    <div className="absolute top-0 left-0 w-4 h-full bg-gray-800 rounded-l-sm transform -translate-x-full origin-right rotate-y-[90deg] brightness-75 z-10"></div>
                    
                    {/* Cover Image */}
                    <img 
                        src={book.coverUrl} 
                        alt={book.title} 
                        className="w-full h-full object-cover rounded-r-sm select-none"
                        loading="lazy"
                    />
                    
                    {/* Glossy overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-white/10 pointer-events-none rounded-r-sm"></div>

                    {/* Favorite Marker (Kafka) */}
                    {book.author.includes("Kafka") && (
                        <div className="absolute -top-3 -right-3 bg-red-500 text-white p-1.5 rounded-full shadow-lg animate-bounce z-20">
                            <Heart size={16} fill="currentColor" />
                        </div>
                    )}
                </div>

                {/* Shadow */}
                <div className="absolute -bottom-8 left-2 w-[90%] h-4 bg-black/20 blur-md rounded-[100%] group-hover:scale-110 group-hover:bg-black/30 transition-all duration-300"></div>

                {/* Tooltip/Info - MOVED TO TOP AND ENSURED VISIBILITY */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-56 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-[60] flex flex-col items-center mb-4 transform translate-y-2 group-hover:translate-y-0">
                    <div className="bg-scholar-ink/95 backdrop-blur text-white p-3 rounded-lg text-center shadow-xl border border-gray-600 relative">
                         {/* Triangle arrow pointing down */}
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-scholar-ink/95"></div>
                        
                        <p className="font-sans font-bold text-sm leading-tight mb-1">{book.title}</p>
                        <p className="font-serif italic text-xs text-gray-300">{book.author}</p>
                    </div>
                </div>
              </div>
            ))}
            
            {/* Empty space at end for scrolling feeling */}
            <div className="w-12 flex-shrink-0"></div>
          </div>
          
          {/* Wood Shelf Visuals */}
          <div className="absolute bottom-20 left-0 w-full h-6 bg-[#5d4037] rounded-sm shadow-lg z-10 pointer-events-none">
             <div className="w-full h-full bg-gradient-to-b from-black/20 to-transparent"></div>
          </div>
          <div className="absolute bottom-[60px] left-[2%] w-[96%] h-8 bg-[#3e2723] rounded-b-xl shadow-2xl -z-10 pointer-events-none transform perspective-1000 rotate-x-12"></div>
        </div>
      </div>
    </section>
  );
};

export default Bookshelf;