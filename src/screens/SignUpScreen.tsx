import { ControlledField, KeyboardAwareScrollView } from '@Evolui/components'
import { Button, Center, Spacer } from '@Evolui/design-system'
import { useScreenOptions, useSignUpForm, useTranslation } from '@Evolui/hooks'
import { useCallback, useEffect } from 'react'

export const SignUpScreen = () => {
  const { t } = useTranslation()

  useScreenOptions({
    title: t('navigation.screen_titles.sign_up'),
  })

  const { control, errors, register, isRegisterLoading, setFocus } = useSignUpForm()

  useEffect(() => {
    setTimeout(() => {
      setFocus('first_name')
    }, 500)
  }, [setFocus])

  const focusLastNameInput = useCallback(() => setFocus('last_name'), [setFocus])
  const focusEmailInput = useCallback(() => setFocus('email'), [setFocus])
  const focusPasswordInput = useCallback(() => setFocus('password'), [setFocus])

  return (
    <KeyboardAwareScrollView>
      <Center flex={1} flexGrow={1} px={8}>
        <ControlledField.Input
          {...{ control, errors }}
          autoCapitalize="none"
          enterKeyHint="next"
          isRequired
          label={t('sign_up_screen.first_name_label')}
          mb={2}
          name="first_name"
          onSubmitEditing={focusLastNameInput}
          placeholder={t('sign_up_screen.first_name_placeholder')}
          rules={{
            required: t('form.required'),
          }}
        />
        <ControlledField.Input
          {...{ control, errors }}
          autoCapitalize="none"
          enterKeyHint="next"
          isRequired
          label={t('sign_up_screen.last_name_label')}
          mb={2}
          name="last_name"
          onSubmitEditing={focusEmailInput}
          placeholder={t('sign_up_screen.last_name_placeholder')}
          rules={{
            required: t('form.required'),
          }}
        />
        <ControlledField.Input
          {...{ control, errors }}
          autoCapitalize="none"
          enterKeyHint="next"
          inputMode="email"
          isRequired
          label={t('sign_up_screen.email_label')}
          mb={2}
          name="email"
          onSubmitEditing={focusPasswordInput}
          placeholder={t('sign_up_screen.email_placeholder')}
          rules={{
            required: t('form.required'),
          }}
        />
        <ControlledField.Input
          {...{ control, errors }}
          autoCapitalize="none"
          enterKeyHint="next"
          isRequired
          label={t('sign_up_screen.password_label')}
          mb={16}
          name="password"
          onSubmitEditing={register}
          placeholder={t('sign_up_screen.password_placeholder')}
          rules={{
            required: t('form.required'),
          }}
          type="password"
        />
        <Spacer y={2} />
        <ControlledField.Checkbox
          {...{ control, errors }}
          checkboxText={t('sign_up_screen.privacy_policy_label')}
          isRequired
          name="accepted_privacy_policy"
          rules={{
            required: t('form.required'),
          }}
          size={18}
        />
        <ControlledField.Checkbox
          {...{ control, errors }}
          checkboxText={t('sign_up_screen.terms_accepted_label')}
          isRequired
          name="accepted_terms"
          rules={{
            required: t('form.required'),
          }}
          size={18}
        />
        <Spacer y={2} />
        <Spacer y={2} />
        <Button disabled={isRegisterLoading} loading={isRegisterLoading} onPress={register}>
          {t('sign_up_screen.sign_up')}
        </Button>
      </Center>
    </KeyboardAwareScrollView>
  )
}
