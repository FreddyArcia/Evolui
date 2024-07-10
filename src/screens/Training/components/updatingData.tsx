import { Box, Center, Loader, Text } from '@Evolui/design-system'

export const UpdatingData = () => {
  return (
    <Center height={'100%'}>
      <Box flexDirection="row" alignItems="center" style={{ gap: 16 }}>
        <Text.Subtitle>Atualização de dados</Text.Subtitle>
        <Loader type="circle" />
      </Box>
    </Center>
  )
}
