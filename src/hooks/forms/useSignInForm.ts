import { useAuthControllerLogin } from '@app/api/query/auth/auth'
import { setToken } from '@app/services'
import { isSignedInAtom } from '@app/store/auth'
import { SignInFormValues } from '@app/types/authForms'
import { hapticImpact } from '@app/utils'
import { useSetAtom } from 'jotai'
import { useForm } from 'react-hook-form'
import { notify } from 'react-native-notificated'

const defaultValues: SignInFormValues = {
  // TODO: Reset this values when building production app
  email: 'l.jeziorski+user@binarapps.com',
  password: 'Qwerty1!',
  confirm: false,
}

export const useSignInForm = () => {
  const setIsSignedIn = useSetAtom(isSignedInAtom)

  const { mutate: loginMutate, isLoading: isSubmitting } = useAuthControllerLogin<{
    message: string
  }>()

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
    console.log('[data]', data)
    // Errors are handled on UI side
    // if you want to stop this function with error just throw new Error.
    // Remember to pass readable error message for user, because this error will be displayed for him
    loginMutate(
      { data },
      // FIXME: add proper notification handling, generate some global config
      {
        onError: (e) => {
          notify('error', { params: { title: 'ERROR', description: e?.message } })
          hapticImpact()
        },
        onSuccess: async (response) => {
          await setToken(response.accessToken)
          setIsSignedIn(true)
        },
      }
    )
  }

  return {
    submit: handleSubmit(onSubmit),
    isSubmitting,
    control,
    errors,
    setFocus,
  }
}
