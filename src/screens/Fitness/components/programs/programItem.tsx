import { useEffect, useState } from 'react'
import { Image, Pressable } from 'react-native'
import { Absolute, Box } from '@Evolui/design-system'
import { useColorScheme } from '@Evolui/contexts'
import { imgPrograms } from '@Evolui/constants'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { addWishedProgram, deleteWishedProgram } from '@Evolui/api/firestore/wished'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { useAtom } from 'jotai'
import { GradientBoxItem, ItemBoxInfo, WishIcon } from '../generals'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { styles } from '../../styles'

export const ProgramItem = ({
  data,
  isFavorite,
  onCallBack,
}: {
  data?: ProgramPopulate
  isFavorite?: boolean
  onCallBack: () => void
}) => {
  const { colorScheme } = useColorScheme()
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const [wished, setWished] = useState(isFavorite ?? false)
  const { goToFitnessViews } = useNavigateTo()

  useEffect(() => setWished(isFavorite ?? false), [isFavorite])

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
        <GradientBoxItem />
        <Absolute top={0} left={0} zIndex={2} style={{ height: '100%', width: '100%' }} p={2}>
          <WishIcon wished={wished} onCallBack={handleWishItem} />
          <Pressable
            style={{ flex: 1, zIndex: 1 }}
            onPress={() => {
              console.log('attributes?.uuid:', uuid)
              goToFitnessViews({
                subView: 'programs',
                params: { program_uuid: uuid },
              })
            }}
          >
            <ItemBoxInfo title={attributes.Name} weeks={String(weeks)} />
          </Pressable>
        </Absolute>
      </Box>
    </Box>
  )
}
