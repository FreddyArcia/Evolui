import React, { ReactNode } from 'react'
import { RectButton } from 'react-native-gesture-handler'
import { useColorScheme } from '@Evolui/contexts'
import { Text } from '@Evolui/design-system'
import { styles } from './styles'
import { ButtonAtomProps, ButtonVariants } from './type'
import { Pressable } from 'react-native'

export const ButtonAtom = ({
  style,
  styleText,
  children,
  variant,
  disabled,
  isFocus,
  onPress,
  onLongPressCallBack,
}: Partial<ButtonAtomProps>) => {
  const { colorScheme } = useColorScheme()

  const renderChildren = (child: ReactNode | string, variant: ButtonVariants = 'primary') => {
    if (typeof child === 'string') {
      return (
        <Text
          style={[
            styles(colorScheme).text,
            styles(colorScheme)[variant !== 'primary' ? 'text_secondary' : 'text_primary'],
            styleText,
          ]}
          numberOfLines={1}
          ellipsizeMode="tail"
        >
          {child}
        </Text>
      )
    }
    return child
  }
  
  const noTouchEffect = variant === 'ghost' || variant === 'link'

  return (
    <Pressable
      style={[
        styles(colorScheme).btnGeneralStyle,
        styles(colorScheme)[variant ?? 'primary'],
        isFocus ? styles(colorScheme).isFocus : {},
        disabled ? styles(colorScheme).disabled : {},
        style,
      ]}
      // enabled={!disabled}
      onPress={!disabled ? onPress : undefined}
      onLongPress={!disabled ? onLongPressCallBack : undefined}
      // rippleColor={noTouchEffect ? 'transparent' : undefined} //
    >
      {renderChildren(children, variant!)}
    </Pressable>
  )
}
