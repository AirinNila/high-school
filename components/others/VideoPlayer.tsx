import React, { useState, useEffect } from 'react'

interface VideoPlayerProps {
  url: string
  title: string
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ url, title }) => {
  const [isLoading, setIsLoading] = useState(true)
  const isYouTubeVideo = url.includes('youtube.com') || url.includes('youtu.be')

  useEffect(() => {
    setIsLoading(true)
  }, [url])

  const handleLoad = () => {
    setIsLoading(false)
  }

  return (
    <div className="relative w-full h-full bg-gray-100">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
        </div>
      )}
      {isYouTubeVideo ? (
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${url.split('v=')[1] || url.split('/').pop()}`}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          onLoad={handleLoad}
          style={{ display: isLoading ? 'none' : 'block' }}
        ></iframe>
      ) : (
        <video 
          controls 
          className="w-full h-full" 
          onLoadedData={handleLoad}
          style={{ display: isLoading ? 'none' : 'block' }}
        >
          <source src={url} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      )}
    </div>
  )
}

export default VideoPlayer