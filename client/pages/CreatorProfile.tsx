import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { fetchVideosByCreator } from '../api/videos';
import VideoCard from '../components/VideoCard';

interface Video {
  id: string;
  title: string;
  thumbnailUrl: string;
}

interface Creator {
  name: string;
  avatarUrl: string;
  bio: string;
}

const CreatorProfile: React.FC = () => {
  const { creatorId } = useParams<{ creatorId: string }>();
  const [videos, setVideos] = useState<Video[]>([]);
  const [creatorInfo, setCreatorInfo] = useState<Creator>({
    name: "Loading...",
    avatarUrl: "",
    bio: "Educational content creator",
  });

  useEffect(() => {
    if (!creatorId) return;

    fetchVideosByCreator(creatorId).then((data) => {
      setVideos(data.videos);
      setCreatorInfo({
        name: data.creator.name,
        avatarUrl: data.creator.avatarUrl,
        bio: data.creator.bio,
      });
    });
  }, [creatorId]);

  return (
    <div className="creator-profile container mx-auto p-4">
      <div className="flex items-center space-x-4 mb-6">
        <img src={creatorInfo.avatarUrl} alt="Avatar" className="w-20 h-20 rounded-full object-cover" />
        <div>
          <h2 className="text-xl font-bold">{creatorInfo.name}</h2>
          <p className="text-gray-600">{creatorInfo.bio}</p>
        </div>
      </div>

      <h3 className="text-lg font-semibold mb-4">Videos</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {videos.length > 0 ? (
          videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))
        ) : (
          <p>No videos uploaded yet.</p>
        )}
      </div>
    </div>
  );
};

export default CreatorProfile;
