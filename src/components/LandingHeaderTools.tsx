import { Box, Button, Icon, themeColors } from '@Evolui/design-system'

export function LandingHeaderTools({
  id,
  offLineMode,
  onLineMode,
  onCallBack,
}: Readonly<{
  id: number
  offLineMode?: boolean
  onLineMode?: boolean
  onCallBack?: (data: any) => void
}>) {
  return (
    <Box flexDirection="row" style={{ gap: 16 }}>
      {offLineMode && (
        <Button
          onPress={() => {
            const data = {action: 'offLineMode', id: id}
            onCallBack && onCallBack(data)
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
      )}
      {onLineMode && (
        <Button
          onPress={() => {
            const data ={action:  'onLineMode', id: id}
            onCallBack && onCallBack(data)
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
