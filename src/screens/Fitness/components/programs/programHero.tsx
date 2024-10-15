import { Box, Icon, switchColor } from '@Evolui/design-system'
import { Image, Pressable } from 'react-native'
import { testImg } from '@Evolui/constants'
import { useColorScheme } from '@Evolui/contexts'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { useEffect, useState } from 'react'
import { useGetWishedProgram } from '@Evolui/hooks/api/wishedList/useGetWishedProgram'
import { useAtom } from 'jotai'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { addWishedProgram, deleteWishedProgram } from '@Evolui/api/firestore/wished'
import { currentActiveProgramAtom } from '@Evolui/store/fitness/currentActiveProgram'

export const ProgramHero = ({ data }: { data: ProgramPopulate; onCallBack: () => void }) => {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const [currentActiveProgram, setCurrentActiveProgramAtom] = useAtom(currentActiveProgramAtom)

  const { attributes } = data
  const { Picture, uuid } = attributes
  const imgHero = Picture.data?.attributes.url ?? testImg
  const { colorScheme } = useColorScheme()

  const [isCurrentActiveProgram, setIsCurrentActiveProgram] = useState<boolean | null>(null)

  const { goToFitnessViews } = useNavigateTo()

  const { isProgramWished } = useGetWishedProgram()

  const [wished, setWished] = useState(false)

  const handleWishItem = async () => {
    if (wished) {
      await deleteWishedProgram({
        program_uuid: uuid,
        user_uuid: appStore?.user?.user_uuid!,
      }).then((response) => {
        if (response) setWished(false)
      })
    } else {
      await addWishedProgram({
        program_uuid: uuid,
        user_uuid: appStore?.user?.user_uuid!,
      }).then((response) => {
        if (response) setWished(true)
      })
    }
    await isProgramWished({
      program_uuid: data.attributes.uuid,
      reload: true,
    }).then((r) => setWished(r))
  }

  useEffect(() => {
    isProgramWished({
      program_uuid: data.attributes.uuid,
    }).then((r) => setWished(r))
  }, [])

  useEffect(() => {
    if (
      currentActiveProgram &&
      currentActiveProgram.activeProgram.attributes.uuid === data.attributes.uuid
    ) {
      setIsCurrentActiveProgram(true)
    } else {
      setIsCurrentActiveProgram(false)
    }
  }, [])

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

        {isCurrentActiveProgram && (
          <Pressable
            onPress={() =>
              goToFitnessViews({ subView: 'programs', nestedView: 'reschedule-fitness-calendar', params: {program_uuid: data.attributes.uuid} })
            }
          >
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
