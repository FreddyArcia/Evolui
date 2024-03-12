// import { useAuthControllerLogin } from '@Evolui/api/query/auth/auth'
// import { setToken } from '@Evolui/services'
import { isSignedInAtom } from '@Evolui/store/auth'
import { SignInFormValues } from '@Evolui/types/authForms'
// import { hapticImpact } from '@Evolui/utils'
import { useAtom } from 'jotai'
import { useForm } from 'react-hook-form'
// import { notify } from 'react-native-notificated'

const defaultValues: SignInFormValues = {
  // TODO: Reset this values when building production app
  email: 'l.jeziorski+user@binarapps.com',
  password: 'Qwerty1!',
  confirm: false,
}

export const useSignInForm = () => {
  const [isSignedIn, setIsSignedIn] = useAtom(isSignedInAtom)

  // const { mutate: loginMutate, isLoading: isSubmitting } = useAuthControllerLogin<{
  //   message: string
  // }>()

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
    console.log('[onSubmit data]', data)
    setIsSignedIn(true)

    // Errors are handled on UI side
    // if you want to stop this function with error just throw new Error.
    // Remember to pass readable error message for user, because this error will be displayed for him
    // loginMutate(
    //   { data },
    //   {
    //     onError: (e) => {
    //       console.log('[onSubmit onError e]', e)

    //       notify('error', { params: { title: 'ERROR', description: e?.message } })
    //       hapticImpact()
    //     },
    //     onSuccess: (response) => {
    //       console.log('[onSubmit onSuccess response]', response)
    //       const result = response.accessToken
    //       setToken(result)
    //         .then(() => {
    //           console.log('[onSubmit onSuccess setToken result]', result)
    //           setIsSignedIn(true)
    //         })
    //         .catch((error) => {
    //           console.error('Error setting token:', error)
    //         })
    //     },
    //   }
    // )
  }

  return {
    submit: handleSubmit(onSubmit),
    isSignedIn,
    control,
    errors,
    setFocus,
  }
}
