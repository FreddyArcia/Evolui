import { AuthRegisterLoginDto } from '@Evolui/api/types'
import { auth, firestore } from '@Evolui/firebase/config'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { hapticImpact } from '@Evolui/utils'
import { handleFormError } from '@Evolui/utils/handleFormErrors'
import { isError } from '@tanstack/react-query'
import { UserCredential, createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import { useAtom } from 'jotai'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { notify } from 'react-native-notificated'

const defaultValues: AuthRegisterLoginDto = {
  email: 'admin@evolui.com',
  password: 'Arepa.3000!',
  firstName: 'Freddy',
  lastName: 'Arcia',
  // FIXME: hardcoded locale
  locale: 'pt-PT',
  termsAccepted: true,
  privacyPolicyAccepted: true,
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
    try {
      setIsSubmitting(true)
      setError('')

      const createUser: UserCredential = await createUserWithEmailAndPassword(
        auth,
        data.email,
        data.password
      )

      const user_data = {
        is_signed_in: true,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        locale: data.locale,
        termsAccepted: data.termsAccepted,
        privacyPolicyAccepted: data.privacyPolicyAccepted,
      }

      setAppStore({
        ...appStore,
        user: { ...appStore?.user, uid: createUser.user.uid, ...user_data },
      })

      const usersRef = doc(firestore, 'persons', createUser.user.uid)
      await setDoc(usersRef, user_data)
      notify('success', {
        params: {
          style: { multiline: 100 },
          title: 'SUCCESS',
          description: t('sign_up_screen.created_new_account', { userEmail: data.email }),
        },
      })
    } catch (error: any) {
      if (isError(error)) {
        setError(error.message)
      } else {
        setError('useSignUpForm onSubmit unexpected')
      }
      handleFormError<keyof AuthRegisterLoginDto>(
        error as keyof AuthRegisterLoginDto,
        ({ field, description }) => {
          setFormError(field as keyof AuthRegisterLoginDto, { message: description })
        }
      )
      hapticImpact()
      notify('info', { params: { title: 'ERROR', description: error.message } })
    } finally {
      setIsSubmitting(false)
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
