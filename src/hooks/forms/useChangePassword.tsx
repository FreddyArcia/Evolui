import { useForm } from 'react-hook-form'
import { auth } from '@Evolui/firebase/config'
import { updatePassword } from 'firebase/auth'
import { notify } from 'react-native-notificated'
import { logErrorToFirestore } from '@Evolui/utils/logError'

// Define el tipo para los valores del formulario
interface ChangePasswordFormValues {
  newPassword: string
  confirmPassword: string
}

export const useChangePassword = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    setFocus,
  } = useForm<ChangePasswordFormValues>({
    mode: 'onTouched',
    // Considera definir valores por defecto si son necesarios
    defaultValues: {
      newPassword: '',
      confirmPassword: '',
    },
  })

  const onSubmit = async (data: ChangePasswordFormValues) => {
    if (data.newPassword !== data.confirmPassword) {
      notify('info', { params: { title: 'ERROR', description: 'Passwords do not match.' } })
      return
    }

    try {
      const user = auth.currentUser
      if (user) {
        await updatePassword(user, data.newPassword)
        notify('success', {
          params: { title: 'SUCCESS', description: 'Password updated successfully.' },
        })
      }
    } catch (error: any) {
      logErrorToFirestore('[useChangePassword onSubmit]', error)
      notify('info', { params: { title: 'ERROR', description: error.message } })
    }
  }

  return {
    submit: handleSubmit(onSubmit),
    control,
    errors,
    setFocus,
  }
}
