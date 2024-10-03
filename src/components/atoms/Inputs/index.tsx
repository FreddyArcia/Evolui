import React from 'react'
import { SafeAreaView, StyleProp, StyleSheet, TextInput, TextStyle } from 'react-native'

interface ImputGeneralProps {
  variant: string
  fontSize: FontSizes
  value: string
  defaultValue: string
  placeholder: string
  textAlign: 'center' | 'left' | 'rigth'
  onChange: React.Dispatch<React.SetStateAction<string>>
  style: StyleProp<TextStyle>
}

export const TextInputAtom = ({
  value,
  onChange,
  placeholder,
  style,
  defaultValue,
}: Partial<ImputGeneralProps>) => {
  return (
    <SafeAreaView>
      <TextInput
        style={[styles.input, style]}
        onChangeText={onChange}
        value={value}
        defaultValue={defaultValue}
        placeholder={placeholder}
        keyboardType="default"
      />
    </SafeAreaView>
  )
}

export const NumericInputAtom = ({
  value,
  onChange,
  placeholder,
  style,
  defaultValue,
}: Partial<ImputGeneralProps>) => {
  return (
    <SafeAreaView>
      <TextInput
        style={[styles.input, style]}
        onChangeText={onChange}
        value={value}
        defaultValue={defaultValue}
        placeholder={placeholder}
        keyboardType="numeric"
      />
    </SafeAreaView>
  )
}

export const SearchInputAtom = ({
  value,
  onChange,
  placeholder,
  style,
  onSubmit,
}: Partial<ImputGeneralProps> & {
  onSubmit: () => void
}) => {
  return (
    <SafeAreaView>
      <TextInput
        style={[styles.input, style]}
        onChangeText={onChange}
        value={value}
        placeholder={placeholder}
        keyboardType="web-search"
        returnKeyType="search"
        onSubmitEditing={onSubmit}
      />
    </SafeAreaView>
  )
}

export const PasswordInputAtom = ({ value, onChange, placeholder }: Partial<ImputGeneralProps>) => {
  return (
    <SafeAreaView>
      <TextInput
        style={styles.input}
        onChangeText={onChange}
        value={value}
        placeholder={placeholder}
        secureTextEntry={true} // Para ocultar el texto
        keyboardType="default"
      />
    </SafeAreaView>
  )
}

export const EmailInputAtom = ({ value, onChange, placeholder }: Partial<ImputGeneralProps>) => {
  return (
    <SafeAreaView>
      <TextInput
        style={styles.input}
        onChangeText={onChange}
        value={value}
        placeholder={placeholder}
        keyboardType="email-address"
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  input: {
    height: 44,
    padding: 11,
    fontSize: 16,
    textAlign: 'left',
    width: '100%',
    flex: 1
  },
})
