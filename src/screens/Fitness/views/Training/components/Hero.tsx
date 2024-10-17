import { Box, Icon, switchColor } from '@Evolui/design-system'
import { Image, Pressable } from 'react-native'
import { testImg } from '@Evolui/constants'
import { useColorScheme } from '@Evolui/contexts'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { TrainingIsolatedPopulate } from '@Evolui/api/strapi/training-isolateds/type'
import { useEffect, useMemo, useState } from 'react'
import { WishedTrainingData } from '@Evolui/api/firestore/wished/type'
import { isFavoriteTrainingIso } from '@Evolui/screens/Fitness/libs/isFavorite'
import { addWishedTraining, deleteWishedTraining } from '@Evolui/api/firestore/wished'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useAtom } from 'jotai'
export const Hero = ({
  data,
  trainingWished,
  program_uuid,
}: {
  data: TrainingIsolatedPopulate
  trainingWished: WishedTrainingData[] | null
  program_uuid: string | null | undefined
}) => {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)

  const { colorScheme } = useColorScheme()

  const { goToTrainingViews } = useNavigateTo()

  const ImgUri = useMemo(() => data?.attributes.Picture.data?.attributes.url, [data])
  const [wished, setWished] = useState(false)

  useEffect(() => setWished(isFavoriteTrainingIso(data.attributes.uuid, trainingWished!)), [])

  const handleWishItem = () => {
    if (wished) {
      deleteWishedTraining({
        training_uuid: data.attributes.uuid,
        user_uuid: appStore?.user?.user_uuid!,
      }).then((response) => {
        if (response) {
          setWished(false)
        }
      })
    } else {
      addWishedTraining({
        training_uuid: data.attributes.uuid,
        user_uuid: appStore?.user?.user_uuid!,
      }).then((response) => {
        if (response) {
          setWished(true)
        }
      })
    }
  }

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
        source={ImgUri ? { uri: ImgUri } : testImg}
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
        <Pressable onPress={handleWishItem}>
          <Box
            p={8}
            borderRadius={60}
            style={{
              backgroundColor: switchColor(colorScheme, 'btn_secondary_bg'),
            }}
          >
            <Icon
              name={wished ? 'heart-fill' : 'heart-line'}
              size={20}
              color={switchColor(colorScheme, 'btn_secondary_text')}
            />
          </Box>
        </Pressable>

        {!program_uuid && (
          <Pressable onPress={() => goToTrainingViews({ subView: 'training-calendar' })}>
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
          </Pressable>
        )}
      </Box>
    </Box>
  )
}
