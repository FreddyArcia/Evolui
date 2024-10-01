import React from 'react'
import { KeyboardTypeOptions, SafeAreaView, StyleSheet, TextInput } from 'react-native'

export const InputTextAtom = ({
  value,
  onChange,
  placeholder,
  keyboardType,
}: {
  value?: string
  placeholder?: string
  keyboardType?: KeyboardTypeOptions
  onChange: React.Dispatch<React.SetStateAction<string>>
}) => {

  return (
    <SafeAreaView>
      <TextInput
        style={styles.input}
        onChangeText={onChange}
        value={value}
        placeholder={placeholder}
        keyboardType={keyboardType}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  input: {
    height: 44,
    padding: 11,
    fontSize: 16,
  },
})
