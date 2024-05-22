type Alpha = 'transparent' | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90
type CategoryColor = 'body' | 'btn'
type BodySubCategoryColor = 'primary' | 'secondary'
type BtnSubCategoryColor = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link'
type SubCategoryColor = BodySubCategoryColor | BtnSubCategoryColor
type Atributes = 'bg' | 'title' | 'subtitle' | 'text' | 'icon' | 'border'

type Color =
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

interface ModeColor {
  [Category: string]: {
    [SubCategory: string]: {
      [Atribute: string]: string
    }
  }
}
