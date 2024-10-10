import { Box } from '@Evolui/design-system'
import { Image } from 'react-native'
import { testImg } from '@Evolui/constants'
import { useColorScheme } from '@Evolui/contexts'
import { TrainerPopulate } from '@Evolui/api/strapi/trainers/type'

export const TrainerHero = ({ data }: { data: TrainerPopulate; onCallBack: () => void }) => {
  const { attributes } = data
  const { Picture } = attributes
  const imgHero = Picture.data?.attributes.url ?? testImg
  const { colorScheme } = useColorScheme()

  return (
    <Box
      justifyContent="center"
      alignItems="center"
      width={'100%'}
      height={390}
      style={{ overflow: 'hidden', marginTop: -60 }}
    >
      <Image
        resizeMethod="resize"
        resizeMode="cover"
        source={{ uri: imgHero } ?? testImg}
        style={{ width: '100%', height: '100%' }}
      />
    </Box>
  )
}
