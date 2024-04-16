import { useForm } from 'react-hook-form';
import { UpdatePerson } from '@Evolui/api/types/updatePerson';
import { useAtom } from 'jotai';
import { AppStore, appStoreAtom } from '@Evolui/store';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { updatePerson } from '@Evolui/api/firestore/persons';
import { useAuth } from '../auth/useAuth';


export const useUpdatePerson = (userId: string) => {
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)
  const { user, loading } = useAuth();
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { t } = useTranslation()

  const defaultValues: UpdatePerson = {
    first_name: appStore?.user?.person.first_name!,
    last_name: appStore?.user?.person.last_name!,
    password: 'Arepa.3000!'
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
  const onSubmit = async (data: UpdatePerson) => {
    const user_data = {
      first_name: data.first_name,
      last_name: data.last_name,
    }
    console.log('\n[Antes de enviar]', user_data, user?.email)
    updatePerson(user_data, appStore?.user?.uid!)
      .then((response) => {
        if (response) {
          setAppStore({
            ...appStore,
            user: {
              uid: appStore?.user?.uid,
              email: appStore?.user?.email,
              person: { ...data, uid: appStore?.user?.uid! },
            },
          })
        }

        console.log('\n[updatePerson response]', response)
      })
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
};
