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
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { useEffect, useState } from 'react'
import { addWishedProgram, deleteWishedProgram } from '@Evolui/api/firestore/wished'
import { useAtom } from 'jotai'
import { AppStore, appStoreAtom } from '@Evolui/store'

export const ProgramItem = ({
  data,
  isFavorite,
  onCallBack,
}: {
  data?: ProgramPopulate
  isFavorite?: boolean
  onCallBack: () => void
}) => {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const [wished, setWished] = useState(isFavorite)
  const { colorScheme } = useColorScheme()
  const { goToFitnessViews } = useNavigateTo()

  useEffect(() => setWished(isFavorite), [isFavorite])

  if (!data) {
    return
  }
  const { attributes } = data
  const { beginner_level, middle_level, advanced_level, Picture, uuid } = attributes
  const weeks = beginner_level?.length! + middle_level?.length! + advanced_level?.length! ?? 0

  const image = { uri: Picture?.data?.attributes.url } ?? imgPrograms

  const handleWishItem = () => {
    if (wished) {
      deleteWishedProgram({
        program_uuid: uuid,
        user_uuid: appStore?.user?.user_uuid!,
      }).then((response) => {
        if (response) {
          setWished(false)
        }
        onCallBack()
      })
    } else {
      addWishedProgram({
        program_uuid: uuid,
        user_uuid: appStore?.user?.user_uuid!,
      }).then((response) => {
        if (response) {
          setWished(true)
        }
        onCallBack()
      })
    }
  }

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
              addAlphaToColor(themeColors.black, 10),
              addAlphaToColor(themeColors.black, 40),
            ]}
          />
        </Absolute>
        <Absolute top={0} left={0} zIndex={2} style={{ height: '100%', width: '100%' }}>
          <Absolute
            right={0}
            top={0}
            alignItems="flex-end"
            justifyContent="flex-start"
            style={{
              paddingBottom: 0,
              height: 60,
              width: 68,
              zIndex: 2,
            }}
          >
            <Pressable
              onPress={handleWishItem}
              style={{
                paddingVertical: 12,
                paddingHorizontal: 16,
                height: '100%',
                width: '100%',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Box
                p={8}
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
          <Pressable
            style={{ flex: 1, zIndex: 1 }}
            onPress={() => {
              console.log('attributes?.uuid:', attributes?.uuid!, (data as any)?.uuid!)
              goToFitnessViews({
                subView: 'programs',
                params: { program_uuid: attributes?.uuid! || (data as any)?.uuid! },
              })
            }}
          >
            <Box
              flex={1}
              alignItems="flex-start"
              justifyContent="flex-end"
              style={{
                gap: 4,
                paddingVertical: 12,
                paddingHorizontal: 16,
              }}
            >
              <Text.BodyBold color={switchColor(colorScheme, 'body_contrast_text')}>
                {attributes?.Name ?? 'Title'}
              </Text.BodyBold>
              <Box
                style={{
                  width: 'auto',
                  borderRadius: 16,
                  paddingVertical: 4,
                  paddingHorizontal: 10,
                  backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
                }}
              >
                <Text.Small color={switchColor(colorScheme, 'body_secondary_text')}>
                  {weeks} semanas
                </Text.Small>
              </Box>
            </Box>
          </Pressable>
        </Absolute>
      </Box>
    </Box>
  )
}
