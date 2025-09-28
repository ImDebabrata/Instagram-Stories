import { useEffect, useCallback, useState } from "react";
import { X } from "lucide-react";
import { type StoryViewerProps } from "@/types/story";
import { StoryProgress } from "./StoryProgress";
import { images } from "@/utils/images";



const PROGRESS_DURATION = 5000;

export const StoryViewer = ({
  stories,
  currentIndex,
  onClose,
  onStoryChange
}: StoryViewerProps) => {
  const [progressKey, setProgressKey] = useState(0);
  const currentStory = stories[currentIndex];
  const [progressPercentage, setProgressPercentage] = useState(0);

  const nextStory = useCallback(() => {
    if (currentIndex < stories.length - 1) {
      onStoryChange(currentIndex + 1);
      setProgressKey(prev => prev + 1);
    } else {
      onClose();
    }
  }, [currentIndex, stories.length, onStoryChange, onClose]);

  const prevStory = useCallback(() => {
    if (currentIndex > 0) {
      onStoryChange(currentIndex - 1);
      setProgressKey(prev => prev + 1);
    }
  }, [currentIndex, onStoryChange]);

  useEffect(() => {
    setProgressPercentage(0);
    const start = Date.now();
    const interval = setInterval(()=>{
        const elapsed = Date.now() - start;
        const percentage = Math.min((elapsed / PROGRESS_DURATION) * 100, 100);
        setProgressPercentage(percentage);

        if(elapsed >= PROGRESS_DURATION){
            clearInterval(interval);
            nextStory();
        }
    }, 100);

    return () => clearInterval(interval);
  }, [nextStory, progressKey]);

  const handleTap = (e: React.TouchEvent | React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const tapPosition = (x - rect.left) / rect.width;

    if (tapPosition < 0.5) {
      prevStory();
    } else {
      nextStory();
    }
  };

  if (!currentStory) return null;

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col animate-story-scale">
      {/* Progress bars */}
      <div className="flex space-x-1 p-4">
        {stories.map((_, index) => (
          <StoryProgress
            key={`${index}-${progressKey}`}
            isActive={index === currentIndex}
            isCompleted={index < currentIndex}
            percentage={index === currentIndex ? progressPercentage : 0}
          />
        ))}
      </div>

      {/* Header */}
      <div className="flex items-center justify-between p-4 absolute top-4 left-0 right-0 z-10">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20">
            <img
              src={images[currentStory.user.avatar]}
              alt={currentStory.user.username}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-white font-medium text-sm">
            {currentStory.user.username}
          </span>
        </div>
        <button
          onClick={onClose}
          className="text-white hover:text-white/80 transition-colors"
        >
          <X size={24} />
        </button>
      </div>

      {/* Story content */}
      <div
        className="flex-1 relative bg-black cursor-pointer"
        onTouchStart={handleTap}
        onClick={handleTap}
      >
        <img
          src={images[currentStory.image]}
          alt="Story"
          className="w-full h-full object-contain"
        />
        
        {/* Invisible tap zones for better UX indication */}
        <div className="absolute inset-0 flex">
          <div className="w-1/2 h-full" />
          <div className="w-1/2 h-full" />
        </div>
      </div>
    </div>
  );
};