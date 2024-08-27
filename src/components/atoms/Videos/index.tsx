import React from 'react'
import { View, Image, ActivityIndicator, Text } from 'react-native'
import { ResizeMode, Video } from 'expo-av'
import { Absolute, addAlphaToColor, switchColor } from '@Evolui/design-system'
import { useColorScheme } from '@Evolui/contexts'

interface VideoPlayerProps {
  videoUri: string
  thumbnailUri: string
  isPlay?: boolean
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoUri, thumbnailUri, isPlay }) => {
  const { colorScheme } = useColorScheme()

  return (
    <View style={{ width: '100%', height: '100%' }}>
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
          source={{ uri: videoUri }}
          rate={1.0}
          volume={0}
          style={{ width: '100%', height: '100%' }}
          resizeMode={ResizeMode.COVER}
          shouldPlay={isPlay ?? true}
          isMuted={true}
          isLooping
        />
      </Absolute>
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
      <Image source={{ uri: thumbnailUri }} style={{ width: '100%', height: '100%' }} />
    </View>
  )
}

export default VideoPlayer
