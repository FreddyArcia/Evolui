import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types'
import { RefObject, createContext, useContext } from 'react'

export const BottomSheetContext = createContext<{
  bottomSheetRef: RefObject<BottomSheetModalMethods>
} | null>(null)

export const useBottomSheetContext = () => useContext(BottomSheetContext)
