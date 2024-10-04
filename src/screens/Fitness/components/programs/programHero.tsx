import { Box, Icon, switchColor } from '@Evolui/design-system'
import { Image, Pressable } from 'react-native'
import { testImg } from '@Evolui/constants'
import { useColorScheme } from '@Evolui/contexts'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { useMemo } from 'react'

export const ProgramHero = (data: ProgramPopulate) => {

  const { attributes } = data
  const { Picture } = attributes
  const imgHero = Picture.data?.attributes.url ?? testImg
  const { colorScheme } = useColorScheme()

  const { goToTrainingViews } = useNavigateTo()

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
      <Box
        flexDirection="row"
        style={{ gap: 16 }}
        position="absolute"
        bottom={0}
        p={16}
        width={'100%'}
        justifyContent="flex-end"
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

        {/* <Pressable onPress={() => goToTrainingViews('training-calendar')}>
          <Box
            p={8}
            borderRadius={60}
            style={{
              backgroundColor: switchColor(colorScheme, 'btn_secondary_bg'),
            }}
          >
            <Icon
              name="calendar-line"
              size={20}
              color={switchColor(colorScheme, 'btn_secondary_text')}
            />
          </Box>
        </Pressable> */}
      </Box>
    </Box>
  )
}
