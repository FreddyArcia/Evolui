import { useState } from 'react'
import { Image, Pressable } from 'react-native'
import { Absolute, Box, switchColor, Icon, Row } from '@Evolui/design-system'
import { useColorScheme } from '@Evolui/contexts'
import { imgPrograms } from '@Evolui/constants'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { addWishedTraining, deleteWishedTraining } from '@Evolui/api/firestore/wished'
import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { useAtom } from 'jotai'
import { GradientBoxItem, ItemBoxInfo, WishIcon } from '../generals'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { styles } from '../../styles'

export const TrainingIsolatedsItem = ({
  data,
  isFavorite,
  onCallBack,
}: {
  data?: TrainingIsolatedPopulate
  isFavorite?: boolean
  onCallBack: () => void
}) => {
  const { colorScheme } = useColorScheme()
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const [wished, setWished] = useState(isFavorite ?? false)
  const { goToFitnessViews } = useNavigateTo()

  if (!data) {
    return
  }

  const { attributes } = data
  const { Time, Picture, Level, uuid } = attributes

  const image = { uri: Picture?.data?.attributes.url } ?? imgPrograms

  const handleWishItem = () => {
    if (wished) {
      deleteWishedTraining({
        training_uuid: uuid,
        user_uuid: appStore?.user?.user_uuid!,
      }).then((response) => {
        if (response) {
          setWished(false)
        }
        onCallBack()
      })
    } else {
      addWishedTraining({
        training_uuid: uuid,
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
        <GradientBoxItem />
        <Absolute top={0} left={0} zIndex={2} style={{ height: '100%', width: '100%' }}>
          <WishIcon wished={wished} onCallBack={handleWishItem} />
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
                color={
                  Level === 'Avançado' || Level === 'Intermédio' || Level === 'Iniciante'
                    ? switchColor(colorScheme, 'body_primary_title')
                    : '#C7C6C4'
                }
              />
              <Icon
                name="checkbox-blank-circle-fill"
                size={16}
                color={
                  Level === 'Avançado' || Level === 'Intermédio'
                    ? switchColor(colorScheme, 'body_primary_title')
                    : '#C7C6C4'
                }
              />
              <Icon
                name="checkbox-blank-circle-fill"
                size={16}
                color={
                  Level === 'Avançado' ? switchColor(colorScheme, 'body_primary_title') : '#C7C6C4'
                }
              />
            </Row>
          </Absolute>
          <Pressable
            style={{ flex: 1, zIndex: 1 }}
            onPress={() => {
              console.log('attributes?.uuid:', uuid)
              // goToFitnessViews({
              //   subView: 'programs',
              //   params: { program_uuid: attributes?.uuid! || (data as any)?.uuid! },
              // })
            }}
          >
            <ItemBoxInfo title={attributes.Name} time={String(Time)} />
          </Pressable>
        </Absolute>
      </Box>
    </Box>
  )
}
