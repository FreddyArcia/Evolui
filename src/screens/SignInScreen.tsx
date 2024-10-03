import { KeyboardAwareScrollView } from '@Evolui/components/KeyboardAwareScrollView'
import { ControlledField } from '@Evolui/components/organisms/ControlledField'
import { REGEX } from '@Evolui/constants'
import { Box, Button, Center, Spacer, Text } from '@Evolui/design-system'
import {
  useCallback,
  useSignInForm,
  useTranslation,
  useEffect,
  useScreenOptions,
} from '@Evolui/hooks'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useRouter } from 'expo-router'
import { useAtom } from 'jotai'
import { StyleSheet } from 'react-native'
import { useIdTokenAuthRequest as useGoogleIdTokenAuthRequest } from 'expo-auth-session/providers/google'
import { GoogleAuthProvider, OAuthCredential, signInWithCredential } from 'firebase/auth'
import { androidClientId, auth, expoClientId, iosClientId } from '@Evolui/firebase/config'
import useInternetConnection from '@Evolui/hooks/useInternetConnection'
import { logErrorToFirestore } from '@Evolui/utils/logError'

export const SignInScreen = () => {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const isConnected = useInternetConnection()

  const { push } = useRouter()
  const { t } = useTranslation()

  useScreenOptions({
    title: t('navigation.screen_titles.sign_in'),
    headerShown: false,
  })

  // const { control, errors, submit, isSubmitting, setFocus } = useSignInForm()
  const { control, errors, submit, setFocus } = useSignInForm()

  useEffect(() => {
    setTimeout(() => {
      setFocus('email')
    }, 500)
  }, [setFocus])

  const navigateToSignUp = useCallback(() => push('/sign-up'), [push])
  const navigateToAppInfo = useCallback(() => push('/application-info'), [push])
  const focusPasswordInput = useCallback(() => setFocus('password'), [setFocus])

  const [, googleResponse, promptAsyncGoogle] = useGoogleIdTokenAuthRequest({
    selectAccount: true,
    iosClientId,
    androidClientId,
  })

  // Function that logs into firebase using the credentials from an OAuth provider
  const loginToFirebase = useCallback(async (credentials: OAuthCredential) => {
    const signInResponse = await signInWithCredential(auth, credentials)
    logErrorToFirestore("Login with Google failed", signInResponse)
    console.log('[signInResponse]', signInResponse)
  }, [])

  useEffect(() => {
    if (googleResponse?.type === 'success') {
      const handleGoogleResponse = async () => {
        try {
          const credentials = GoogleAuthProvider.credential(googleResponse.params.id_token);
          await loginToFirebase(credentials);
        } catch (error) {
          logErrorToFirestore("Login with Google failed", error)
          console.error("Login with Google failed", error);
          // Considera agregar un mensaje en la UI aquí
        }
      }
      handleGoogleResponse()
    }
  }, [googleResponse])

  const googleSignIn = async () => {
    await promptAsyncGoogle()
  }
  if (!isConnected && !appStore?.user?.user_uuid) {
    return (
      <Center style={{height: '100%'}}>
        <Text bold mb={4}>
          É necessária uma ligação à Internet para iniciar sessão!
        </Text>
      </Center>
    )
  }
  return (
    <KeyboardAwareScrollView>
      {/* <Box alignItems="flex-end" pr={8}>
        <LanguagePicker />
      </Box> */}
      <Center p={24}>
        <Spacer y={60} />
        <ControlledField.Input
          {...{ control, errors }}
          autoCapitalize="none"
          enterKeyHint="next"
          inputMode="email"
          isRequired
          label={t('common.email_label')}
          name="email"
          onSubmitEditing={focusPasswordInput}
          placeholder={t('common.email_placeholder')}
          rules={{
            required: t('form.required'),
            pattern: {
              value: REGEX.EMAIL,
              message: t('form.invalid_email_format'),
            },
          }}
          testID="emailInput"
        />
        <ControlledField.Input
          {...{ control, errors }}
          autoCapitalize="none"
          enterKeyHint="send"
          isRequired
          label={t('sign_in_screen.password_label')}
          name="password"
          onSubmitEditing={submit}
          placeholder={t('sign_in_screen.password_placeholder')}
          rules={{
            required: t('form.required'),
          }}
          testID="passwordInput"
          type="password"
        />
        <Center mt={8}>
          {/*<ControlledField.Checkbox
            {...{ control, errors }}
            checkboxText={t('sign_in_screen.remember_me')}
            name="confirm"
            size={18}
            testID="confirmCheckbox"
        />*/}
          <Button
            // disabled={!!appStore?.user?.uid}
            // loading={isSubmitting}
            my={8}
            onPress={submit}
            testID="signInButton"
          >
            {t('sign_in_screen.sign_in')}
          </Button>
          {/* <Button
            disabled={appStore?.user?.is_signed_in}
            title={t('sign_in_screen.sign_in_google')}
            onPress={googleSignIn}
          /> */}
          {/* <Spacer y="8" /> */}

          <Spacer y={20} />
          <Text bold mb={4}>
            {t('sign_in_screen.do_not_have_an_account')}
          </Text>
          <Spacer y={20} />
          <Button onPress={navigateToSignUp}>
            {t('sign_in_screen.sign_up')}
          </Button>
        </Center>

        <Box mt={12} />
      </Center>
    </KeyboardAwareScrollView>
  )
}

const styles = StyleSheet.create({
  logo: {
    height: 100,
    width: '100%',
  },
})
