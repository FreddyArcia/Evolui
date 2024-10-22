import React, { useState, useEffect, useRef } from 'react'
import { View, Image, ActivityIndicator, Text } from 'react-native'
import { ResizeMode, Video } from 'expo-av'
import { Absolute, addAlphaToColor, switchColor } from '@Evolui/design-system'
import { useColorScheme } from '@Evolui/contexts'

interface VideoPlayerProps {
  videoUri: string
  thumbnailUri: string
  isPlay?: boolean
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoUri, thumbnailUri, isPlay = false }) => {
  const { colorScheme } = useColorScheme()
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)
  const [isThumbnailLoaded, setIsThumbnailLoaded] = useState(false)
  const videoRef = useRef<Video>(null)

  // Auto play the video once it's visible
  useEffect(() => {
    if (isPlay && isVideoLoaded) {
      videoRef.current?.playAsync()
    }
  }, [isPlay, isVideoLoaded])

  return (
    <View style={{ width: '100%', height: '100%' }}>
      {/* Video Layer */}
      {isPlay && (
        <Absolute
          zIndex={2}
          style={{
            width: '100%',
            height: '100%',
          }}
          alignItems="center"
          justifyContent="center"
        >
          <Video
            ref={videoRef}
            source={{ uri: videoUri }}
            rate={1.0}
            volume={0}
            style={{ width: '100%', height: '100%' }}
            resizeMode={ResizeMode.COVER}
            shouldPlay={isPlay}
            isMuted={true}
            isLooping
            onLoad={() => setIsVideoLoaded(true)}
          />
        </Absolute>
      )}

      {/* Loading Spinner */}
      {/* {!isVideoLoaded && (
        <Absolute
          zIndex={1}
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: addAlphaToColor(switchColor(colorScheme, 'body_primary_bg'), 80),
          }}
          alignItems="center"
          justifyContent="center"
        >
          <ActivityIndicator size="large" color={switchColor(colorScheme, 'body_primary_text')} />
        </Absolute>
      )} */}

      {/* Thumbnail Layer */}
      {!isPlay && (
        <Image
          source={{ uri: thumbnailUri }}
          style={{ width: '100%', height: '100%' }}
          onLoad={() => setIsThumbnailLoaded(true)}
          blurRadius={isThumbnailLoaded ? 0 : 10} // Optional: Apply blur until loaded
        />
      )}

      {/* Fallback Spinner for Thumbnail */}
      {!isThumbnailLoaded && (
        <Absolute
          zIndex={1}
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: addAlphaToColor(switchColor(colorScheme, 'body_primary_bg'), 80),
          }}
          alignItems="center"
          justifyContent="center"
        >
          <ActivityIndicator size="large" color={switchColor(colorScheme, 'body_primary_text')} />
        </Absolute>
      )}
    </View>
  )
}

export default VideoPlayer
