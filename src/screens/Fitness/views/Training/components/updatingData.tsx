import { Box, Center, Loader, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'

export const UpdatingData = () => {
  return (
    <StandardView topColor="body_secondary_bg">
      <Center height={'100%'}>
        <Box flexDirection="row" alignItems="center" style={{ gap: 16 }}>
          <Text.Subtitle>Atualização de dados</Text.Subtitle>
          <Loader type="circle" />
        </Box>
      </Center>
    </StandardView>
  )
}
