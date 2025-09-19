// client/components/VideoCard.tsx

import React from 'react';

interface Video {
  id: string;
  title: string;
  thumbnailUrl: string;
}

interface VideoCardProps {
  video: Video;
}

const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  return (
    <div className="video-card bg-white rounded-lg shadow-sm overflow-hidden">
      <img src={video.thumbnailUrl} alt={video.title} className="w-full h-48 object-cover" />
      <div className="p-2">
        <h4 className="text-sm font-medium">{video.title}</h4>
      </div>
    </div>
  );
};

export default VideoCard;
