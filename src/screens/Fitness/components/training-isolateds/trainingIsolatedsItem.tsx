import {
  Absolute,
  Box,
  Text,
  GradientBox,
  addAlphaToColor,
  switchColor,
  themeColors,
  Icon,
  Row,
} from '@Evolui/design-system'
import { styles } from '../../styles'
import { useColorScheme } from '@Evolui/contexts'
import { Image } from 'react-native'
import { imgPrograms } from '@Evolui/constants'
import { Pressable } from '@bacons/react-views'
import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { useState } from 'react'

export const TrainingIsolatedsItem = ({
  data,
  isFavorite,
}: {
  data?: TrainingIsolatedPopulate
  isFavorite?: boolean
}) => {
  const { colorScheme } = useColorScheme()
  const [wished, setWished] = useState(isFavorite)

  if (!data) {
    return
  }

  const { attributes } = data
  const { Time, Picture, Level } = attributes

  const image = { uri: Picture?.data?.attributes.url } ?? imgPrograms

  // useEffect(() => {
  //   if (data) console.log('[TrainingIsolatedsItem]', data)
  // }, [data])

  return (
    <Box>
      <Box style={[styles(colorScheme).card, { height: 182, width: '100%', position: 'relative' }]}>
        <Image
          resizeMethod="resize"
          resizeMode="cover"
          source={image}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <Absolute bottom={0} left={0} zIndex={1} style={{ height: '80%', width: '100%' }}>
          <GradientBox
            height={'100%'}
            width={'100%'}
            colors={[
              addAlphaToColor(themeColors.gray[900], 'transparent'),
              addAlphaToColor(themeColors.black, 20),
              addAlphaToColor(themeColors.black, 50),
            ]}
          />
        </Absolute>
        <Absolute top={0} left={0} zIndex={2} style={{ height: '100%', width: '100%' }}>
          <Absolute
            right={8}
            top={8}
            alignItems="flex-end"
            justifyContent="flex-start"
            style={{
              height: 36,
              width: 36,
              zIndex: 2,
            }}
          >
            <Pressable
              onPress={() => {}}
              style={{
                height: '100%',
                width: '100%',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Box
                borderRadius={60}
                alignItems="center"
                justifyContent="center"
                style={{
                  backgroundColor: switchColor(colorScheme, 'btn_secondary_bg'),
                  width: 36,
                  height: 36,
                }}
              >
                <Icon
                  name={wished ? 'heart-fill' : 'heart-line'}
                  size={20}
                  color={switchColor(colorScheme, 'btn_secondary_text')}
                />
              </Box>
            </Pressable>
          </Absolute>
          <Absolute
            left={8}
            top={8}
            alignItems="flex-end"
            justifyContent="flex-start"
            style={{
              paddingBottom: 0,
              height: 26,
              width: 56,
              zIndex: 2,
            }}
          >
            <Row
              borderRadius={12}
              alignItems="center"
              justifyContent="center"
              style={{
                backgroundColor: switchColor(colorScheme, 'btn_secondary_bg'),
                width: 56,
                height: 24,
              }}
            >
              <Icon
                name="checkbox-blank-circle-fill"
                size={16}
                color={Level === '' ? switchColor(colorScheme, 'body_contrast_bg') : '#C7C6C4'}
              />
              <Icon
                name="checkbox-blank-circle-fill"
                size={16}
                color={Level === '' ? switchColor(colorScheme, 'brand_primary_color') : '#C7C6C4'}
              />
              <Icon
                name="checkbox-blank-circle-fill"
                size={16}
                color={Level === '' ? switchColor(colorScheme, 'brand_primary_color') : '#C7C6C4'}
              />
            </Row>
          </Absolute>
          <Box
            flex={1}
            alignItems="flex-start"
            justifyContent="flex-end"
            style={{
              gap: 4,
              padding: 8
            }}
          >
            <Text.CaptionBold color={switchColor(colorScheme, 'body_contrast_text')}>
              {attributes.Name}
            </Text.CaptionBold>
            <Box
              style={{
                width: 'auto',
                borderRadius: 16,
                paddingVertical: 3,
                paddingBottom: 1,
                paddingHorizontal: 10,
                backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
              }}
            >
              <Text.SmallBold color={switchColor(colorScheme, 'body_secondary_text')}>
                {Time} min
              </Text.SmallBold>
            </Box>
          </Box>
        </Absolute>
      </Box>
    </Box>
  )
}
