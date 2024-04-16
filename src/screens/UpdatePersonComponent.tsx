import React, { useCallback } from 'react'
import { Button, Center, Spacer } from '@Evolui/design-system'
import { ControlledField } from '@Evolui/components/organisms/ControlledField'
import { KeyboardAwareScrollView } from '@Evolui/components/KeyboardAwareScrollView'
import { useUpdatePerson } from '@Evolui/hooks/forms/useUpdatePerson' // Asegúrate de que la ruta sea correcta
import { t } from 'i18next'

export const UpdatePersonScreen = ({ userId }: { userId: string }) => {
  const { control, errors, updateProfile, isRegisterLoading, setFocus } = useUpdatePerson(userId)
  const focusLastNameInput = useCallback(() => setFocus('last_name'), [setFocus])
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
          onSubmitEditing={focusPasswordInput}
          placeholder={t('sign_up_screen.last_name_placeholder')}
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
          onSubmitEditing={updateProfile}
          placeholder={t('sign_up_screen.password_placeholder')}
          rules={{
            required: t('form.required'),
          }}
          type="password"
        />
        <Spacer y={4} />
        <Button disabled={isRegisterLoading} loading={isRegisterLoading} onPress={updateProfile}>
          {t('sign_up_screen.sign_up')}
        </Button>
      </Center>
    </KeyboardAwareScrollView>
  )
}
