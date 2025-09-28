import { type StoryProgressProps } from "@/types/story";

export const StoryProgress = ({ isActive, isCompleted, percentage }: StoryProgressProps) => {
    return (
        <div className="flex-1 h-0.5 bg-white/30 rounded-full overflow-hidden">
            <div
                className={`h-full ${
                    isCompleted ? "w-full bg-white" : isActive ? "bg-white animate-progress-fill" : "w-0 bg-transparent"
                }`}
                style={{
                    width: isActive ? percentage :'auto',
                }}
            />
        </div>
    );
};
