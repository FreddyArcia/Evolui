import { useForm } from 'react-hook-form';
import { auth, firestore } from '@Evolui/firebase/config';
import { doc, setDoc, updateDoc } from 'firebase/firestore';
import { notify } from 'react-native-notificated';
import { UpdatePerson } from '@Evolui/api/types/updatePerson';
import { useAtom } from 'jotai';
import { AppStore, appStoreAtom } from '@Evolui/store';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { UserCredential, signInWithEmailAndPassword } from 'firebase/auth';
import { isError } from '@tanstack/react-query';
import { handleFormError } from '@Evolui/utils/handleFormErrors';
import { hapticImpact } from '@Evolui/utils';


export const useUpdatePerson = (userId: string) => {
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)

  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { t } = useTranslation()

  const defaultValues: UpdatePerson = {
    firstName: appStore?.user?.firstName!,
    lastName: appStore?.user?.lastName!,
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
    try {
      setIsSubmitting(true)
      setError('')

      const userCredential: UserCredential = await signInWithEmailAndPassword(
        auth,
        appStore?.user?.email!,
        data.password
      )

      const user_data = {
        firstName: data.firstName,
        lastName: data.lastName,
      }

      setAppStore({
        ...appStore,
        user: { ...appStore?.user, ...user_data },
      })

      const usersRef = doc(firestore, 'persons', userCredential.user.uid)
      await updateDoc(usersRef, user_data)
      notify('success', {
        params: {
          style: { multiline: 100 },
          title: 'SUCCESS',
          description: t('sign_up_screen.created_new_account', { userEmail: appStore?.user?.email }),
        },
      })
    } catch (error: any) {
      if (isError(error)) {
        setError(error.message)
      } else {
        setError('useSignUpForm onSubmit unexpected')
      }
      handleFormError<keyof UpdatePerson>(
        error as keyof UpdatePerson,
        ({ field, description }) => {
          setFormError(field as keyof UpdatePerson, { message: description })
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
    updateProfile: handleSubmit(onSubmit),
  }
};
