import {
  Absolute,
  Text,
  Box,
  GradientBox,
  addAlphaToColor,
  switchColor,
  themeColors,
  Icon,
} from '@Evolui/design-system'
import { styles } from '../styles'
import { useColorScheme } from '@Evolui/contexts'
import { Image } from 'react-native'
import { imgPrograms } from '@Evolui/constants'
import { Pressable } from '@bacons/react-views'

export const Challenges = () => {
  const { colorScheme } = useColorScheme()

  return (
    <Box px={20}>
      <Box style={[styles(colorScheme).card, { height: 197, width: '100%', position: 'relative' }]}>
        <Image
          resizeMethod="resize"
          resizeMode="cover"
          source={imgPrograms}
          style={{ width: '100%', height: 197, objectFit: 'cover' }}
        />
        <Absolute top={0} left={0} zIndex={1} style={{ height: 197, width: '100%' }}>
          <GradientBox
            height={'100%'}
            width={'100%'}
            colors={[
              addAlphaToColor(themeColors.gray[200], 'transparent'),
              addAlphaToColor(themeColors.gray[200], 70),
            ]}
          />
        </Absolute>
        <Absolute top={0} left={0} zIndex={2} style={{ height: 197, width: '100%' }}>
          <Box
            flex={1}
            alignItems="flex-end"
            justifyContent="flex-start"
            style={{
              paddingVertical: 12,
              paddingHorizontal: 16,
            }}
          >
            <Pressable onPress={() => {}}>
              <Box
                p={8}
                borderRadius={60}
                style={{
                  backgroundColor: switchColor(colorScheme, 'btn_secondary_bg'),
                }}
              >
                <Icon
                  name="heart-line"
                  size={20}
                  color={switchColor(colorScheme, 'btn_secondary_text')}
                />
              </Box>
            </Pressable>
          </Box>
          <Box
            flex={1}
            alignItems="flex-start"
            justifyContent="flex-end"
            style={{
              gap: 8,
              paddingVertical: 12,
              paddingHorizontal: 16,
            }}
          >
            <Text.BodyBold color={switchColor(colorScheme, 'body_contrast_text')}>
              Título do Desafios
            </Text.BodyBold>
            <Box
              style={{
                width: 'auto',
                borderRadius: 16,
                paddingVertical: 6,
                paddingHorizontal: 12,
                backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
              }}
            >
              <Text.Small color={switchColor(colorScheme, 'body_secondary_text')}>
                20 semanas
              </Text.Small>
            </Box>
          </Box>
        </Absolute>
      </Box>
    </Box>
  )
}
