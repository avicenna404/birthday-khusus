import React, { useEffect, useRef } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';

export default function MusicPlayer({ 
  currentTrack, 
  isPlaying, 
  onTogglePlay, 
  onPrev, 
  onNext, 
  currentTime, 
  duration, 
  onSeek,
  volume,
  onVolumeChange
}) {
  const canvasRef = useRef(null);

  // Animate the aesthetic waveform visualizer on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let phase = 0;
    
    // Set display sizes
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    // Target wave amplitudes that transition smoothly
    let currentAmplitude1 = 0;
    let currentAmplitude2 = 0;
    let currentAmplitude3 = 0;

    const render = () => {
      ctx.clearRect(0, 0, rect.width, rect.height);

      // Smooth amplitude transition (lerp)
      const targetAmp1 = isPlaying ? 10 : 0.5;
      const targetAmp2 = isPlaying ? 7 : 0.2;
      const targetAmp3 = isPlaying ? 4 : 0.1;

      currentAmplitude1 += (targetAmp1 - currentAmplitude1) * 0.1;
      currentAmplitude2 += (targetAmp2 - currentAmplitude2) * 0.1;
      currentAmplitude3 += (targetAmp3 - currentAmplitude3) * 0.1;

      phase += isPlaying ? 0.05 : 0.005;

      const waves = [
        { amplitude: currentAmplitude1, frequency: 0.02, speed: 1, color: 'rgba(201, 124, 137, 0.3)' }, // Rose Light
        { amplitude: currentAmplitude2, frequency: 0.035, speed: -0.8, color: 'rgba(164, 74, 94, 0.4)' }, // Rose Dark
        { amplitude: currentAmplitude3, frequency: 0.05, speed: 0.6, color: 'rgba(255, 204, 213, 0.6)' }  // Blush Pink
      ];

      waves.forEach(wave => {
        ctx.beginPath();
        ctx.strokeStyle = wave.color;
        ctx.lineWidth = 1.5;
        
        for (let x = 0; x < rect.width; x++) {
          // Centered horizontal axis
          const y = rect.height / 2 + Math.sin(x * wave.frequency + phase * wave.speed) * wave.amplitude;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    // Handle canvas resize
    const handleResize = () => {
      const newRect = canvas.getBoundingClientRect();
      canvas.width = newRect.width * dpr;
      canvas.height = newRect.height * dpr;
      ctx.scale(dpr, dpr);
    };
    
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isPlaying]);

  // Format time utility (seconds to MM:SS)
  const formatTime = (secs) => {
    if (isNaN(secs)) return "00:00";
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleProgressChange = (e) => {
    onSeek(parseFloat(e.target.value));
  };

  if (!currentTrack) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pt-1 pointer-events-none select-none">
      <div className="max-w-2xl mx-auto bg-white/75 backdrop-blur-md border border-rose-100 rounded-2xl shadow-lg p-3 flex flex-col gap-2 pointer-events-auto transition-all duration-300">
        
        {/* Top line: Track info + Controls + Canvas visualizer */}
        <div className="flex items-center justify-between gap-3">
          
          {/* Song info */}
          <div className="flex items-center gap-3 w-1/3 min-w-0">
            <img 
              src={currentTrack.cover} 
              alt={currentTrack.title} 
              className={`w-10 h-10 rounded-lg object-cover border border-rose-100 shadow-sm flex-shrink-0 ${isPlaying ? 'animate-[spin_8s_linear_infinite]' : ''}`} 
            />
            <div className="min-w-0">
              <h4 className="font-serif text-sm font-bold text-charcoal truncate">{currentTrack.title}</h4>
              <p className="text-[10px] text-charcoal/60 truncate font-semibold">{currentTrack.artist}</p>
            </div>
          </div>

          {/* Canvas wave visualizer */}
          <div className="flex-1 h-8 relative hidden md:block">
            <canvas ref={canvasRef} className="w-full h-full" />
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-2 w-1/3">
            <button 
              onClick={onPrev}
              className="p-1.5 text-charcoal/60 hover:text-rose-dark hover:bg-rose-50 rounded-full transition-all"
              title="Previous Song"
            >
              <SkipBack size={16} />
            </button>
            <button 
              onClick={onTogglePlay}
              className="p-2 bg-rose-dark text-cream hover:bg-rose-dark/95 rounded-full transition-all shadow-md active:scale-95"
              title={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <button 
              onClick={onNext}
              className="p-1.5 text-charcoal/60 hover:text-rose-dark hover:bg-rose-50 rounded-full transition-all"
              title="Next Song"
            >
              <SkipForward size={16} />
            </button>

            {/* Volume controller */}
            <div className="flex items-center gap-1 ml-2 group/volume relative">
              <button
                onClick={() => onVolumeChange(volume === 0 ? 0.8 : 0)}
                className="p-1.5 text-charcoal/60 hover:text-rose-dark rounded-full transition-all"
              >
                {volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
              <input 
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                className="w-16 h-1 bg-rose-100 rounded-lg appearance-none cursor-pointer accent-rose-dark hidden sm:block"
              />
            </div>
          </div>

        </div>

        {/* Bottom line: Seek bar + timers */}
        <div className="flex items-center gap-2 w-full text-[10px] text-charcoal/50 font-mono font-semibold">
          <span>{formatTime(currentTime)}</span>
          <input 
            type="range"
            min="0"
            max={duration || 100}
            value={currentTime}
            onChange={handleProgressChange}
            className="flex-1 h-1 bg-rose-50 rounded-lg appearance-none cursor-pointer accent-rose-dark"
          />
          <span>{formatTime(duration)}</span>
        </div>

      </div>
    </div>
  );
}
