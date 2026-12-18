import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import digestionJson from '../data/digestion.json';
import { DigestionDataset, TabId } from '../types/digestion';
import { soundEngine } from '../utils/sound';

const dataset = digestionJson as DigestionDataset;

interface ClassroomContextValue {
  dataset: DigestionDataset;
  showCover: boolean;
  enterClassroom: (tab?: TabId) => void;
  returnToCover: () => void;
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  isMuted: boolean;
  toggleMute: () => void;
  showAnswersAndTP: boolean;
  toggleAnswersAndTP: () => void;
  isPlaying: boolean;
  togglePlay: () => void;
  isInputLocked: boolean;
  lockInputFor: (ms: number) => void;
  selectedOrganIndex: number | null;
  selectOrgan: (index: number | null) => void;
  isLengthModalOpen: boolean;
  setLengthModalOpen: (open: boolean) => void;
  resetVersion: number;
  resetCurrentModule: () => void;
}

const ClassroomContext = createContext<ClassroomContextValue | null>(null);

export const ClassroomProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [showCover, setShowCover] = useState(true);
  const [activeTab, setActiveTabState] = useState<TabId>('pre-test');
  const [isMuted, setIsMuted] = useState(true);
  const [showAnswersAndTP, setShowAnswersAndTP] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isInputLocked, setIsInputLocked] = useState(false);
  const [selectedOrganIndex, setSelectedOrganIndex] = useState<number | null>(
    null
  );
  const [isLengthModalOpen, setIsLengthModalOpen] = useState(false);
  const [resetVersion, setResetVersion] = useState(0);

  const lockTimerRef = useRef<number | null>(null);
  const playTimerRef = useRef<number | null>(null);

  const clearLockTimer = () => {
    if (lockTimerRef.current !== null) {
      window.clearTimeout(lockTimerRef.current);
      lockTimerRef.current = null;
    }
  };

  const lockInputFor = useCallback((ms: number) => {
    clearLockTimer();
    setIsInputLocked(true);
    lockTimerRef.current = window.setTimeout(() => {
      setIsInputLocked(false);
      lockTimerRef.current = null;
    }, ms);
  }, []);

  // Unlock Web Audio on first user interaction anywhere
  useEffect(() => {
    const handleFirstPointer = () => {
      soundEngine.unlock();
      window.removeEventListener('pointerdown', handleFirstPointer);
    };
    window.addEventListener('pointerdown', handleFirstPointer);
    return () => {
      window.removeEventListener('pointerdown', handleFirstPointer);
      clearLockTimer();
    };
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      if (!next) {
        soundEngine.playClick();
      }
      return next;
    });
  }, []);

  const toggleAnswersAndTP = useCallback(() => {
    if (isInputLocked) return;
    soundEngine.playClick();
    setShowAnswersAndTP((prev) => !prev);
  }, [isInputLocked]);

  const selectOrgan = useCallback(
    (index: number | null) => {
      if (isInputLocked) return;
      setIsPlaying(false);
      setSelectedOrganIndex(index);
      if (index !== null) {
        soundEngine.playOrganSelect(index + 1);
      } else {
        soundEngine.playClick();
      }
      lockInputFor(380);
    },
    [isInputLocked, lockInputFor]
  );

  const setActiveTab = useCallback(
    (tab: TabId) => {
      if (isInputLocked || tab === activeTab) return;
      setIsPlaying(false);
      setIsLengthModalOpen(false);
      soundEngine.playClick();
      setActiveTabState(tab);
      lockInputFor(250);
    },
    [activeTab, isInputLocked, lockInputFor]
  );

  const togglePlay = useCallback(() => {
    if (activeTab !== 'digestion-journey') {
      soundEngine.playClick();
      return;
    }
    if (isPlaying) {
      setIsPlaying(false);
      soundEngine.playClick();
      return;
    }
    setIsLengthModalOpen(false);
    setIsPlaying(true);
    setSelectedOrganIndex((prev) => {
      const next = prev === null || prev >= dataset.organs.length - 1 ? 0 : prev + 1;
      soundEngine.playOrganSelect(next + 1);
      return next;
    });
    lockInputFor(450);
  }, [activeTab, isPlaying, lockInputFor]);

  // Step-by-step auto playback loop for【3. 消化旅程】
  useEffect(() => {
    if (!isPlaying || activeTab !== 'digestion-journey') {
      if (playTimerRef.current !== null) {
        window.clearInterval(playTimerRef.current);
        playTimerRef.current = null;
      }
      return;
    }

    playTimerRef.current = window.setInterval(() => {
      setSelectedOrganIndex((prev) => {
        if (prev === null) {
          soundEngine.playOrganSelect(1);
          lockInputFor(450);
          return 0;
        }
        if (prev >= dataset.organs.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        const next = prev + 1;
        soundEngine.playOrganSelect(next + 1);
        lockInputFor(450);
        return next;
      });
    }, 3200);

    return () => {
      if (playTimerRef.current !== null) {
        window.clearInterval(playTimerRef.current);
        playTimerRef.current = null;
      }
    };
  }, [isPlaying, activeTab, lockInputFor]);

  const resetCurrentModule = useCallback(() => {
    setIsPlaying(false);
    clearLockTimer();
    setIsInputLocked(false);
    setIsLengthModalOpen(false);
    if (activeTab === 'digestion-journey') {
      setSelectedOrganIndex(null);
    }
    setResetVersion((v) => v + 1);
    soundEngine.playReset();
  }, [activeTab]);

  const enterClassroom = useCallback((tab: TabId = 'pre-test') => {
    soundEngine.unlock();
    soundEngine.playClick();
    setActiveTabState(tab);
    setShowCover(false);
  }, []);

  const returnToCover = useCallback(() => {
    if (isInputLocked) return;
    setIsPlaying(false);
    setIsLengthModalOpen(false);
    soundEngine.playClick();
    setShowCover(true);
  }, [isInputLocked]);

  return (
    <ClassroomContext.Provider
      value={{
        dataset,
        showCover,
        enterClassroom,
        returnToCover,
        activeTab,
        setActiveTab,
        isMuted,
        toggleMute,
        showAnswersAndTP,
        toggleAnswersAndTP,
        isPlaying,
        togglePlay,
        isInputLocked,
        lockInputFor,
        selectedOrganIndex,
        selectOrgan,
        isLengthModalOpen,
        setLengthModalOpen: (open: boolean) => {
          if (isInputLocked) return;
          if (open) soundEngine.playModalOpen();
          else soundEngine.playClick();
          setIsLengthModalOpen(open);
        },
        resetVersion,
        resetCurrentModule,
      }}
    >
      {children}
    </ClassroomContext.Provider>
  );
};

export function useClassroom() {
  const ctx = useContext(ClassroomContext);
  if (!ctx) {
    throw new Error('useClassroom must be used inside ClassroomProvider');
  }
  return ctx;
}
