import { TrainingData, TrainingLocalData } from '@Evolui/api/training/type'
import { useColorScheme } from '@Evolui/contexts'
import useInternetConnection from '@Evolui/hooks/useInternetConnection'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useAtom } from 'jotai'
import { useMemo, useState } from 'react'
import { Box, Button, Center, Icon, Loader, Spacer, Text, switchColor } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { LandingHeader } from '@Evolui/components'
import { Image, Pressable } from 'react-native'
import { testImg } from '@Evolui/constants'

export const TrainingPlayerScreen = () => {
  const { colorScheme } = useColorScheme()
  const [appStore, setAppStore] = useAtom<AppStore | null>(appStoreAtom)
  const isConnected = useInternetConnection()

  const localTrainingData = useMemo((): TrainingLocalData | null => {
    console.log('[localTrainingData]', localTrainingData)
    return !appStore?.local_training?.length ? null : appStore?.local_training[0]
  }, [appStore])

  const [dataTR, setDataTR] = useState<TrainingData | null>(null)

  if (!appStore) {
    return (
      <Center height={'100%'}>
        <Box flexDirection="row" alignItems="center" style={{ gap: 16 }}>
          <Text.Subtitle>Atualização de dados</Text.Subtitle>
          <Loader type="circle" />
        </Box>
      </Center>
    )
  }

  if (!isConnected && !localTrainingData) {
    return (
      <Center height={'100%'}>
        <Box flexDirection="row" alignItems="center" style={{ gap: 16, padding: 18 }}>
          <Text.Subtitle>
            Este exercício não é descarregado para o seu telemóvel, é necessário ter acesso à
            Internet para o visualizar.
          </Text.Subtitle>
        </Box>
      </Center>
    )
  }

  return (
    <StandardView
      cta={
        <Box
          style={{
            elevation: 2,
            borderRadius: 12,
          }}
          width={'95%'}
          height={170}
          backgroundColor={switchColor(colorScheme, 'body_primary_bg')}
          px={20}
          py={12}
        >
          <Box flexDirection="row" style={{ gap: 8 }} alignItems="center">
            <Box
              width={75}
              height={75}
              borderRadius={16}
              justifyContent="center"
              alignItems="center"
              backgroundColor={switchColor(colorScheme, 'body_secondary_bg')}
            >
              <Text>3</Text>
            </Box>
            <Box>
              <Text>Título do exercício</Text>
              <Text>3 sets • 8 reps</Text>
            </Box>
          </Box>
          <Box flexDirection='row'>
            <Box>
              <Pressable onPress={() => {}}>
                <Box p={8} borderRadius={60}>
                  <Icon
                    name="arrow-left-right-line"
                    size={20}
                    color={switchColor(colorScheme, 'btn_secondary_text')}
                  />
                </Box>
              </Pressable>
            </Box>
            <Box flexDirection='row'>
              <Box>
                <Pressable onPress={() => {}}>
                  <Box p={8} borderRadius={60}>
                    <Icon
                      name="skip-back-fill"
                      size={20}
                      color={switchColor(colorScheme, 'btn_secondary_text')}
                    />
                  </Box>
                </Pressable>
              </Box>
              <Box>
                <Pressable onPress={() => {}}>
                  <Box p={8} borderRadius={60}>
                    <Icon
                      name="arrow-left-s-line"
                      size={20}
                      color={switchColor(colorScheme, 'btn_secondary_text')}
                    />
                  </Box>
                </Pressable>
              </Box>
              <Box>
                <Pressable onPress={() => {}}>
                  <Box
                    p={8}
                    borderRadius={60}
                  >
                    <Icon
                      name="skip-forward-fill"
                      size={20}
                      color={switchColor(colorScheme, 'btn_secondary_text')}
                    />
                  </Box>
                </Pressable>
              </Box>
            </Box>
            <Box>
              <Pressable onPress={() => {}}>
                <Box
                  p={8}
                  borderRadius={60}
                >
                  <Icon
                    name="weights-fill"
                    size={20}
                    color={switchColor(colorScheme, 'btn_secondary_text')}
                  />
                </Box>
              </Pressable>
            </Box>
          </Box>
        </Box>
      }
    >
      <Box backgroundColor={switchColor(colorScheme, 'body_secondary_bg')}>
        <LandingHeader title={<Text.H2Bold textAlign="center">Semana 2 Día 1</Text.H2Bold>} />
        <Box style={{ gap: 32 }}>
          <Box p={20} flexDirection="row" justifyContent="center" style={{ display: 'flex' }}>
            <Box style={{ flex: 1 }}>
              <Text>Exercício 1/16</Text>
            </Box>
            <Box style={{ flex: 1 }} justifyContent="flex-end">
              <Text textAlign="right">00:00</Text>
            </Box>
          </Box>
          <Box>
            <Box style={{ gap: 16 }}>
              <Text.BodyBold px={20}>Nome da Secção</Text.BodyBold>
              <Box>
                <Box
                  flexDirection="row"
                  style={{ gap: 8 }}
                  alignItems="center"
                  backgroundColor={switchColor(colorScheme, 'body_primary_bg')}
                  py={8}
                  px={20}
                >
                  <Box
                    width={75}
                    height={75}
                    borderRadius={16}
                    justifyContent="center"
                    alignItems="center"
                    backgroundColor={switchColor(colorScheme, 'body_secondary_bg')}
                  >
                    <Text>3</Text>
                  </Box>
                  <Box>
                    <Text>Título do exercício</Text>
                    <Text>3 sets • 8 reps</Text>
                  </Box>
                </Box>
                <Box flexDirection="row" style={{ gap: 8 }} alignItems="center" py={8} px={20}>
                  <Box
                    width={75}
                    height={75}
                    borderRadius={16}
                    justifyContent="center"
                    alignItems="center"
                    backgroundColor={switchColor(colorScheme, 'body_secondary_bg')}
                  >
                    <Image
                      resizeMethod="resize"
                      resizeMode="cover"
                      source={testImg}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Box>
                  <Box>
                    <Text>Título do exercício</Text>
                    <Text>3 sets • 8 reps</Text>
                  </Box>
                </Box>
                <Box flexDirection="row" style={{ gap: 8 }} alignItems="center" py={8} px={20}>
                  <Box
                    width={75}
                    height={75}
                    borderRadius={16}
                    justifyContent="center"
                    alignItems="center"
                    backgroundColor={switchColor(colorScheme, 'body_secondary_bg')}
                  >
                    <Image
                      resizeMethod="resize"
                      resizeMode="cover"
                      source={testImg}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Box>
                  <Box>
                    <Text>Título do exercício</Text>
                    <Text>3 sets • 8 reps</Text>
                  </Box>
                </Box>
              </Box>
            </Box>
            <Box style={{ gap: 16 }}>
              <Text.BodyBold px={20}>Nome da Secção</Text.BodyBold>
              <Box>
                <Box flexDirection="row" style={{ gap: 8 }} alignItems="center" py={8} px={20}>
                  <Box
                    width={75}
                    height={75}
                    borderRadius={16}
                    justifyContent="center"
                    alignItems="center"
                    backgroundColor={switchColor(colorScheme, 'body_secondary_bg')}
                  >
                    <Text>3</Text>
                  </Box>
                  <Box>
                    <Text>Título do exercício</Text>
                    <Text>3 sets • 8 reps</Text>
                  </Box>
                </Box>
                <Box flexDirection="row" style={{ gap: 8 }} alignItems="center" py={8} px={20}>
                  <Box
                    width={75}
                    height={75}
                    borderRadius={16}
                    justifyContent="center"
                    alignItems="center"
                    backgroundColor={switchColor(colorScheme, 'body_secondary_bg')}
                  >
                    <Image
                      resizeMethod="resize"
                      resizeMode="cover"
                      source={testImg}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Box>
                  <Box>
                    <Text>Título do exercício</Text>
                    <Text>3 sets • 8 reps</Text>
                  </Box>
                </Box>
                <Box flexDirection="row" style={{ gap: 8 }} alignItems="center" py={8} px={20}>
                  <Box
                    width={75}
                    height={75}
                    borderRadius={16}
                    justifyContent="center"
                    alignItems="center"
                    backgroundColor={switchColor(colorScheme, 'body_secondary_bg')}
                  >
                    <Image
                      resizeMethod="resize"
                      resizeMode="cover"
                      source={testImg}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </Box>
                  <Box>
                    <Text>Título do exercício</Text>
                    <Text>3 sets • 8 reps</Text>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box>
          <Spacer y={194} />
        </Box>
      </Box>
    </StandardView>
  )
}
