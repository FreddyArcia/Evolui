import { Box } from '@Evolui/design-system'
import { testImg } from '@Evolui/constants'
import { Image } from 'react-native'
import VideoPlayer from '@Evolui/components/atoms/Videos'
import { useState } from 'react'
import { AlternativeTraining } from '@Evolui/api/training/typeV2'

import { ItemListV2 } from '@Evolui/components/atoms/ItemListV2'
import { useColorScheme } from '@Evolui/contexts'

export const ItemAccordionV2 = ({
  alternative,
  onCallBack,
}: {
  alternative: AlternativeTraining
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
        <ItemListV2
          onCallBack={() => {
            setItemOpen(!itemOpen)
            onCallBack(alternative.id)
          }}
          alternative={alternative}
        />
      </Box>

      {itemOpen && (!!alternative.resource?.thumbnail || !!alternative.resource?.video) && (
        <Box width={'100%'} height={320} p={8}>
          <Box borderRadius={12} overflow="hidden">
            {!!alternative.resource?.thumbnail && !alternative.resource?.video && (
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
            {!!alternative.resource?.video && (
              <VideoPlayer
                videoUri={alternative.resource?.video}
                thumbnailUri={alternative.resource?.thumbnail!}
              />
            )}
          </Box>
        </Box>
      )}
    </Box>
  )
}
