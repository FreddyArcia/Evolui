type Alpha = 'transparent' | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90
type CategoryColor = 'body' | 'btn' | 'tab'
type BodySubCategoryColor = 'primary' | 'secondary' | 'contrast'
type BtnSubCategoryColor = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link'
type SubCategoryColor = BodySubCategoryColor | BtnSubCategoryColor
type Atributes = 'bg' | 'title' | 'subtitle' | 'text' | 'icon' | 'border'

type Color =
  | 'brand_primary_color'

  | 'body_primary_bg'
  | 'body_primary_title'
  | 'body_primary_subtitle'
  | 'body_primary_text'
  | 'body_primary_icon'
  | 'body_primary_border'

  | 'body_secondary_bg'
  | 'body_secondary_title'
  | 'body_secondary_subtitle'
  | 'body_secondary_text'
  | 'body_secondary_icon'
  | 'body_secondary_border'

  | 'body_contrast_bg'
  | 'body_contrast_title'
  | 'body_contrast_subtitle'
  | 'body_contrast_text'
  | 'body_contrast_icon'
  | 'body_contrast_border'

  | 'btn_primary_bg'
  | 'btn_primary_text'
  | 'btn_primary_border'

  | 'btn_secondary_bg'
  | 'btn_secondary_text'
  | 'btn_secondary_border'

  | 'btn_outline_bg'
  | 'btn_outline_text'
  | 'btn_outline_border'

  | 'btn_ghost_bg'
  | 'btn_ghost_text'
  | 'btn_ghost_border'

  | 'btn_link_bg'
  | 'btn_link_text'
  | 'btn_link_border'

  | 'btn_disabled_bg'
  | 'btn_disabled_text'
  | 'btn_disabled_border'

  | 'btn_icon_bg'
  | 'btn_icon_text'
  | 'btn_icon_border'
  
  | 'tab_primary_bg'
  | 'tab_primary_text'
  | 'tab_primary_border'

  | 'tab_secondary_bg'
  | 'tab_secondary_text'
  | 'tab_secondary_border'

  | 'field_primary_bg'
  | 'field_primary_text'
  | 'field_primary_border'

  | 'field_secondary_bg'
  | 'field_secondary_text'
  | 'field_secondary_border'
  
  | 'field_ghost_bg'
  | 'field_ghost_text'
  | 'field_ghost_border'

interface ModeColor {
  [Category: string]: {
    [SubCategory: string]: {
      [Atribute: string]: string
    }
  }
}
