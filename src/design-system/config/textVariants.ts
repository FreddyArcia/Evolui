import { TextVariant } from '@Evolui/design-system'

type VariantStyle = {
  fontFamily: Fonts
  fontSize: FontSizes
}

export const textVariants: { [key in TextVariant]: VariantStyle } = {
  H1: {
    fontFamily: 'regular',
    fontSize: '3xl',
  },
  H1Bold: {
    fontFamily: 'bold',
    fontSize: '3xl',
  },
  H2: {
    fontFamily: 'regular',
    fontSize: '2xl',
  },
  H2Bold: {
    fontFamily: 'bold',
    fontSize: '2xl',
  },
  H3: {
    fontFamily: 'regular',
    fontSize: 'xl',
  },
  H3Bold: {
    fontFamily: 'bold',
    fontSize: 'xl',
  },
  H4: {
    fontFamily: 'regular',
    fontSize: 'lg',
  },
  H4Bold: {
    fontFamily: 'bold',
    fontSize: 'lg',
  },
  H5: {
    fontFamily: 'regular',
    fontSize: 'sm',
  },
  H5Bold: {
    fontFamily: 'bold',
    fontSize: 'sm',
  },
  H6: {
    fontFamily: 'regular',
    fontSize: 'xs',
  },
  H6Bold: {
    fontFamily: 'bold',
    fontSize: 'xs',
  },
  Subtitle: {
    fontFamily: 'regular',
    fontSize: 'lg',
  },
  SubtitleBold: {
    fontFamily: 'bold',
    fontSize: 'lg',
  },
  Body: {
    fontFamily: 'regular',
    fontSize: 'md',
  },
  BodyBold: {
    fontFamily: 'bold',
    fontSize: 'md',
  },
  Small: {
    fontFamily: 'regular',
    fontSize: 'xs',
  },
  SmallBold: {
    fontFamily: 'bold',
    fontSize: 'xs',
  },
  Caption: {
    fontFamily: 'regular',
    fontSize: 'sm',
  },
  CaptionBold: {
    fontFamily: 'bold',
    fontSize: 'sm',
  },
  NavLabel: {
    fontFamily: 'regular',
    fontSize: 'md',
  },
  NavLabelBold: {
    fontFamily: 'bold',
    fontSize: 'md',
  },
}
