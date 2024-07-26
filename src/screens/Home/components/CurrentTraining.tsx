import { Absolute, Box, Column, Icon, Row, Text } from '@Evolui/design-system'
import { styles } from '../styles'
import { useColorScheme } from '@Evolui/contexts'
import { Image } from 'react-native'
import { imgt1, imgt2, testImg } from '@Evolui/constants'

export const CurrentTraining = () => {
  const { colorScheme } = useColorScheme()

  return (
    <Box p={20} style={{ gap: 32 }}>
      <Text.H3Bold>Treino de hoje</Text.H3Bold>
      <Box style={{ gap: 10 }}>
        <Box style={[styles(colorScheme).card, { height: 95 }]}>
          <Row alignItems="center">
            <Column flex={1} maxW={92}>
              <Image
                resizeMethod="resize"
                resizeMode="cover"
                source={imgt2}
                style={{ width: '100%', height: '100%' }}
              />
            </Column>
            <Column flex={1} p={16} style={{ gap: 4 }}>
              <Text.BodyBold>Título do treino</Text.BodyBold>
              <Text.Small>Semana 1 • 32 minutos</Text.Small>
            </Column>
          </Row>
        </Box>
        <Box style={[styles(colorScheme).card, { height: 95 }]}>
          <Row alignItems="center">
            <Column flex={1} maxW={92} style={{}}>
              <Absolute
                left={0}
                top={0}
                width={34}
                height={34}
                alignItems="center"
                justifyContent="center"
                zIndex={1}
                overflow="hidden"
              >
                <Absolute
                  style={{
                    backgroundColor: '#558DFF66',
                    width: 90,
                    height: 90,
                    transform: 'rotate(45deg), translateX(-45px)',
                  }}
                />
                <Icon
                  name="check-fill"
                  size={15}
                  color={'#ffffff'}
                  style={{ marginRight: 10, marginBottom: 10 }}
                />
              </Absolute>
              <Image
                resizeMethod="resize"
                resizeMode="cover"
                source={imgt1}
                style={{ width: '100%', height: '100%' }}
              />
            </Column>
            <Column flex={1} p={16} style={{ gap: 4 }}>
              <Text.BodyBold>Título do treino versão longa</Text.BodyBold>
              <Text.Small>Semana 1 • 32 minutos</Text.Small>
            </Column>
          </Row>
        </Box>
      </Box>
    </Box>
  )
}
