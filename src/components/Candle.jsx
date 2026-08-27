import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Wind, Sparkles } from 'lucide-react';

export default function Candle({ onExtinguish, candleData }) {
  const [isLit, setIsLit] = useState(true);
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState(false);
  const [volume, setVolume] = useState(0);
  
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const dataArrayRef = useRef(null);
  const sourceRef = useRef(null);
  const animationFrameRef = useRef(null);
  const streamRef = useRef(null);

  const startMic = async () => {
    if (micActive) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioContextRef.current = new AudioContextClass();
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 256;
      
      sourceRef.current = audioContextRef.current.createMediaStreamSource(stream);
      sourceRef.current.connect(analyserRef.current);
      
      const bufferLength = analyserRef.current.frequencyBinCount;
      dataArrayRef.current = new Uint8Array(bufferLength);
      
      setMicActive(true);
      setMicError(false);
    } catch (err) {
      console.warn("Microphone access denied or unavailable:", err);
      setMicError(true);
      setMicActive(false);
    }
  };

  useEffect(() => {
    if (micActive && isLit) {
      const checkBlow = () => {
        if (!analyserRef.current || !dataArrayRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArrayRef.current);
        
        let sum = 0;
        for (let i = 0; i < dataArrayRef.current.length; i++) {
          sum += dataArrayRef.current[i];
        }
        const average = sum / dataArrayRef.current.length;
        setVolume(average);

        // If the volume exceeds blowing threshold (e.g. 50 out of 255)
        if (average > 50) {
          extinguishCandle();
        } else {
          animationFrameRef.current = requestAnimationFrame(checkBlow);
        }
      };
      animationFrameRef.current = requestAnimationFrame(checkBlow);
    }
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [micActive, isLit]);

  const cleanupMic = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (sourceRef.current) {
      sourceRef.current.disconnect();
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close();
    }
    setMicActive(false);
  };

  useEffect(() => {
    return () => cleanupMic();
  }, []);

  const extinguishCandle = () => {
    setIsLit(false);
    cleanupMic();
    if (onExtinguish) {
      onExtinguish();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 text-center max-w-md mx-auto">
      {/* SVG Birthday Cake and Candle */}
      <div 
        onClick={isLit ? extinguishCandle : null} 
        className={`relative w-64 h-64 cursor-pointer flex items-center justify-center select-none group`}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
          {/* Cake Stand */}
          <ellipse cx="100" cy="155" rx="75" ry="12" fill="#E8DCD1" />
          <path d="M70,155 L75,175 L125,175 L130,155 Z" fill="#D3C2B3" />
          
          {/* Cake Base */}
          <path d="M45,115 C45,130 155,130 155,115 L155,150 C155,160 45,160 45,150 Z" fill="#FFF0F3" />
          <ellipse cx="100" cy="115" rx="55" ry="12" fill="#FFCCD5" />
          
          {/* Frosting Drips */}
          <path d="M45,115 
                   C45,123 55,125 60,118 
                   C65,125 75,127 80,118 
                   C85,126 95,128 100,118
                   C105,127 115,129 120,118
                   C125,126 135,128 140,118
                   C145,125 155,123 155,115
                   L155,120
                   C155,130 45,130 45,120 Z" fill="#C97C89" />
          
          {/* Candle Stand / Base */}
          <rect x="97" y="70" width="6" height="35" rx="2" fill="#A44A5E" />
          {/* Candle Stripes */}
          <path d="M97,75 L103,78 M97,85 L103,88 M97,95 L103,98" stroke="#FFFDF9" strokeWidth="2" />
          
          {/* Candle Wick */}
          <line x1="100" y1="70" x2="100" y2="64" stroke="#2B2D42" strokeWidth="1.5" />
          
          {/* Flame & Glow Animation */}
          <AnimatePresence>
            {isLit ? (
              <g>
                {/* Flame Outer Glow */}
                <motion.circle 
                  cx="100" 
                  cy="50" 
                  r="16" 
                  fill="#FFA500" 
                  opacity="0.25"
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                />
                {/* Outer Flame */}
                <motion.path 
                  d="M100,32 C103,42 108,46 108,52 C108,56 104,60 100,60 C96,60 92,56 92,52 C92,46 97,42 100,32 Z" 
                  fill="#FF8C00"
                  animate={{ 
                    scaleY: [1, 1.1, 0.9, 1],
                    skewX: [0, 2, -2, 0],
                  }}
                  transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
                />
                {/* Inner Flame */}
                <motion.path 
                  d="M100,38 C102,45 105,48 105,52 C105,55 103,57 100,57 C97,57 95,55 95,52 C95,48 98,45 100,38 Z" 
                  fill="#FFD700"
                  animate={{ scale: [1, 1.05, 0.95, 1] }}
                  transition={{ repeat: Infinity, duration: 0.5, ease: "easeInOut" }}
                />
              </g>
            ) : (
              /* Smoke Trail on blowout */
              <motion.path 
                d="M100,60 Q98,45 102,30 T98,10" 
                fill="none" 
                stroke="#A3A3A3" 
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.8 }}
                animate={{ pathLength: 1, opacity: 0, y: -20 }}
                transition={{ duration: 1.8, ease: "easeOut" }}
              />
            )}
          </AnimatePresence>
        </svg>

        {isLit && (
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.02] rounded-full transition-colors flex items-center justify-center">
            <span className="hidden group-hover:block bg-charcoal/80 text-cream text-xs px-2 py-1 rounded shadow-md pointer-events-none">
              Click to Extinguish
            </span>
          </div>
        )}
      </div>

      <p className="font-serif text-lg md:text-xl text-rose-dark italic font-semibold mt-2">
        "{isLit ? candleData.subtitle : candleData.afterExtinguish}"
      </p>

      {isLit && (
        <div className="mt-6 flex flex-col items-center gap-3 w-full">
          <p className="text-xs text-charcoal/60 font-medium max-w-[280px]">
            {candleData.wishPrompt}
          </p>

          <div className="flex gap-2">
            {!micActive ? (
              <button 
                onClick={startMic}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-rose-light text-rose-dark bg-rose-light/10 text-xs font-semibold hover:bg-rose-light/20 transition-all shadow-sm"
              >
                <Mic size={14} /> Use Mic to Blow 🎙️
              </button>
            ) : (
              <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-green-200 text-green-700 bg-green-50 text-xs font-semibold animate-pulse shadow-sm">
                <Wind size={14} className="animate-spin" /> Listening... blow now!
              </div>
            )}
            
            <button 
              onClick={extinguishCandle}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-rose-dark text-cream text-xs font-semibold hover:bg-rose-dark/90 transition-all shadow-sm"
            >
              Click to blow 🕯️
            </button>
          </div>
          
          {micActive && (
            <div className="w-32 bg-gray-200 h-1 rounded-full overflow-hidden mt-1">
              <div 
                className="bg-rose-dark h-full transition-all duration-75" 
                style={{ width: `${Math.min(100, (volume / 50) * 100)}%` }}
              />
            </div>
          )}

          {micError && (
            <p className="text-[10px] text-rose-dark/80 italic mt-1">
              Mic blocked/unavailable, you can just click the button or tap the cake!
            </p>
          )}
        </div>
      )}
    </div>
  );
}
