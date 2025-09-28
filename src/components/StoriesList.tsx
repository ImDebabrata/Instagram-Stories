import { type Story } from "@/types/story";
import { StoryPreview } from "./StoryPreview";

interface StoriesListProps {
  stories: Story[];
  onStoryClick: (index: number) => void;
}

export const StoriesList = ({ stories, onStoryClick }: StoriesListProps) => {
  return (
    <div className="w-full bg-white border-b border-gray-200">
      <div className="flex space-x-4 p-4 overflow-x-auto scrollbar-hide">
        {stories.map((story, index) => (
          <div key={story.id} className="flex-shrink-0">
            <StoryPreview
              story={story}
              onClick={() => onStoryClick(index)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};