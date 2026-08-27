import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Music } from 'lucide-react';

export default function Songs({ 
  onNext, 
  data, 
  currentTrackIndex, 
  isPlaying, 
  onPlayTrack,
  onTogglePlay
}) {
  return (
    <div className="flex flex-col items-center justify-center p-4 max-w-xl mx-auto w-full min-h-[75vh]">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full flex flex-col gap-6"
      >
        {/* Section Header */}
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold text-rose-dark mb-1">
            Songs That Remind Me of You
          </h2>
          <p className="font-serif text-sm md:text-base italic text-charcoal/60 font-semibold">
            "Beberapa lagu menjadi memori karena orang yang kita hubungkan dengannya."
          </p>
        </div>

        {/* Songs List */}
        <div className="flex flex-col gap-4 mt-4">
          {data.map((track, idx) => {
            const isCurrent = currentTrackIndex === idx;
            const isThisPlaying = isCurrent && isPlaying;

            return (
              <div 
                key={track.id}
                className={`flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl border transition-all duration-300 ${
                  isCurrent 
                    ? 'bg-rose-50/50 border-rose-light/50 shadow-sm ring-1 ring-rose-light/10' 
                    : 'bg-white border-rose-100 hover:bg-rose-50/10'
                }`}
              >
                {/* Album Cover Art */}
                <div className="relative w-20 h-20 flex-shrink-0">
                  <img 
                    src={track.cover} 
                    alt={track.title} 
                    className={`w-full h-full object-cover rounded-xl border border-rose-100 shadow-sm ${isThisPlaying ? 'animate-[spin_10s_linear_infinite]' : ''}`} 
                  />
                  <div className="absolute inset-0 bg-black/10 rounded-xl" />
                  <button
                    onClick={() => isCurrent ? onTogglePlay() : onPlayTrack(idx)}
                    className="absolute inset-0 flex items-center justify-center text-cream hover:scale-105 transition-all"
                  >
                    <div className="p-2.5 bg-rose-dark/80 rounded-full backdrop-blur-sm shadow-md">
                      {isThisPlaying ? <Pause size={16} /> : <Play size={16} />}
                    </div>
                  </button>
                </div>

                {/* Song Meta and Narrative Quote */}
                <div className="flex-1 text-center sm:text-left min-w-0">
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 mb-1">
                    <Music size={12} className="text-rose-light" />
                    <span className="text-[10px] text-charcoal/40 font-bold uppercase tracking-wider">Song track {idx + 1}</span>
                  </div>
                  
                  <h3 className="font-serif text-base font-bold text-charcoal truncate">{track.title}</h3>
                  <p className="text-xs text-charcoal/60 font-semibold mb-2">{track.artist}</p>
                  
                  <p className="text-xs text-rose-dark/95 font-serif italic border-l-2 border-rose-light/40 pl-2 py-0.5 mt-1 font-medium bg-rose-50/20 rounded mb-2">
                    "{track.quote}"
                  </p>

                  <p className="text-[11px] text-charcoal/70 font-sans font-medium leading-relaxed">
                    {track.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Proceed Button */}
        <div className="mt-6 text-center">
          <button
            onClick={onNext}
            className="px-6 py-2.5 rounded-full bg-rose-dark text-cream font-serif text-xs md:text-sm font-semibold hover:bg-rose-dark/95 transition-all shadow-md active:scale-95 border border-rose-dark"
          >
            Baca Pesan Kita →
          </button>
        </div>
      </motion.div>
    </div>
  );
}
