import { useState } from "react";
import { StoriesList } from "@/components/StoriesList";
import { StoryViewer } from "@/components/StoryViewer";
import { type Story } from "@/types/story";
import { images } from "@/utils/images";
import storiesData from "@/data/stories.json";

const MainScreenComponent = () => {
  const [stories, setStories] = useState<Story[]>(
    storiesData.map(story => ({
      ...story,
      user: {
        ...story.user,
        avatar: story.user.avatar as keyof typeof images,
      },
      image: story.image as keyof typeof images,
    }))
  );
  const [currentStoryIndex, setCurrentStoryIndex] = useState<number | null>(null);

  const handleStoryClick = (index: number) => {
    setCurrentStoryIndex(index);
  };

  const handleStoryClose = () => {
    setCurrentStoryIndex(null);
  };

  const handleStoryChange = (index: number) => {
    setCurrentStoryIndex(index);
    // Mark story as viewed
    setStories(prev => 
      prev.map((story, i) => 
        i === index ? { ...story, viewed: true } : story
      )
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile-first design */}
      <div className="max-w-md mx-auto bg-white min-h-screen">
        {/* Header */}
        <div className="p-4 border-b border-gray-100">
          <h1 className="text-xl font-semibold text-gray-900">Stories</h1>
        </div>

        {/* Stories List */}
        <StoriesList stories={stories} onStoryClick={handleStoryClick} />

        {/* Main Content Placeholder */}
        <div className="p-4 text-center text-gray-500">
          <p>Tap on a story above to view it</p>
          <div className="mt-4 space-y-2 text-sm">
            <p>• Tap left/right sides to navigate</p>
            <p>• Stories auto-advance after 5 seconds</p>
            <p>• Tap X to close story viewer</p>
          </div>
        </div>
      </div>

      {/* Story Viewer */}
      {currentStoryIndex !== null && (
        <StoryViewer
          stories={stories}
          currentIndex={currentStoryIndex}
          onClose={handleStoryClose}
          onStoryChange={handleStoryChange}
        />
      )}
    </div>
  );
};

export default MainScreenComponent;