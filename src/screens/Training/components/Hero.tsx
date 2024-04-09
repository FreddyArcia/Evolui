import { Box, Button, Icon } from '@Evolui/design-system'
import { Image } from 'react-native'
import { testImg } from '@Evolui/constants'
import { TrainingData } from '@Evolui/api/training/type'

export const Hero = (data: TrainingData) => {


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
            backgroundColor: '#ffffff',
          }}
        >
          <Icon name="heart-line" size={20} />
        </Button>
        <Button
          onPress={() => {}}
          variant="Link"
          size="sm"
          borderRadius={60}
          width={'auto'}
          style={{
            backgroundColor: '#ffffff',
          }}
        >
          <Icon name="calendar-line" size={20} />
        </Button>
      </Box>
    </Box>
  )
}
