import { Box, Text, switchColor } from '@Evolui/design-system'
import { useColorScheme } from '@Evolui/contexts'
import { Image, Pressable } from 'react-native'
import { TrainerPopulate } from '@Evolui/api/strapi/trainers/type'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'

export const TrainerItem = ({ data }: { data?: TrainerPopulate }) => {
  const { colorScheme } = useColorScheme()
  const { goToFitnessViews } = useNavigateTo()

  if (!data) {
    return
  }

  const { attributes } = data
  const { Picture, uuid } = attributes
  const image = Picture?.data ? { uri: Picture?.data?.attributes.url } : null

  return (
    <Pressable
      onPress={() => {
        console.log('[goToFitnessViews training_uuid]:',uuid)
        goToFitnessViews({
          subView: 'trainers',
          nestedView: 'detail',
          params: { trainer_uuid: uuid},
        })
      }}
    >
      <Box
        alignItems="center"
        style={[{ gap: 8, height: 'auto', width: '100%', position: 'relative' }]}
      >
        {image ? (
          <Image
            resizeMethod="resize"
            resizeMode="cover"
            source={image}
            style={{ width: 88, height: 88, objectFit: 'cover', borderRadius: 46 }}
          />
        ) : (
          <Box
            justifyContent="center"
            alignItems="center"
            style={{
              width: 88,
              height: 88,
              borderRadius: 46,
              backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
            }}
          >
            <Text.H3Bold style={{ color: switchColor(colorScheme, 'brand_primary_color') }}>
              {attributes.name
                .split(' ')
                .map((i, inx) => (inx < 2 ? i[0] : ''))
                .join('')
                .toUpperCase()}
            </Text.H3Bold>
          </Box>
        )}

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
            {attributes.name
              .split(' ')
              .map((w, inx) => (inx < 2 ? w : ''))
              .join(' ')}
          </Text.Small>
        </Box>
      </Box>
    </Pressable>
  )
}
