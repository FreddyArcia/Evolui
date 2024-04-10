import { Box, Button, Icon, themeColors } from '@Evolui/design-system'
import { HandleOffLineModeData } from '@Evolui/screens/Training/utils'

export function LandingHeaderTools({
  id,
  offLineMode,
  onCallBack,
}: Readonly<{
  id: number
  offLineMode?: boolean
  onCallBack?: (data: HandleOffLineModeData) => void
}>) {
  return (
    <Box flexDirection="row" style={{ gap: 16 }}>
      {offLineMode ? (
        <Button
          onPress={() => {
            onCallBack && onCallBack({action: 'offLineMode', id: id})
          }}
          variant="Link"
          size="sm"
          borderRadius={60}
          width={'auto'}
          style={{
            backgroundColor: themeColors.lightMode.bg.white,
          }}
        >
          <Icon name="download-2-line" size={20} />
        </Button>
      ): (
        <Button
          onPress={() => {
            onCallBack && onCallBack({action:  'onLineMode', id: id})
          }}
          variant="Link"
          size="sm"
          borderRadius={60}
          width={'auto'}
          style={{
            backgroundColor: themeColors.lightMode.bg.white,
          }}
        >
          <Icon name="delete-bin-line" size={20} />
        </Button>
      )}
    </Box>
  )
}
