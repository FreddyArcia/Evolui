import { useTheme } from '@Evolui/hooks'
import React from 'react'
import { StyleSheet, Text } from 'react-native'
import { themeColors } from '../config'

export const FormErrorMessage = ({ errorMessage }: { errorMessage?: string }) => {
  return (
    errorMessage && (
      <Text style={[styles.text, { color: themeColors.gray[100]}]}>{errorMessage}</Text>
    )
  )
}

const styles = StyleSheet.create({
  text: {
    marginTop: 8,
  },
})
