import {
  FormErrorMessage,
  FormLabel,
  Box,
  Touchable,
  Text,
  TouchableRef,
  Icon,
} from '@Evolui/design-system/components'
import { forwardRef, useCallback, useMemo } from 'react'

import { FieldRadioProps } from './types'
import { useColorScheme } from '@Evolui/contexts'
import { switchColor } from '@Evolui/design-system'

export const Radio = forwardRef<TouchableRef, FieldRadioProps>(
  (
    {
      isRequired,
      value,
      radioOptions,
      errorMessage,
      isError,
      onChange,
      label,
      labelStyle,
      isDisabled,
    },
    ref
  ) => {
    const { colorScheme } = useColorScheme()

    const borderColor: ColorNames = useMemo(
      () =>
        isError
          ? 'border.error'
          : isDisabled
            ? 'border.disabled'
            : switchColor(colorScheme, 'btn_primary_border'),
      [isError, isDisabled]
    )

    const renderRadioButtons = useMemo(
      () =>
        radioOptions?.map((item: string, index: number) => {
          return (
            <Touchable ref={ref} key={index} onPress={() => onChange(item)}>
              <Box flexDirection='row'>
                <Box
                  alignItems="center"
                  borderRadius={50}
                  borderWidth={1}
                  height={20}
                  width={20}
                  justifyContent="center"
                  borderColor={borderColor}
                >
                  {item === value ? (
                    <Box
                      borderRadius={50}
                      height={'100%'}
                      width={'100%'}
                      alignItems="center"
                      justifyContent="center"
                      bg={switchColor(colorScheme, 'btn_primary_bg')}
                    >
                      <Icon
                        name="check-fill"
                        size={19}
                        color={switchColor(colorScheme, 'btn_primary_text')}
                      />
                    </Box>
                  ) : null}
                </Box>
                <Text.Body ml={8} mt={-1} style={{ flexShrink: 1, flexWrap: 'wrap' }}>
                  {item}
                </Text.Body>
              </Box>
            </Touchable>
          )
        }),
      [radioOptions, value, borderColor, onChange, ref]
    )

    return (
      <Box width="100%" mb={2}>
        <FormLabel label={label} isRequired={isRequired} labelStyle={labelStyle} />
        {renderRadioButtons}
        <FormErrorMessage errorMessage={errorMessage} />
      </Box>
    )
  }
)
