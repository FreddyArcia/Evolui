import { Box, Button, Icon, switchColor, themeColors } from '@Evolui/design-system'
import { Image } from 'react-native'
import { testImg } from '@Evolui/constants'
import { TrainingData } from '@Evolui/api/training/type'
import { useColorScheme } from '@Evolui/contexts'

export const Hero = (data: TrainingData) => {
  const { colorScheme } = useColorScheme()

  return (
    <Box
      justifyContent="center"
      alignItems="center"
      width={'100%'}
      height={300}
      style={{ overflow: 'hidden', marginTop: -60 }}
    >
      <Image
        resizeMethod="resize"
        resizeMode="cover"
        source={{ uri: data?.image } ?? testImg}
        style={{ width: '100%', height: '100%' }}
      />
      <Box
        flexDirection="row"
        style={{ gap: 16 }}
        position="absolute"
        bottom={0}
        p={4}
        width={'100%'}
        justifyContent="flex-end"
      >
        <Button
          onPress={() => {}}
          variant="Link"
          size="sm"
          borderRadius={60}
          width={'auto'}
          style={{
            backgroundColor: switchColor(colorScheme, 'btn_secondary_bg', 'PERRO'),
          }}
        >
          <Icon name="heart-line" size={20} color={switchColor(colorScheme, 'btn_secondary_text')}  />
        </Button>
        <Button
          onPress={() => {}}
          variant="Link"
          size="sm"
          borderRadius={60}
          width={'auto'}
          style={{
            backgroundColor: switchColor(colorScheme, 'btn_secondary_bg'),
          }}
        >
          <Icon name="calendar-line" size={20} color={switchColor(colorScheme, 'btn_secondary_text')} />
        </Button>
      </Box>
    </Box>
  )
}
