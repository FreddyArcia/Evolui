import React from 'react'
import { ButtonAtom } from '../../button'
import { Icon, Text, switchColor } from '@Evolui/design-system'
import { styles } from '../styles'
import { useColorScheme } from '@Evolui/contexts'
import { Animated } from 'react-native'

interface RenderLeftActionsProps {
  onLeftAction?: () => void
  progress: Animated.AnimatedInterpolation<string | number>
  dragX: Animated.AnimatedInterpolation<string | number>
}

export const RenderLeftActions: React.FC<RenderLeftActionsProps> = ({
  onLeftAction,
  progress,
  dragX,
}) => {
  const { colorScheme } = useColorScheme()

  const scale = progress.interpolate({
    inputRange: [0, 100],
    extrapolateRight: 'clamp',
    extrapolateLeft: 'clamp',
    outputRange: [0, 100],
    extrapolate: 'extend',
  })

  return (
    <Animated.View
      style={[
        styles(colorScheme).leftAction,
        { transform: [{ scale }], width: onLeftAction ? 80 : 0 },
      ]}
    >
      <ButtonAtom
        style={styles(colorScheme).actionButton}
        onPress={onLeftAction}
        variant="ghost"
      >
        <Text style={styles(colorScheme).actionText}>
          <Icon
            name="settings-5-fill"
            size={24}
            color={switchColor(colorScheme, 'btn_primary_text')}
          />
        </Text>
      </ButtonAtom>
    </Animated.View>
  )
}
