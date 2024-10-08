import { TextVariant } from '@Evolui/design-system'

type VariantStyle = {
  fontFamily: Fonts
  fontSize: FontSizes
  lineHeights: LineHeights
}

export const textVariants: { [key in TextVariant]: VariantStyle } = {
  H1: {
    fontFamily: 'regular',
    fontSize: '3xl',
    lineHeights: '3xl',
  },
  H1Bold: {
    fontFamily: 'bold',
    fontSize: '3xl',
    lineHeights: '3xl',
  },
  H2: {
    fontFamily: 'regular',
    fontSize: '2xl',
    lineHeights: '2xl',
  },
  H2Bold: {
    fontFamily: 'bold',
    fontSize: '2xl',
    lineHeights: '2xl',
  },
  H3: {
    fontFamily: 'regular',
    fontSize: 'xl',
    lineHeights: 'xl',
  },
  H3Bold: {
    fontFamily: 'bold',
    fontSize: 'xl',
    lineHeights: 'xl',
  },
  H4: {
    fontFamily: 'regular',
    fontSize: 'lg',
    lineHeights: 'lg',
  },
  H4Bold: {
    fontFamily: 'bold',
    fontSize: 'lg',
    lineHeights: 'lg',
  },
  H5: {
    fontFamily: 'regular',
    fontSize: 'sm',
    lineHeights: 'sm',
  },
  H5Bold: {
    fontFamily: 'bold',
    fontSize: 'sm',
    lineHeights: 'sm',
  },
  H6: {
    fontFamily: 'regular',
    fontSize: 'xs',
    lineHeights: 'xs',
  },
  H6Bold: {
    fontFamily: 'bold',
    fontSize: 'xs',
    lineHeights: 'xs',
  },
  Subtitle: {
    fontFamily: 'regular',
    fontSize: 'lg',
    lineHeights: 'lg',
  },
  SubtitleBold: {
    fontFamily: 'bold',
    fontSize: 'lg',
    lineHeights: 'lg',
  },
  Body: {
    fontFamily: 'regular',
    fontSize: 'md',
    lineHeights: 'md',
  },
  BodyBold: {
    fontFamily: 'bold',
    fontSize: 'md',
    lineHeights: 'md',
  },
  Caption: {
    fontFamily: 'regular',
    fontSize: 'sm',
    lineHeights: 'sm',
  },
  CaptionBold: {
    fontFamily: 'bold',
    fontSize: 'sm',
    lineHeights: 'sm',
  },
  Small: {
    fontFamily: 'regular',
    fontSize: 'xs',
    lineHeights: 'xs',
  },
  SmallBold: {
    fontFamily: 'bold',
    fontSize: 'xs',
    lineHeights: 'xs',
  },
  NavLabel: {
    fontFamily: 'regular',
    fontSize: 'md',
    lineHeights: 'md',
  },
  NavLabelBold: {
    fontFamily: 'bold',
    fontSize: 'md',
    lineHeights: 'md',
  },
}
