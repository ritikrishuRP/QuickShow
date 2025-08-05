import React, { useState } from 'react'
import { dummyTrailers } from '../assets/assets'
import BlurCircle from './BlurCircle'
import { PlayCircleIcon } from 'lucide-react'

const TrailersSection = () => {
  const [currentTrailer, setCurrentTrailer] = useState(dummyTrailers[0])

  // Extract YouTube video ID from any YouTube link
  const getYouTubeId = (url) => {
    const regExp = /^.*(?:youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=)([^#\&\?]*).*/
    const match = url.match(regExp)
    return match && match[1].length === 11 ? match[1] : null
  }

  const currentId = getYouTubeId(currentTrailer.videoUrl)

  return (
    <div className='px-6 md:px-16 lg:px-24 xl:px-44 py-20 overflow-hidden'>
      {/* Section title */}
      <p className='text-gray-300 font-medium text-lg max-w-[960px] mx-auto'>
        Trailers
      </p>

      {/* Main video iframe */}
      <div className='relative mt-6'>
        <BlurCircle top='-100px' right='-100px' />
        <div 
  className='mx-auto max-w-3xl rounded-xl overflow-hidden shadow-lg shadow-black/40' 
  style={{ aspectRatio: '16/9' }}
>
  {currentId ? (
    <iframe
      width="100%"
      height="100%"
      src={`https://www.youtube.com/embed/${currentId}?controls=1&modestbranding=1&rel=0`}
      title="YouTube video player"
      frameBorder="0"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  ) : (
    <p className='text-red-400'>Invalid video URL</p>
  )}
</div>

      </div>

      {/* Thumbnails */}
      <div className='group grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-8 mt-8 max-w-3xl mx-auto'>
        {dummyTrailers.map((trailer) => (
          <div
            key={trailer.image}
            className='relative hover:-translate-y-1 transition duration-300 cursor-pointer'
            onClick={() => setCurrentTrailer(trailer)}
          >
            <img
              src={trailer.image}
              alt="trailer"
              className='rounded-lg w-full h-full object-cover brightness-75'
            />
            <PlayCircleIcon
              strokeWidth={1.6}
              className="absolute top-1/2 left-1/2 w-6 md:w-8 h-6 md:h-8 transform -translate-x-1/2 -translate-y-1/2"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default TrailersSection
