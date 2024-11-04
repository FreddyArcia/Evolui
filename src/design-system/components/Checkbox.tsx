import { useTheme } from '@Evolui/hooks'
import { forwardRef, useCallback, useMemo } from 'react'
import { View, Pressable, StyleSheet } from 'react-native'

import { Box } from './Box'
import { Icon } from './Icon'
import { Text } from './Text'
import { CheckboxProps } from './types'
import { themeColors } from '../config'

export const Checkbox = forwardRef<View, CheckboxProps>(
  (
    {
      disabled,
      value,
      onChange,
      checkboxText,
      size = 22,
      isError,
      isChecked,
      checkboxes,
      ...props
    },
    ref
  ) => {
    const handleValueChange = useCallback(() => {
      return checkboxes ? onChange(value) : onChange(!value)
    }, [onChange, value, checkboxes])

    


    return (
      <Pressable
        ref={ref}
        onPress={handleValueChange}
        hitSlop={{
          top: 5,
          left: 5,
          bottom: 5,
        }}
        style={styles.mainContainer}
        disabled={disabled}
      >
        <View style={styles.row}>
          <Box
            style={[
              styles.checkbox,
              {
                height: size,
                width: size,
              },
            ]}
            {...props}
          >
            {isChecked ? <Icon color={themeColors.black} name="check-line" size={18} /> : null}
          </Box>
          <Text>{checkboxText}</Text>
        </View>
      </Pressable>
    )
  }
)

const styles = StyleSheet.create({
  checkbox: {
    alignItems: 'center',
    borderRadius: 4,
    borderWidth: 1,
    justifyContent: 'center',
    marginRight: 8,
  },
  mainContainer: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  row: {
    alignItems: 'center',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
  },
})
