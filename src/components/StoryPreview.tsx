import { type Story } from "@/types/story";
import { images } from "@/utils/images";

interface StoryPreviewProps {
  story: Story;
  onClick: () => void;
}

export const StoryPreview = ({ story, onClick }: StoryPreviewProps) => {
  return (
    <div className="flex flex-col items-center space-y-2">
      <div
        className={`relative cursor-pointer transition-transform duration-200 hover:scale-105 ${
          !story.viewed
            ? "p-1 rounded-full bg-gradient-to-tr from-purple-500 via-pink-500 to-orange-500"
            : "p-1 rounded-full bg-gray-300"
        }`}
        onClick={onClick}
      >
        <div className="w-16 h-16 rounded-full border-2 border-white overflow-hidden bg-white">
          <img
            src={images[story.user.avatar]}
            alt={story.user.username}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <span className="text-xs text-gray-600 max-w-[4rem] truncate">
        {story.user.username}
      </span>
    </div>
  );
};