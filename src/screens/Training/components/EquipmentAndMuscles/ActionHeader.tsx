import { Box, Button, Icon, Text } from '@Evolui/design-system'

export const ActionHeader = ({
  stateTab,
  setStateTab,
}: {
  stateTab: number
  setStateTab: (value: React.SetStateAction<number>) => void
}) => {
  return (
    <Box width={'100%'} flexDirection="row" justifyContent="center">
      <Box p={0} width={130} alignItems="center" justifyContent="center">
        <Button
          variant="Link"
          onPress={() => {
            setStateTab(1)
          }}
          size="sm"
        >
          <Box alignItems="center">
            <Text.Subtitle bold={stateTab === 1} lineHeight="2xs">
              Equipamento
            </Text.Subtitle>
            <Icon name="subtract-fill" size={35} style={{ marginTop: -12 }} />
          </Box>
        </Button>
      </Box>
      <Box p={0} width={130} alignItems="center" justifyContent="center">
        <Button
          variant="Link"
          onPress={() => {
            setStateTab(2)
          }}
          size="sm"
        >
          <Box alignItems="center">
            <Text.Subtitle bold={stateTab === 2} lineHeight="2xs">
              Músculos
            </Text.Subtitle>
            <Icon name="subtract-fill" size={35} style={{ marginTop: -12 }} />
          </Box>
        </Button>
      </Box>
    </Box>
  )
}
