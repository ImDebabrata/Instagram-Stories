import { type ImageKey } from "@/utils/images";

export interface Story {
  id: string;
  user: {
    username: string;
    avatar: ImageKey;
  };
  image: ImageKey;
  viewed: boolean;
}

export interface StoryViewerProps {
  stories: Story[];
  currentIndex: number;
  onClose: () => void;
  onStoryChange: (index: number) => void;
}

export interface StoryProgressProps {
  isActive: boolean;
  isCompleted: boolean;
  percentage: number;
}