import { Box } from '@Evolui/design-system/components/Box'
import { useSafeAreaInsets } from '@Evolui/hooks'
import {
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
  BottomSheetView,
} from '@gorhom/bottom-sheet'
import { RefObject, useCallback } from 'react'
import { Dimensions } from 'react-native'
import { BottomSheetHeader } from './BottomSheetHeader'
import { BottomSheetContext } from './BottomSheetContext'
import { CurrenViewType } from '@Evolui/screens/TrainingCalendar/component/type'

const screenHeight = Dimensions.get('screen').height

type Props = {
  bottomSheetRef: RefObject<BottomSheetModal>
  children: JSX.Element | JSX.Element[]
  title?: string
  showCloseButton?: boolean
  numberOfTitleLines?: number
  rigthIcon?: React.ReactNode
  titleNode?: React.ReactNode
}

export { BottomSheetScrollView }

export const BottomSheet = ({
  children,
  title,
  showCloseButton = true,
  numberOfTitleLines,
  bottomSheetRef,
  rigthIcon,
  titleNode,
}: Props) => {
  const { top } = useSafeAreaInsets()

  const handleClose = useCallback(() => {
    bottomSheetRef?.current?.snapToPosition(-1)
  }, [bottomSheetRef])

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop {...props} disappearsOnIndex={-1} appearsOnIndex={0} />
    ),
    []
  )

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      snapPoints={[screenHeight]}
      backdropComponent={renderBackdrop}
      enableDynamicSizing
    >
      <BottomSheetView>
        <BottomSheetHeader
          title={title}
          titleNode={titleNode}
          rigthIcon={rigthIcon}
          numberOfLines={numberOfTitleLines}
          showCloseButton={showCloseButton}
          onClose={handleClose}
        />
        {children}
      </BottomSheetView>
    </BottomSheetModal>
  )
}
