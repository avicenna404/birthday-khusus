import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Import data structures
import { memoryBook } from './data/content';
import { songsData } from './data/songs';
import { timelineData } from './data/timeline';

// Import layout components
import FloatingPetals from './components/FloatingPetals';
import Navigation from './components/Navigation';
import MusicPlayer from './components/MusicPlayer';

// Import chapter sections
import Opening from './sections/Opening';
import LateBirthday from './sections/LateBirthday';
import BirthdayCandle from './sections/BirthdayCandle';
import Reasons from './sections/Reasons';
import Songs from './sections/Songs';
import Quotes from './sections/Quotes';
import Plans from './sections/Plans';
import Future from './sections/Future';
import InnerThoughts from './sections/InnerThoughts';
import Letter from './sections/Letter';
import Ending from './sections/Ending';

export default function App() {
  const activeYear = memoryBook.currentChapter;
  const yearData = memoryBook.chapters[activeYear];
  const songList = songsData[activeYear];
  const timelineNodes = timelineData[activeYear];

  // Scrapbook progression state
  const [isOpen, setIsOpen] = useState(false);
  const [currentChapter, setCurrentChapter] = useState(1); // ranges 1 to 9 (internal chapters)
  const [chapterOneStep, setChapterOneStep] = useState(0); // 0 = Late explanation, 1 = Candle blowout

  // Global HTML5 Audio state
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);

  const audioRef = useRef(null);

  // Initialize and synchronize audio element
  useEffect(() => {
    audioRef.current = new Audio();
    
    const audio = audioRef.current;
    audio.volume = volume;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => setDuration(audio.duration || 0);
    const handleEnded = () => handleNextTrack();

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.pause();
    };
  }, []);

  // Sync audio source when track changes
  useEffect(() => {
    if (!audioRef.current || !songList || !songList[currentTrackIndex]) return;
    
    const wasPlaying = isPlaying;
    audioRef.current.src = songList[currentTrackIndex].url;
    audioRef.current.load();
    
    if (wasPlaying) {
      audioRef.current.play().catch(err => {
        console.warn("Audio playback interrupted/blocked on track change:", err);
        setIsPlaying(false);
      });
    } else {
      setCurrentTime(0);
    }
  }, [currentTrackIndex]);

  // Sync play/pause state
  useEffect(() => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.play().catch(err => {
        console.warn("Audio play blocked by browser policy:", err);
        setIsPlaying(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  // Sync volume state
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Audio actions
  const handleTogglePlay = () => {
    setIsPlaying(prev => !prev);
  };

  const handlePlayTrack = (index) => {
    setCurrentTrackIndex(index);
    setIsPlaying(true);
  };

  const handleNextTrack = () => {
    setCurrentTrackIndex(prev => (prev + 1) % songList.length);
  };

  const handlePrevTrack = () => {
    setCurrentTrackIndex(prev => (prev - 1 + songList.length) % songList.length);
  };

  const handleSeek = (time) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  // Chapter navigation controller
  const handleChapterChange = (targetChapter) => {
    // Intercept navigation requests to control pacing and progression
    
    // If going backwards from Ending (9) or Letter (8)
    if (targetChapter === 6) {
      if (currentChapter === 9) {
        setCurrentChapter(8); // Ending -> Letter
        return;
      }
      if (currentChapter === 8) {
        setCurrentChapter(7); // Letter -> InnerThoughts
        return;
      }
    }

    // Intercept Chapter 1 inner transitions
    if (currentChapter === 1 && chapterOneStep === 1 && targetChapter === 1) {
      setChapterOneStep(0); // Candle -> Late explanation
      return;
    }
    
    if (currentChapter === 1 && chapterOneStep === 0 && targetChapter === 2) {
      setChapterOneStep(1); // Late explanation -> Candle
      return;
    }

    if (targetChapter === 1) {
      setChapterOneStep(0);
    }

    setCurrentChapter(targetChapter);
  };

  const resetScrapbook = () => {
    setIsOpen(false);
    setCurrentChapter(1);
    setChapterOneStep(0);
    setIsPlaying(false);
    setCurrentTrackIndex(0);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
  };

  // Slide transition animation config
  const pageVariants = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 }
  };

  const renderContent = () => {
    switch (currentChapter) {
      case 1:
        if (chapterOneStep === 0) {
          return (
            <motion.div 
              key="late-birthday" 
              variants={pageVariants} 
              initial="initial" 
              animate="animate" 
              exit="exit" 
              transition={{ duration: 0.5 }}
              className="w-full"
            >
              <LateBirthday 
                data={yearData.lateBirthday} 
                onNext={() => setChapterOneStep(1)} 
              />
            </motion.div>
          );
        } else {
          return (
            <motion.div 
              key="candle-wish" 
              variants={pageVariants} 
              initial="initial" 
              animate="animate" 
              exit="exit" 
              transition={{ duration: 0.5 }}
              className="w-full"
            >
              <BirthdayCandle 
                data={yearData.candle} 
                onNext={() => setCurrentChapter(2)} 
              />
            </motion.div>
          );
        }
      case 2:
        return (
          <motion.div 
            key="reasons" 
            variants={pageVariants} 
            initial="initial" 
            animate="animate" 
            exit="exit" 
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <Reasons 
              data={yearData.reasons} 
              onNext={() => setCurrentChapter(3)} 
            />
          </motion.div>
        );
      case 3:
        return (
          <motion.div 
            key="songs" 
            variants={pageVariants} 
            initial="initial" 
            animate="animate" 
            exit="exit" 
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <Songs 
              data={songList} 
              currentTrackIndex={currentTrackIndex} 
              isPlaying={isPlaying} 
              onPlayTrack={handlePlayTrack} 
              onTogglePlay={handleTogglePlay} 
              onNext={() => setCurrentChapter(4)} 
            />
          </motion.div>
        );
      case 4:
        return (
          <motion.div 
            key="quotes" 
            variants={pageVariants} 
            initial="initial" 
            animate="animate" 
            exit="exit" 
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <Quotes 
              data={yearData.quotes} 
              onNext={() => setCurrentChapter(5)} 
            />
          </motion.div>
        );
      case 5:
        return (
          <motion.div 
            key="plans" 
            variants={pageVariants} 
            initial="initial" 
            animate="animate" 
            exit="exit" 
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <Plans 
              data={yearData.plans} 
              onNext={() => setCurrentChapter(6)} 
            />
          </motion.div>
        );
      case 6:
        return (
          <motion.div 
            key="future" 
            variants={pageVariants} 
            initial="initial" 
            animate="animate" 
            exit="exit" 
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <Future 
              data={timelineNodes} 
              onNext={() => setCurrentChapter(7)} 
            />
          </motion.div>
        );
      case 7:
        return (
          <motion.div 
            key="thoughts" 
            variants={pageVariants} 
            initial="initial" 
            animate="animate" 
            exit="exit" 
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <InnerThoughts 
              data={yearData.innerThoughts} 
              onNext={() => setCurrentChapter(8)} 
            />
          </motion.div>
        );
      case 8:
        return (
          <motion.div 
            key="letter" 
            variants={pageVariants} 
            initial="initial" 
            animate="animate" 
            exit="exit" 
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <Letter 
              data={yearData.letter} 
              onNext={() => setCurrentChapter(9)} 
            />
          </motion.div>
        );
      case 9:
        return (
          <motion.div 
            key="ending" 
            variants={pageVariants} 
            initial="initial" 
            animate="animate" 
            exit="exit" 
            transition={{ duration: 0.5 }}
            className="w-full"
          >
            <Ending 
              data={yearData.ending} 
              onReset={resetScrapbook} 
            />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-cream min-h-screen text-charcoal font-sans flex flex-col relative selection:bg-rose-100 selection:text-rose-dark">
      
      {/* Ambient background petals animation */}
      <FloatingPetals />

      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="opening-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full"
          >
            <Opening 
              data={yearData.opening} 
              onOpen={() => setIsOpen(true)} 
            />
          </motion.div>
        ) : (
          <motion.div
            key="scrapbook-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex-1 flex flex-col w-full"
          >
            {/* Header Navigation: active chapter display maxes at 7 */}
            <Navigation 
              currentChapter={Math.min(7, currentChapter)}
              totalChapters={7}
              onChapterChange={handleChapterChange}
            />

            {/* Main content slider with buffer spacings for floating header & footer player */}
            <main className="flex-grow flex items-center justify-center pt-24 pb-32 px-6 overflow-y-auto">
              <AnimatePresence mode="wait">
                {renderContent()}
              </AnimatePresence>
            </main>

            {/* Persistent bottom audio bar */}
            <MusicPlayer 
              currentTrack={songList[currentTrackIndex]}
              isPlaying={isPlaying}
              onTogglePlay={handleTogglePlay}
              onPrev={handlePrevTrack}
              onNext={handleNextTrack}
              currentTime={currentTime}
              duration={duration}
              onSeek={handleSeek}
              volume={volume}
              onVolumeChange={setVolume}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
