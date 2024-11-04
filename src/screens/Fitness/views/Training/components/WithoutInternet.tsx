import { Box, Center, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'

export const WithoutInternet = () => {
  return (
    <StandardView topColor="body_secondary_bg">
      <Center height={'100%'}>
        <Box flexDirection="row" alignItems="center" style={{ gap: 16, padding: 18 }}>
          <Text.Subtitle>
            Este exercício não é descarregado para o seu telemóvel, é necessário ter acesso à
            Internet para o visualizar.
          </Text.Subtitle>
        </Box>
      </Center>
    </StandardView>
  )
}
