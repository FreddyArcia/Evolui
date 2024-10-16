import Svg, { Path } from 'react-native-svg'

export const CheckMarkIcon = ({ size, color }: { size: number; color: string }) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 15 15">
      <Path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M12.1571 3.15951C12.5366 3.49157 12.5751 4.0684 12.243 4.44789L6.118 11.4479C5.95159 11.6381 5.71381 11.7508 5.46125 11.7592C5.20869 11.7676 4.96393 11.671 4.78525 11.4923L2.16025 8.86727C1.80368 8.5107 1.80368 7.9326 2.16025 7.57603C2.51681 7.21946 3.09492 7.21946 3.45148 7.57603L5.38639 9.51094L10.8687 3.24541C11.2008 2.86591 11.7776 2.82746 12.1571 3.15951Z"
        fill={color}
      />
    </Svg>
  )
}
