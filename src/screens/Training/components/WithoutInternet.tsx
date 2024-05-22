import { Box, Center, Text } from '@Evolui/design-system'

export const WithoutInternet = () => {
  return (
    <Center height={'100%'}>
      <Box flexDirection="row" alignItems="center" style={{ gap: 16, padding: 18 }}>
        <Text.Subtitle>
          Este exercício não é descarregado para o seu telemóvel, é necessário ter acesso à Internet
          para o visualizar.
        </Text.Subtitle>
      </Box>
    </Center>
  )
}
