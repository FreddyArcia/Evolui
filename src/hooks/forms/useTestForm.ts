import { TestFormValues } from '@Evolui/types/testForm'
import { logErrorToFirestore } from '@Evolui/utils/logError'
import { isError } from '@tanstack/react-query'
import { useState } from 'react'
import { FieldPath, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

const defaultValues: TestFormValues = {
  name: '',
  surname: '',
  email: '',
  city: '',
  phone: '',
  postalCode: '',
  sex: '',
  music: [],
  comment: '',
  shoeSize: '',
  age: '',
  education: '',
  interests: [],
}

export const useTestForm = () => {
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { t } = useTranslation()

  const VALIDATION = {
    name: { required: t('test_form.errors.name') },
    surname: { required: t('test_form.errors.surname') },
    email: { required: t('test_form.errors.email') },
    phone: {
      required: t('test_form.errors.phone'),
      pattern: {
        value: /\d{3}-\d{3}-\d{3}/,
        message: t('test_form.errors.phone_format'),
      },
    },
    postalCode: {
      required: t('test_form.errors.postalCode'),
      pattern: {
        value: /\d{2}-\d{3}/,
        message: t('test_form.errors.postalCode_format'),
      },
    },
    city: {
      required: t('test_form.errors.city'),
    },
    shoeSize: { required: t('test_form.errors.shoeSize') },
    age: { required: t('test_form.errors.age') },
    education: { required: t('test_form.errors.education') },
    music: { required: t('test_form.errors.music') },
    interests: { required: t('test_form.errors.interests') },
    sex: { required: t('test_form.errors.sex') },
  }

  const {
    control,
    register,
    formState: { errors },
    setFocus,
    handleSubmit,
  } = useForm<TestFormValues>({
    mode: 'onTouched',
    defaultValues,
  })

  const onSubmit = async (data: TestFormValues) => {
    try {
      setIsSubmitting(true)
      setError('')
      console.log(data)
    } catch (error) {
      logErrorToFirestore('[useTestForm onSubmit]', error)
      console.log('[useTestForm onSubmit]', error)
      if (isError(error)) {
        logErrorToFirestore('[useTestForm onSubmit isError(error)]', error)
        setError(error.message)
      } else {
        logErrorToFirestore('[useTestForm onSubmit !isError(error)]', 'useTestForm onSubmit unexpected')
        setError('useTestForm onSubmit unexpected')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    VALIDATION,
    submit: handleSubmit(onSubmit),
    register,
    isSubmitting,
    setIsSubmitting,
    setFocus: (fieldName: FieldPath<TestFormValues>) => () => setFocus(fieldName),
    control,
    errors,
    error,
  }
}
