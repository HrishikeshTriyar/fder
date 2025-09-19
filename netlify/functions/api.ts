import serverless from "serverless-http";

import { createServer } from "../../server";

export const handler = serverless(createServer());


// client/api.ts

export interface Video {
  id: string;
  title: string;
  thumbnailUrl: string;
}

export interface Creator {
  name: string;
  avatarUrl: string;
  bio: string;
}

export interface CreatorVideosResponse {
  creator: Creator;
  videos: Video[];
}

export const fetchVideosByCreator = async (creatorId: string): Promise<CreatorVideosResponse> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        creator: {
          name: "Dr. Maya Patel",
          avatarUrl: "/images/dr-maya.jpg",
          bio: "Physics educator with 10+ years of teaching experience."
        },
        videos: [
          {
            id: "1",
            title: "Newton's Laws Explained",
            thumbnailUrl: "/images/video1.jpg"
          },
          {
            id: "2",
            title: "Gravity in 60 seconds",
            thumbnailUrl: "/images/video2.jpg"
          },
          {
            id: "3",
            title: "Motion & Forces Basics",
            thumbnailUrl: "/images/video3.jpg"
          }
        ]
      });
    }, 500);
  });
};
