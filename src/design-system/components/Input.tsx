import {
  useSecurePassword,
  useRef,
  useTheme,
  useState,
  useCallback,
  useImperativeHandle,
  useMemo,
} from '@Evolui/hooks'
import { convertEmToNumber, getColorValue, getFontWeight } from '@Evolui/utils'
import { forwardRef } from 'react'
import {
  NativeSyntheticEvent,
  Platform,
  TextInput,
  TextInputFocusEventData,
  TextStyle,
} from 'react-native'

import { Box } from './Box'
import { Icon } from './Icon'
import { Touchable } from './Touchables/Touchable'
import type { InputProps } from './types'
import { generateStyleSheet, generateStyledSystem } from '../utils'
import { addAlphaToColor, switchColor } from '../config'
import { useColorScheme } from '@Evolui/contexts'

const layoutPropsKeys = [
  'm',
  'margin',
  'mt',
  'marginTop',
  'mr',
  'marginRight',
  'mb',
  'marginBottom',
  'ml',
  'marginLeft',
  'mx',
  'my',
  'p',
  'padding',
  'pt',
  'paddingTop',
  'pr',
  'paddingRight',
  'pb',
  'paddingBottom',
  'pl',
  'paddingLeft',
  'px',
  'py',
]

const StyledInput = forwardRef<TextInput, InputProps>((props, ref) => {
  const { colors, fontSizes, fontWeights, fonts, lineHeights } = useTheme()

  const fontSize = fontSizes[props.fontSize ?? 'sm']
  const fontWeight = fontWeights[props.fontWeight ?? 'normal']
  const fontFamily = fonts[props.fontFamily ?? 'regular']

  const lineHeightStyle = useMemo<TextStyle>(
    () => ({
      lineHeight: props.lineHeight
        ? convertEmToNumber(lineHeights[props.lineHeight], fontSize)
        : undefined,
    }),
    [lineHeights, props.lineHeight, fontSize]
  )

  const textAlignmentStyle = useMemo<TextStyle>(
    () => ({
      textAlign: props.textAlign,
    }),
    [props.textAlign]
  )

  const textTransformStyle = useMemo<TextStyle>(
    () => ({
      textTransform:
        props.capitalize || props.textTransform === 'capitalize'
          ? 'capitalize'
          : props.lowercase || props.textTransform === 'lowercase'
            ? 'lowercase'
            : props.uppercase || props.textTransform === 'uppercase'
              ? 'uppercase'
              : 'none',
    }),
    [props.capitalize, props.lowercase, props.uppercase, props.textTransform]
  )

  const textDecorationStyle = useMemo<TextStyle>(
    () => ({
      textDecorationLine:
        props.underline || props.textDecoration === 'underline'
          ? 'underline'
          : props.strikeThrough || props.textDecoration === 'line-through'
            ? 'line-through'
            : undefined,
    }),
    [props.underline, props.strikeThrough, props.textDecoration]
  )

  const fontWeightStyle = useMemo<TextStyle>(
    () => ({
      fontWeight: (props.bold && 'bold') || (fontWeight && getFontWeight(fontWeight)),
    }),
    [fontWeight, props.bold]
  )

  const fontFamilyStyle = useMemo<TextStyle>(
    () => ({
      fontFamily,
    }),
    [fontFamily]
  )

  const fontSizeStyle = useMemo<TextStyle>(
    () => ({
      fontSize,
    }),
    [fontSize]
  )

  const inputTextStyle = useMemo<TextStyle>(
    () =>
      generateStyleSheet<TextStyle>([
        props.bold && { fontWeight: '500' },
        props.italic && { fontStyle: 'italic' },
        fontFamilyStyle,
        fontSizeStyle,
        fontWeightStyle,
        textDecorationStyle,
        textTransformStyle,
        textAlignmentStyle,
        lineHeightStyle,
      ]),
    [
      fontFamilyStyle,
      fontSizeStyle,
      fontWeightStyle,
      lineHeightStyle,
      props.bold,
      props.italic,
      textAlignmentStyle,
      textDecorationStyle,
      textTransformStyle,
    ]
  )
  const style = generateStyledSystem(props, colors)

  return <TextInput {...props} style={[inputTextStyle, style, props.style]} ref={ref} />
})

export const InputOld = forwardRef<TextInput, InputProps>(
  (
    {
      isDisabled,
      isInvalid,
      secureTextIconName,
      secureTextIconColor,
      onFocus,
      onBlur,
      lineHeight,
      secureTextIconSize = 24,
      ...props
    },
    ref
  ) => {
    const { colorScheme } = useColorScheme()

    const [isFocused, setIsFocused] = useState(false)
    const _inputRef = useRef<TextInput>(null)
    const { securePassword, toggleSecurePassword, iconName } = useSecurePassword(props.type)

    const layoutProps = useMemo(
      () =>
        Object.fromEntries(Object.entries(props).filter(([key]) => layoutPropsKeys.includes(key))),
      [props]
    )
    const inputProps = useMemo(
      () =>
        Object.fromEntries(Object.entries(props).filter(([key]) => !layoutPropsKeys.includes(key))),
      [props]
    )

    const handleFocus = useCallback(
      (e?: NativeSyntheticEvent<TextInputFocusEventData>) => {
        if (isDisabled) return
        _inputRef.current?.focus()
        setIsFocused(true)
        if (onFocus && e) onFocus(e)
      },
      [isDisabled, onFocus]
    )

    const handleBlur = useCallback(
      (e?: NativeSyntheticEvent<TextInputFocusEventData>) => {
        _inputRef.current?.blur()
        setIsFocused(false)
        if (onBlur && e) onBlur(e)
      },
      [setIsFocused, onBlur]
    )

    useImperativeHandle(
      ref,
      () =>
        ({
          focus: () => handleFocus(),
          blur: () => handleBlur(),
          ..._inputRef.current,
        }) as unknown as TextInput,
      [handleBlur, handleFocus]
    )

    return (
      <Box
        p={8}
        flexDirection="row"
        alignItems="center"
        overflow="hidden"
        borderRadius={8}
        borderWidth={1}
        borderColor={switchColor(colorScheme, 'field_primary_border')}
        backgroundColor={switchColor(colorScheme, 'field_primary_bg')}
        {...layoutProps}
      >
        <StyledInput
          ref={_inputRef}
          autoCapitalize="none"
          {...Platform.select({
            default: { editable: !isDisabled },
            web: { disabled: isDisabled },
          })}
          flex={1}
          fontFamily="regular"
          fontSize="md"
          fontWeight="bold"
          height="100%"
          placeholderTextColor={switchColor(colorScheme, 'field_primary_text')}
          color={switchColor(colorScheme, 'body_primary_text')}
          px={8}
          py={5}
          secureTextEntry={securePassword}
          width="100%"
          {...inputProps}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
        {props.type === 'password' ? (
          <Touchable mr={2} onPress={toggleSecurePassword}>
            <Icon
              name={secureTextIconName || iconName}
              color={secureTextIconColor || 'icon.fg.brand'}
              size={secureTextIconSize}
            />
          </Touchable>
        ) : (
          props.rightElement
        )}
      </Box>
    )
  }
)
