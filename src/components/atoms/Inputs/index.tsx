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
  autoFocus: boolean
}

export const TextInputAtom = ({
  value,
  onChange,
  placeholder,
  style,
  defaultValue,
  autoFocus,
}: Partial<ImputGeneralProps>) => {
  return (
    <SafeAreaView>
      <TextInput
        autoFocus={autoFocus}
        style={[styles.input, style]}
        onChangeText={onChange}
        value={value}
        defaultValue={defaultValue}
        placeholder={placeholder}
        keyboardType="default"
        placeholderTextColor="#91918E"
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
  autoFocus,
}: Partial<ImputGeneralProps>) => {
  return (
    <SafeAreaView>
      <TextInput
        autoFocus={autoFocus}
        style={[styles.input, style]}
        onChangeText={onChange}
        value={value}
        defaultValue={defaultValue}
        placeholder={placeholder}
        keyboardType="numeric"
        placeholderTextColor="#91918E"
      />
    </SafeAreaView>
  )
}

export const SearchInputAtom = ({
  value,
  onChange,
  placeholder,
  style,
  defaultValue,
  onSubmit,
  autoFocus,
}: Partial<ImputGeneralProps> & {
  onSubmit?: () => void
}) => {
  const handleSubmit = () => {
    if (value?.length! > 0) {
      onSubmit?.()
    }
  }
  return (
    <SafeAreaView>
      <TextInput
        autoFocus={autoFocus}
        style={[styles.input, style]}
        onChangeText={onChange}
        value={value}
        placeholder={placeholder}
        defaultValue={defaultValue}
        keyboardType="web-search"
        returnKeyType="search"
        onSubmitEditing={onSubmit}
        placeholderTextColor="#91918E"
      />
    </SafeAreaView>
  )
}

export const PasswordInputAtom = ({
  value,
  onChange,
  placeholder,
  style,
  defaultValue,
  autoFocus,
}: Partial<ImputGeneralProps>) => {
  return (
    <SafeAreaView>
      <TextInput
        autoFocus={autoFocus}
        style={[styles.input, style]}
        onChangeText={onChange}
        value={value}
        placeholder={placeholder}
        defaultValue={defaultValue}
        secureTextEntry={true} // Para ocultar el texto
        keyboardType="default"
        placeholderTextColor="#91918E"
      />
    </SafeAreaView>
  )
}

export const EmailInputAtom = ({
  value,
  onChange,
  placeholder,
  style,
  defaultValue,
  autoFocus,
}: Partial<ImputGeneralProps>) => {
  return (
    <SafeAreaView>
      <TextInput
        autoFocus={autoFocus}
        style={[styles.input, style]}
        onChangeText={onChange}
        value={value}
        placeholder={placeholder}
        defaultValue={defaultValue}
        keyboardType="email-address"
        placeholderTextColor="#91918E"
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  input: {
    height: 44,
    padding: 8,
    fontSize: 16,
    textAlign: 'left',
    width: '100%',
    flex: 1,
  },
})
