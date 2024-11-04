import {
  FormErrorMessage,
  FormLabel,
  InputOld as BaseInput,
  Box,
} from '@Evolui/design-system/components'
import { forwardRef, useCallback, useImperativeHandle, useRef, useMemo } from 'react'
import { NativeSyntheticEvent, Pressable, TextInput, TextInputFocusEventData } from 'react-native'

import type { FieldInputProps } from './types'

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

export const InputOld = forwardRef<Partial<TextInput>, FieldInputProps>(
  (
    {
      isRequired,
      isInvalid,
      label,
      helperText,
      errorMessage,
      onFocus,
      onBlur,
      labelStyle,
      ...props
    },
    ref
  ) => {
    const _inputRef = useRef<TextInput>(null)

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

    const handleFocus = useCallback(() => {
      onFocus?.()
      _inputRef?.current?.focus()
    }, [onFocus])

    const handleBlur = useCallback(
      (e?: NativeSyntheticEvent<TextInputFocusEventData>) => {
        onBlur && e && onBlur(e)
        _inputRef.current?.blur()
      },
      [onBlur]
    )

    useImperativeHandle(
      ref,
      () => ({
        focus: handleFocus,
        blur: handleBlur,
        ..._inputRef.current,
      }),
      [handleBlur, handleFocus]
    )

    return (
      <Box {...layoutProps} width="100%" p={8}>
        <Pressable onPress={handleFocus}>
          <FormLabel label={label} isRequired={isRequired} labelStyle={labelStyle} />
          <BaseInput
            isInvalid={isInvalid || Boolean(errorMessage)}
            {...inputProps}
            ref={_inputRef}
          />
          <FormErrorMessage errorMessage={errorMessage} />
        </Pressable>
      </Box>
    )
  }
)
