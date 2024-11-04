import React from 'react'
import Animated, { SharedValue, useAnimatedStyle } from 'react-native-reanimated'
import { useColorScheme } from '@Evolui/contexts'
import { ButtonAtom } from '../../button'
import { Icon, Text, switchColor } from '@Evolui/design-system'
import { styles as externalStyles } from '../styles'

interface RenderRightActionsProps {
  actionWidth: Readonly<SharedValue<number>>
  onRightAction?: () => void
}

export const RenderRightActions = ({ actionWidth, onRightAction }: RenderRightActionsProps) => {
  const { colorScheme } = useColorScheme()

  const animatedStyle = useAnimatedStyle(() => ({
    width: actionWidth.value,
  }))

  return (
    <Animated.View style={[externalStyles(colorScheme).rightActionContainer, animatedStyle]}>
      {onRightAction && (
        <ButtonAtom
          variant="ghost"
          style={externalStyles(colorScheme).actionButton}
          onPress={onRightAction}
        >
          <Text style={[externalStyles(colorScheme).actionText]}>
            <Icon
              name="delete-bin-fill"
              size={25}
              color={switchColor(colorScheme, 'btn_primary_text')}
            />
          </Text>
        </ButtonAtom>
      )}
    </Animated.View>
  )
}
