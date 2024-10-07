import { useColorScheme } from '@Evolui/contexts'
import { Icon, switchColor } from '@Evolui/design-system'
import cssStyles from '@Evolui/styles'
import { IconNames } from '@Evolui/types/icon'
import { Text } from '@bacons/react-views'
import { Platform, StyleSheet, View } from 'react-native'

import { TabBarItemWrapper } from './TabBarItemWrapper'
import { useWidth } from '../hooks'
import { cns } from '../utils'
import { IconAtomName } from '@Evolui/components/atoms/icon/type'
import { IconAtom } from '@Evolui/components/atoms'

export function SideBarTabItem({
  children,
  icon,
  iconFocused,
  name,
  onPress,
  params,
}: Readonly<{
  children: string
  icon: IconAtomName
  iconFocused: IconAtomName
  name: string
  onPress?(): void
  params?: Record<string, string>
}>) {
  const isLarge = useWidth(1264)
  const { colorScheme } = useColorScheme()

  return (
    <TabBarItemWrapper {...{ name, onPress, params }} id={name} style={jsStyles.sidebarTabItem}>
      {({ focused, hovered }) => (
        <View
          style={[
            jsStyles.sidebarItemContainer,
            hovered && {
              backgroundColor: switchColor(colorScheme, 'btn_secondary_bg'),
            },
          ]}
        >
          <View
            style={[
              jsStyles.sidebarIconContainer,
              hovered && {
                transform: [{ scale: 1.1 }],
              },
            ]}
          >
            <IconAtom
              name={focused ? iconFocused : icon}
              size={24}
              color={
                focused
                  ? switchColor(colorScheme, 'body_primary_icon')
                  : switchColor(colorScheme, 'body_secondary_icon')
              }
            />
            {/* <Icon
              name={focused ? iconFocused : icon}
              size={24}
              color={
                focused
                  ? switchColor(colorScheme, 'body_primary_icon')
                  : switchColor(colorScheme, 'body_secondary_icon')
              }
            /> */}
          </View>

          <Text
            style={[
              jsStyles.sidebarItemText,
              Platform.select({
                default: {
                  display: isLarge ? 'flex' : 'none',
                },
                web: cns(cssStyles.sideBarTabItemText),
              }),
              {
                color: switchColor(colorScheme, 'btn_secondary_text'),
              },
              focused && jsStyles.fontBold,
            ]}
          >
            {children}
          </Text>
        </View>
      )}
    </TabBarItemWrapper>
  )
}

const jsStyles = StyleSheet.create({
  fontBold: { fontWeight: 'bold' },
  sidebarIconContainer: Platform.select({
    default: { padding: 0 },
    web: {
      transitionDuration: '150ms',
      transitionProperty: ['transform'],
      transitionTimingFunction: 'cubic-bezier(0.17, 0.17, 0, 1)',
    },
  }),
  sidebarItemContainer: {
    alignItems: 'center',
    borderRadius: 8,
    flexDirection: 'row',
    padding: 8,
    ...Platform.select({
      web: {
        transitionDuration: '200ms',
        transitionProperty: ['background-color', 'box-shadow'],
      },
    }),
  },
  sidebarItemText: {
    fontSize: 16,
    lineHeight: 24,
    marginLeft: 16,
    marginRight: 16,
  },
  sidebarTabItem: {
    paddingVertical: 4,
    width: '100%',
  },
})
