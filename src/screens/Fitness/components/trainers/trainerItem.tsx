import { Box, Text, switchColor } from '@Evolui/design-system'
import { useColorScheme } from '@Evolui/contexts'
import { Image } from 'react-native'
import { imgPrograms } from '@Evolui/constants'
import { TrainerPopulate } from '@Evolui/api/strapi/trainers/type'

export const TrainerItem = ({ data }: { data?: TrainerPopulate }) => {
  const { colorScheme } = useColorScheme()
  if (!data) {
    return
  }

  const { attributes } = data
  const { Picture } = attributes

  const image = { uri: Picture?.data?.attributes.url } ?? imgPrograms

  return (
    <Box>
      <Box
        alignItems="center"
        style={[{ gap: 8, height: 'auto', width: '100%', position: 'relative' }]}
      >
        <Image
          resizeMethod="resize"
          resizeMode="cover"
          source={image}
          style={{ width: 88, height: 88, objectFit: 'cover', borderRadius: 46 }}
        />

        <Box
          flex={1}
          style={{
            width: '100%',
          }}
        >
          <Text.Small
            color={switchColor(colorScheme, 'body_primary_text')}
            style={{ textAlign: 'center' }}
          >
            {attributes.name}
          </Text.Small>
        </Box>
      </Box>
    </Box>
  )
}
