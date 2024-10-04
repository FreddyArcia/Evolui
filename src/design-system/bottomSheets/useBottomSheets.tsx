import { BottomSheetModal } from '@gorhom/bottom-sheet'
import { useCallback, useEffect, useRef, useState } from 'react'
import { BottomSheet } from './BottomSheet'
import { Dimensions, Keyboard } from 'react-native'
import { CurrenViewType } from '@Evolui/screens/TrainingCalendar/component/type'

export const useBottomSheet = ({
  title,
  openOnInit,
  rigthIcon,
  titleNode,
}: {
  title?: string | undefined
  openOnInit?: boolean
  rigthIcon?: React.ReactNode
  titleNode?: React.ReactNode
}) => {
  const bottomSheetRef = useRef<BottomSheetModal>(null)
  const { height } = Dimensions.get('window')
  const [keyboardVisible, setKeyboardVisible] = useState(false)

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => {
      setKeyboardVisible(true)
    })
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardVisible(false)
    })
    return () => {
      keyboardDidHideListener.remove()
      keyboardDidShowListener.remove()
    }
  }, [])

  const bottomSheetComponentRenderFunction = (children: JSX.Element | JSX.Element[]) => {
    return (
      <BottomSheet rigthIcon={rigthIcon} title={title} titleNode={titleNode} bottomSheetRef={bottomSheetRef}>
        {children}
      </BottomSheet>
    )
  }

  const presentBottomSheet = useCallback(() => {
    bottomSheetRef.current?.present?.()
  }, [])

  useEffect(() => {
    if (openOnInit) {
      presentBottomSheet()
    }
  }, [openOnInit, presentBottomSheet])

  return {
    bottomSheetComponentRenderFunction,
    presentBottomSheet,
    height,
    keyboardVisible,
    bottomSheetRef,
  }
}
