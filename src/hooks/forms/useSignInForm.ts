import { SignInFormValues } from '@Evolui/types/authForms'
import { useAtom } from 'jotai'
import { useForm } from 'react-hook-form'
import { notify } from 'react-native-notificated'
import { UserCredential, signInWithEmailAndPassword } from 'firebase/auth'
import { auth, firestore } from '@Evolui/firebase/config'
import { doc, getDoc } from 'firebase/firestore'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { t } from 'i18next'
import { useCallback } from 'react'
import { useRouter } from 'expo-router'
import { logErrorToFirestore } from '@Evolui/utils/logError'

const defaultValues: SignInFormValues = {
  // TODO: Reset this values when building production app
  email: 'admin@evolui.com',
  password: 'Arepa.3000!',
  confirm: false,
}

export const useSignInForm = () => {
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)
  const { push } = useRouter()

  const navigateToHome = useCallback(() => push('home'), [push])

  const {
    control,
    formState: { errors },
    setFocus,
    handleSubmit,
  } = useForm<SignInFormValues>({
    mode: 'onTouched',
    defaultValues,
  })

  const onSubmit = async (data: SignInFormValues) => {
    try {
      const userCredential: UserCredential = await signInWithEmailAndPassword(
        auth,
        data.email,
        data.password
      )
      const user = userCredential.user
      const usersRef = doc(firestore, 'persons', user.uid)
      const personSnap = await getDoc(usersRef)
      const personData: any = personSnap.data()

      setAppStore({
        ...appStore,
        user: {
          is_signed_in: true,
          user_uuid: user.uid,
          email: data.email,
          person: { ...personData, uid: user.uid },
        },
      })
      navigateToHome()
    } catch (error: any) {
      logErrorToFirestore('[useSignInForm onSubmit]', error)
      notify('info', {
        params: { title: 'ERROR', description: t('form.invalid_mail_or_password') },
      })
      console.error('[', t('form.invalid_mail_or_password'), ']', error)
    }
  }

  return {
    submit: handleSubmit(onSubmit),
    control,
    errors,
    setFocus,
  }
}
