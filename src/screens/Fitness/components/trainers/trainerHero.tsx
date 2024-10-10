import {
  Box,
  Text,
  GradientBox,
  addAlphaToColor,
  switchColor,
  Absolute,
} from '@Evolui/design-system'
import { Image } from 'react-native'
import { useColorScheme } from '@Evolui/contexts'
import { TrainerPopulate } from '@Evolui/api/strapi/trainers/type'

export const TrainerHero = ({ data }: { data: TrainerPopulate; onCallBack: () => void }) => {
  const { attributes } = data
  const { Picture } = attributes
  const imgHero = !!Picture.data ? Picture.data?.attributes.url : null
  const { colorScheme } = useColorScheme()

  return (
    <Box
      justifyContent="center"
      alignItems="center"
      width={'100%'}
      height={390}
      style={{
        overflow: 'hidden',
        marginTop: -60,
      }}
    >
      {imgHero ? (
        <Image
          resizeMethod="resize"
          resizeMode="cover"
          source={{ uri: imgHero }}
          style={{ width: '100%', height: '100%' }}
        />
      ) : (
        <Box
          style={{ width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' }}
        >
          <Text.H1Bold>
            {attributes.name
              .split(' ')
              .map((i, inx) => (inx < 2 ? i[0] : ''))
              .join('')
              .toUpperCase()}
          </Text.H1Bold>
          <Absolute top={0} left={0} width={'100%'} height={'100%'} zIndex={-1}>
            <GradientBox
              height={'100%'}
              width={'100%'}
              colors={[
                addAlphaToColor(switchColor(colorScheme, 'body_secondary_bg'), 'transparent'),
                addAlphaToColor(switchColor(colorScheme, 'body_primary_bg'), 50),
              ]}
            />
          </Absolute>
        </Box>
      )}
    </Box>
  )
}
