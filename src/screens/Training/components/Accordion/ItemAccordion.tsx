import { Box, Button, Icon, Text } from '@Evolui/design-system'
import { testImg } from '@Evolui/constants'
import { Image } from 'react-native'
import { Dispatch, SetStateAction, useMemo } from 'react'
import { TrainingStageType } from '@Evolui/api/training/type'
import VideoPlayer from '@Evolui/components/atoms/Videos'
import { ItemList } from '@Evolui/components/atoms/ItemList'

export const ItemAccordion = ({
  id,
  accorfionState,
  setAccorfionState,
  data,
}: {
  id: number
  accorfionState: number
  setAccorfionState: Dispatch<SetStateAction<number>>
  data: TrainingStageType
}) => {
  const open = useMemo(() => {
    return accorfionState === id
  }, [accorfionState])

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
        <ItemList
          onCallBack={() => {
            if (open) {
              setAccorfionState(0)
            } else {
              setAccorfionState(id)
            }
          }}
          isActiveItem={data.is_active!}
          needArrowIcon
          isActiveIcon={open}
          data={data}
        />
      </Box>

      {open && (!!data.resource?.thumbnail || !!data.resource?.video) && (
        <Box width={'100%'} height={320} p={8}>
          <Box borderRadius={12} overflow="hidden">
            {!!data.resource?.thumbnail && !data.resource?.video && (
              <Image
                resizeMethod="resize"
                resizeMode="cover"
                source={data.resource?.thumbnail ? { uri: data.resource?.thumbnail } : testImg}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            )}
            {!!data.resource?.video && (
              <VideoPlayer
                videoUri={data.resource?.video}
                thumbnailUri={data.resource?.thumbnail!}
              />
            )}
          </Box>
        </Box>
      )}
    </Box>
  )
}
