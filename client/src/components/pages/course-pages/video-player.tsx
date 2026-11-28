import React, { useRef, useState, useEffect } from "react";
import videojs from "video.js";
import "video.js/dist/video-js.css";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import CONFIG_KEYS from "../../../config";
import END_POINTS from "../../../constants/endpoints";

interface VideoPlayerProps {
  videoKey: string | null;
  isCoursePurchased: boolean | null;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({
  videoKey,
  isCoursePurchased,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);
  const [resolvedUrl, setResolvedUrl] = useState<string | null>(null);
  const { courseId } = useParams();
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/courses/${courseId}`);
  };

  useEffect(() => {
    let isCancelled = false;
    if (!isCoursePurchased || !videoKey) {
      setResolvedUrl(null);
      return;
    }

    if (videoKey.startsWith("http://") || videoKey.startsWith("https://")) {
      setResolvedUrl(videoKey);
      return;
    }

    const fetchStreamUrl = async () => {
      try {
        const res = await axios.get(
          `${CONFIG_KEYS.API_BASE_URL}/${END_POINTS.STREAM_VIDEO}/${encodeURIComponent(
            videoKey
          )}`
        );
        if (!isCancelled) {
          setResolvedUrl(res.data?.data || null);
        }
      } catch {
        if (!isCancelled) {
          setResolvedUrl(null);
        }
      }
    };

    fetchStreamUrl();
    return () => {
      isCancelled = true;
    };
  }, [videoKey, isCoursePurchased]);

  useEffect(() => {
    if (!isCoursePurchased || !resolvedUrl || !containerRef.current) {
      return;
    }

    const videoEl = document.createElement("video");
    videoEl.className = "video-js vjs-default-skin h-full w-full";
    containerRef.current.innerHTML = "";
    containerRef.current.appendChild(videoEl);

    const player = videojs(videoEl, {
      controls: true,
      fluid: false,
      sources: [
        {
          src: resolvedUrl,
          type: "video/mp4",
        },
      ],
    });
    playerRef.current = player;

    return () => {
      if (playerRef.current) {
        playerRef.current.dispose();
        playerRef.current = null;
      }
    };
  }, [resolvedUrl, isCoursePurchased]);

  if (!isCoursePurchased) {
    return (
      <div className='relative h-full bg-gray-900 text-white flex items-center justify-center'>
        <div className='text-center p-6'>
          <h2 className='text-2xl font-semibold mt-4'>This video is locked</h2>
          <p className='text-lg text-gray-300 mt-2'>
            Please purchase the course to unlock the content
          </p>
          <div className='flex items-center justify-center mt-4'>
            <button
              type='button'
              onClick={handleClick}
              className='bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-md'
            >
              Purchase Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <div ref={containerRef} className='relative h-full w-full' />;
};

export default VideoPlayer;
