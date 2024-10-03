import { EmailInputAtom, NumericInputAtom, PasswordInputAtom, SearchInputAtom, TextInputAtom } from '@Evolui/components/atoms/Inputs'
import React from 'react'

export const Input = (props: any) => {
  // Retorna Input.text por defecto
  return <TextInputAtom {...props} />
}

// Agregar las variantes de input como propiedades del componente `Input`
Input.text = TextInputAtom
Input.number = NumericInputAtom
Input.search = SearchInputAtom
Input.password = PasswordInputAtom
Input.email = EmailInputAtom

export default Input
