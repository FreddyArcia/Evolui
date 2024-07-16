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
      <Box p={0} width={'auto'} alignItems="center" justifyContent="center">
        <Button
          variant="Link"
          onPress={() => {
            setStateTab(1)
          }}
          size="sm"
        >
          <Box alignItems="center">
            {stateTab === 1 ? (
              <Text.SubtitleBold>Equipamento</Text.SubtitleBold>
            ) : (
              <Text.Subtitle>Equipamento</Text.Subtitle>
            )}
            <Icon name="subtract-fill" size={35} style={{ marginTop: -12 }} />
          </Box>
        </Button>
      </Box>
      <Box p={0} width={'auto'} alignItems="center" justifyContent="center">
        <Button
          variant="Link"
          onPress={() => {
            setStateTab(2)
          }}
          size="sm"
        >
          <Box alignItems="center">
            {stateTab === 2 ? (
              <Text.SubtitleBold>Músculos</Text.SubtitleBold>
            ) : (
              <Text.Subtitle>Músculos</Text.Subtitle>
            )}
            <Icon name="subtract-fill" size={35} style={{ marginTop: -12 }} />
          </Box>
        </Button>
      </Box>
    </Box>
  )
}
