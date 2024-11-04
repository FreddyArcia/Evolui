import { useTheme } from '@Evolui/hooks'
import React from 'react'
import { StyleSheet, View } from 'react-native'

import { Text } from './Text'
import { FormLabelProps } from './types'
import { themeColors } from '../config'

export const FormLabel = ({ label, isRequired, labelStyle }: FormLabelProps) => {

  const stylesForRequired =
    labelStyle &&
    Object.fromEntries(
      Object.entries(labelStyle).map(([key, value]) =>
        key === 'color' ? [key, 'red'] : [key, value]
      )
    )

  return (
    <View style={[styles.wrapper, { ...(label && styles.wrapperWithLabel) }]}>
      {label && (
        <Text style={[labelStyle, { color: labelStyle?.color || themeColors.gray[100] }]}>
          {label}
          {isRequired && (
            <Text style={[stylesForRequired, { color: themeColors.gray[100] }]}>*</Text>
          )}
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  wrapper: {
    display: 'flex',
    flexDirection: 'row',
  },
  wrapperWithLabel: {
    marginBottom: 8,
    marginTop: 4,
  },
})
