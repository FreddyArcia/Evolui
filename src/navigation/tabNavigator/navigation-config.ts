import { IconAtomName } from '@Evolui/components/atoms/icon/type'
import { switchColor, themeColors } from '@Evolui/design-system'
import { IconNames } from '@Evolui/types/icon'
import { hex2rgba } from '@Evolui/utils'


type Tab = {
  displayedName: string
  icon: IconAtomName
  iconFocused: IconAtomName
  id: string
  name: string
  params?: Record<string, string>
}
type Tabs = Tab[]

// name with '/' at the begging will not be resolved as 'bottom tab', will be as usual screen
export const upperSideTabs: Tabs = [
  {
    displayedName: 'Início',
    icon: 'home-evolui',
    iconFocused: 'home-evolui',
    id: 'home',
    name: 'home',
  },
  {
    displayedName: 'Fitness',
    icon: 'dumbbells-evolui',
    iconFocused: 'dumbbells-evolui',
    id: 'fitness',
    name: 'fitness',
  },
  {
    displayedName: 'Nutrition',
    icon: 'apple-evolui',
    iconFocused: 'apple-evolui',
    id: 'nutrition',
    name: 'nutrition',
  },
  {
    displayedName: 'Progress',
    icon: 'dashboard-evolui',
    iconFocused: 'dashboard-evolui',
    id: 'progress',
    name: 'progress',
  },
  // {
  //   displayedName: 'Categories',
  //   icon: 'stack-line',
  //   iconFocused: 'stack-fill',
  //   id: 'categories',
  //   name: 'categories',
  // },
  // {
  //   displayedName: 'Example',
  //   icon: 'aliens-line',
  //   iconFocused: 'aliens-fill',
  //   id: 'example',
  //   name: 'example',
  // },
  // {
  //   displayedName: 'Settings',
  //   icon: 'settings-2-line',
  //   iconFocused: 'settings-2-fill',
  //   id: 'settings',
  //   name: 'settings',
  // },
  // {
  //   displayedName: 'Profile',
  //   icon: 'user-3-line',
  //   iconFocused: 'user-3-fill',
  //   id: 'profile',
  //   name: 'profile',
  // },

  // In case you want to navigate to screen with params you can do this like this
  // {
  //   displayedName: 'Details',
  //   icon: 'baidu-line',
  //   iconFocused: 'baidu-fill',
  //   id: 'details',
  //   name: '/home/details',
  //   params: { user: 'example@test.com' },
  // },
]

export const bottomSideTabs: Tabs = []

export const bottomTabs: Tabs = [...upperSideTabs]

export const TabColors: Record<string, ColorNames> = {
  tabIconDark: switchColor('dark', 'btn_primary_text'),
  tabIconLight: switchColor('light', 'btn_primary_text'),
} as const

export const TabColorsStrings = {
  backgroundColor: themeColors.white,
  lightGray: themeColors.transparent,
  lightGray50: hex2rgba(themeColors.gray['400'], 0.5),
  tabTextDark: themeColors.gray['100'],
  tabTextLight: themeColors.gray['400'],
  transparent: 'transparent',
  elevation: 20,
} as const
