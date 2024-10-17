import { Box } from '@Evolui/design-system'
import { testImg } from '@Evolui/constants'
import { Image } from 'react-native'
import VideoPlayer from '@Evolui/components/atoms/Videos'
import { useState } from 'react'
import { AlternativeTraining, RoundTraining } from '@Evolui/api/training/type'
import { ItemList2Actions } from '@Evolui/components/atoms/ItemList2Actions'

export const ItemAccordion2Actions = ({
  alternative,
  onCallBack,
  round,
  activatedId
}: {
  alternative: AlternativeTraining
  activatedId: number
  round: RoundTraining
  onCallBack: (id: number) => void
}) => {
  const [itemOpen, setItemOpen] = useState(false)

  if (!alternative) {
    return
  }

  return (
    <Box>
      <Box
        overflow="hidden"
        flexDirection="row"
        alignItems="center"
        style={{ gap: 8 }}
        justifyContent="space-between"
        width={'100%'}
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
          isActiveItem={activatedId === alternative.id}
          isActiveIcon={itemOpen}
        />
      </Box>

      {itemOpen && (!!alternative.resource?.thumbnail || !!alternative.resource?.video_thumbnail) && (
        <Box width={'100%'} height={320} p={8}>
          <Box borderRadius={12} overflow="hidden">
            {!!alternative.resource?.thumbnail && !alternative.resource?.video_thumbnail && (
              <Image
                resizeMethod="resize"
                resizeMode="cover"
                source={
                  alternative.resource?.thumbnail
                    ? { uri: alternative.resource?.thumbnail }
                    : testImg
                }
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            )}
            {!!alternative.resource?.video_thumbnail && (
              <VideoPlayer
                videoUri={alternative.resource?.video_thumbnail}
                thumbnailUri={alternative.resource?.thumbnail!}
              />
            )}
          </Box>
        </Box>
      )}
    </Box>
  )
}
