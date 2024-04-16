import { useForm } from 'react-hook-form'
import { UpdatePerson } from '@Evolui/api/types/updatePerson'
import { useAtom } from 'jotai'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useCallback, useState } from 'react'
import { updatePerson } from '@Evolui/api/firestore/persons'
import { useAuth } from '../auth/useAuth'
import useInternetConnection from '../useInternetConnection'
import { useRouter } from 'expo-router'

export const useUpdatePerson = (userId: string) => {
  const { push } = useRouter()
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)
  const { user, loading } = useAuth()
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isConnected = useInternetConnection()
  const navigateToEditProfile = useCallback(() => push('profile'), [push])


  const defaultValues: UpdatePerson = {
    first_name: appStore?.user?.person?.first_name!,
    last_name: appStore?.user?.person?.last_name!,
    password: 'Arepa.3000!',
  }

  const {
    control,
    formState: { errors },
    handleSubmit,
    setError: setFormError,
    setFocus,
  } = useForm<UpdatePerson>({
    mode: 'onTouched',
    defaultValues,
  })

  const handleAppstore = (data: UpdatePerson) => {
    setAppStore({
      ...appStore,
      user: {
        uid: appStore?.user?.uid,
        email: appStore?.user?.email,
        person: { ...data, uid: appStore?.user?.uid! },
      },
    })

    navigateToEditProfile()
  }
  const onSubmit = async (data: UpdatePerson) => {
    const user_data = {
      first_name: data.first_name,
      last_name: data.last_name,
    }
    console.log('\n[Antes de hacer Update]', user_data, user?.email)
    if (!isConnected) {
      updatePerson(user_data, appStore?.user?.uid!)
      handleAppstore(data)
    } else {
      updatePerson(user_data, appStore?.user?.uid!).then((response) => {
        if (response) {
          handleAppstore(data)
        }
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
    updateProfile: handleSubmit(onSubmit),
    loading,
  }
}
