import { Box, switchColor } from '@Evolui/design-system'
import { testImg } from '@Evolui/constants'
import { Image } from 'react-native'
import VideoPlayer from '@Evolui/components/atoms/Videos'
import { useState } from 'react'
import { AlternativeTraining, RoundTraining } from '@Evolui/api/training/type'
import { ItemList2Actions } from '@Evolui/components/atoms/ItemList2Actions'
import { SetData } from '@Evolui/api/strapi/training-isolateds/type'
import { ExercisesData } from '@Evolui/api/strapi/exercises/type'
import { useColorScheme } from '@Evolui/contexts'

export const ItemAccordion2Actions = ({
  alternative,
  onCallBack,
  round,
  activatedUuid,
}: {
  alternative: ExercisesData & {
    is_selected: boolean
  }
  activatedUuid: string
  round: Partial<SetData>
  onCallBack: (id: number) => void
}) => {
  const [itemOpen, setItemOpen] = useState(false)
  const { colorScheme } = useColorScheme()

  if (!alternative) {
    return
  }
  const thumbnail = alternative.Main_exercise.data?.attributes.Thumbnail.data?.attributes.url
  const video = alternative.Main_exercise.data?.attributes.video_thumbnail.data.attributes.url

  return (
    <Box>
      <Box
        overflow="hidden"
        flexDirection="row"
        alignItems="center"
        style={{ gap: 8 }}
        justifyContent="space-between"
        width={'100%'}
        backgroundColor={
          alternative.is_selected ? switchColor(colorScheme, 'tab_secondary_bg') : undefined
        }
      >
        <ItemList2Actions
          round={round}
          onOpenAction={() => {
            setItemOpen(!itemOpen)
          }}
          onCallBack={() => {
            onCallBack(alternative.id)
          }}
          alternative={alternative}
          isActiveItem={activatedUuid === alternative.Main_exercise.data?.attributes.uuid}
          isActiveIcon={itemOpen}
        />
      </Box>

      {itemOpen && (!!thumbnail || !!video) && (
        <Box width={'100%'} height={320} p={8}>
          <Box borderRadius={12} overflow="hidden">
            {!!thumbnail && !video && (
              <Image
                resizeMethod="resize"
                resizeMode="cover"
                source={thumbnail ? { uri: thumbnail } : testImg}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            )}
            {!!video && <VideoPlayer videoUri={video} thumbnailUri={thumbnail!} />}
          </Box>
        </Box>
      )}
    </Box>
  )
}
