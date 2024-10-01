import {
  Absolute,
  Box,
  Text,
  GradientBox,
  addAlphaToColor,
  switchColor,
  themeColors,
  Icon,
} from '@Evolui/design-system'
import { styles } from '../../styles'
import { useColorScheme } from '@Evolui/contexts'
import { Image } from 'react-native'
import { imgPrograms } from '@Evolui/constants'
import { Pressable } from '@bacons/react-views'
import { useEffect } from 'react'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'

export const TrainerItem = ({ data }: { data?: any }) => {
  const { colorScheme } = useColorScheme()
  if (!data) {
    return
  }

  const { attributes } = data

  // const image = { uri: Picture?.data?.attributes.url } ?? imgPrograms

  useEffect(() => {
    if (data) console.log('[ProgramItem]', data, { hola: 'ok' })
  }, [data])

  return (
    <Box>
      <Box
        alignItems="center"
        style={[{ gap: 8, height: 'auto', width: '100%', position: 'relative' }]}
      >
        <Image
          resizeMethod="resize"
          resizeMode="cover"
          source={imgPrograms}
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
            Nome {data.id}
          </Text.Small>
        </Box>
      </Box>
    </Box>
  )
}
