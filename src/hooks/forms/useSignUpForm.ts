import { createPerson } from '@Evolui/api/firestore/persons'
import { AuthRegisterLoginDto } from '@Evolui/api/types'
import { auth } from '@Evolui/firebase/config'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { useAtom } from 'jotai'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'


const defaultValues: AuthRegisterLoginDto = {
  email: 'admin@evolui.com',
  password: 'Arepa.3000!',
  first_name: 'Freddy',
  last_name: 'Arcia',
  // FIXME: hardcoded locale
  locale: 'pt-PT',
  accepted_terms: true,
  accepted_privacy_policy: true,
}

export const useSignUpForm = () => {
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)

  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { t } = useTranslation()

  const {
    control,
    formState: { errors },
    handleSubmit,
    setError: setFormError,
    setFocus,
  } = useForm<AuthRegisterLoginDto>({
    mode: 'onTouched',
    defaultValues,
  })
  const onSubmit = async (data: AuthRegisterLoginDto) => {
    if (data.email && data.password) {
      createUserWithEmailAndPassword(auth, data.email, data.password).then((responseUser) => {
        console.log('[createUserWithEmailAndPassword]', data, responseUser)
        const user_data = {
          ...data,
        }
        console.log('[PREV] [onSubmit]', user_data)
        createPerson(user_data, responseUser.user.uid).then((response) => {
          if (response) {
            console.log('[response] [onSubmit]', response)
            setAppStore({
              ...appStore,
              user: {
                user_uuid: responseUser.user.uid,
                email: responseUser.user.email!,
                is_signed_in: true,
                person: { ...data, },
              },
            })
          }
        })
      })
    }
  }

  return {
    control,
    error,
    errors,
    isRegisterLoading: isSubmitting,
    setFocus,
    setIsSubmitting,
    register: handleSubmit(onSubmit),
  }
}
