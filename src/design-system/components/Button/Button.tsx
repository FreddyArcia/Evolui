import { useColorScheme } from '@Evolui/contexts'
import {
  useMemo,
  memo,
  useCallback,
  forwardRef,
  ForwardRefExoticComponent,
  PropsWithoutRef,
  RefAttributes,
} from 'react'
import {
  Pressable,
  PressableProps,
  PressableStateCallbackType,
  StyleSheet,
  ViewStyle,
  TextStyle,
  StyleProp,
  View,
} from 'react-native'

import { buttonVariants, switchColor } from '../../config'
import { generateStyledComponent } from '../../utils'
import { Box } from '../Box'
import { Loader } from '../Loader'
import { Text } from '../Text'
import { StyledProps } from '../types'

export type ButtonProps = StyledProps &
  PressableProps & {
    title?: string
    variant?: ButtonVariant
    size?: 'sm' | 'md' | 'lg'
    loading?: boolean
    disabled?: boolean
    leftIcon?: JSX.Element
    rightIcon?: JSX.Element
    loaderElement?: JSX.Element
    textStyle?: StyleProp<TextStyle>
  }

const styles = StyleSheet.create({
  baseButton: {
    alignItems: 'center',
    borderRadius: 40,
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  baseText: {
    fontStyle: 'normal',
    fontWeight: '400',
    letterSpacing: 0,
    lineHeight: 21,
  },
})

const RawButton = memo(
  forwardRef<View, ButtonProps>(
    (
      {
        variant = 'Primary',
        size = 'md',
        loading,
        disabled,
        leftIcon,
        rightIcon,
        style,
        title,
        children,
        textStyle,
        ...props
      },
      ref
    ) => {
      const { colorScheme } = useColorScheme()
      
      const { pressedStyle, notPressedStyle, disabledStyle } = useMemo(
        () => buttonVariants(colorScheme, variant),
        [variant, colorScheme]
      )

      const pressedStyles = useMemo<ViewStyle>(
        () => ({
          backgroundColor: pressedStyle.backgroundColor,
          borderColor: pressedStyle.borderColor,
          borderWidth: pressedStyle.borderWidth,
        }),
        [colorScheme]
      )

      const pressedColorStyle = useMemo<TextStyle>(
        () => ({
          color: pressedStyle.color,
        }),
        [colorScheme, pressedStyle]
      )

      const notPressedStyles = useMemo<ViewStyle>(
        () => ({
          backgroundColor: notPressedStyle.backgroundColor,
          borderColor: notPressedStyle.borderColor,
          borderWidth: notPressedStyle.borderWidth,
        }),
        [colorScheme, notPressedStyle]
      )

      const notPressedColorStyle = useMemo<TextStyle>(
        () => ({
          color: notPressedStyle.color,
        }),
        [colorScheme, notPressedStyle]
      )

      const disabledStyles = useMemo<ViewStyle>(
        () => ({
          backgroundColor: disabledStyle.backgroundColor,
          borderColor: disabledStyle.borderColor,
          borderWidth: disabledStyle.borderWidth,
        }),
        [colorScheme, disabledStyle]
      )

      const disabledColorStyle = useMemo<TextStyle>(
        () => ({
          color: disabledStyle.color,
        }),
        [colorScheme, disabledStyle]
      )

      const buttonSizeStyle = useMemo<ViewStyle>(
        () => ({
          paddingHorizontal: size === 'sm' ? 16 : size === 'md' ? 16 : 16,
          minWidth: size === 'sm' ? 40 : size === 'md' ? 128 : 256,
        }),
        [size]
      )

      const pressableStyleFunction = useCallback(
        ({ pressed }: PressableStateCallbackType): StyleProp<ViewStyle> =>
          StyleSheet.flatten<ViewStyle>([
            styles.baseButton,
            pressed ? pressedStyles : notPressedStyles,
            disabled && disabledStyles,
            loading && disabledStyles,
            buttonSizeStyle,
            typeof style === 'function' ? style({ pressed }) : style,
          ]),
        [pressedStyles, notPressedStyles, loading, buttonSizeStyle, disabled, disabledStyles, style]
      )

      const pressableTextStyleFunction = useCallback(
        ({ pressed }: PressableStateCallbackType) =>
          StyleSheet.flatten([
            styles.baseText,
            pressed ? pressedColorStyle : notPressedColorStyle,
            disabled && disabledColorStyle,
            textStyle,
          ]),
        [pressedColorStyle, notPressedColorStyle, disabled, disabledColorStyle, textStyle]
      )

      const childrenElement = useCallback(
        (props: PressableStateCallbackType) => {
          if (loading) {
            return <Loader type="default" size={24} />
          }
          if (title) {
            return (
              <Text.BodyBold
                allowFontScaling={false}
                style={pressableTextStyleFunction(props)}
                textAlign="center"
              >
                {title}
              </Text.BodyBold>
            )
          }

          if (typeof children === 'string') {
            return (
              <Text.BodyBold
                allowFontScaling={false}
                style={pressableTextStyleFunction(props)}
                textAlign="center"
              >
                {children}
              </Text.BodyBold>
            )
          }
          return children
        },
        [children, loading, pressableTextStyleFunction, title]
      )

      return (
        <Pressable
          ref={ref}
          role="button"
          accessibilityRole="button"
          style={pressableStyleFunction}
          disabled={disabled}
          testID="baseButton"
          {...props}
        >
          {(props: PressableStateCallbackType) => (
            <>
              {leftIcon && <Box mr={8}>{leftIcon}</Box>}
              {childrenElement(props)}
              {rightIcon && <Box ml={8}>{rightIcon}</Box>}
            </>
          )}
        </Pressable>
      )
    }
  )
)
export type ButtonVariant = 'Primary' | 'Secondary' | 'Outline' | 'Ghost' | 'Link'
type ButtonComposition = ForwardRefExoticComponent<
  PropsWithoutRef<ButtonProps> & RefAttributes<View>
> & {
  [key in ButtonVariant]: ForwardRefExoticComponent<
    PropsWithoutRef<ButtonProps> & RefAttributes<View>
  >
}
const Button = generateStyledComponent<ButtonProps, typeof Pressable>(
  RawButton
) as ButtonComposition

const generateButtonVariant = (variant: ButtonVariant) =>
  forwardRef<View, ButtonProps>((props, ref) => <Button variant={variant} {...props} ref={ref} />)

Button.Primary = generateButtonVariant('Primary')
Button.Secondary = generateButtonVariant('Secondary')
Button.Outline = generateButtonVariant('Outline')
Button.Ghost = generateButtonVariant('Ghost')
Button.Link = generateButtonVariant('Link')

export { Button }
