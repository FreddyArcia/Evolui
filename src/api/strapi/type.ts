export interface StrapiImageData {
  data: {
    id: number
    attributes: ImageAttributes
  } | null
}

interface ImageAttributes {
  name: string
  alternativeText: null
  caption: null
  width: number
  height: number
  formats: ImageAttributesFormats
  hash: string
  ext: string
  mime: string
  size: number
  url: string
  previewUrl: string | null
  provider: string
  provider_metadata: string | null
  createdAt: string
  updatedAt: string
}

type ImageAttributesFormats = {
  [key in 'small' | 'medium' | 'thumbnail']: {
    ext: string
    url: string
    hash: string
    mime: string
    name: string
    path: string | null
    size: number
    width: number
    height: number
    sizeInBytes: number
  }
}

export interface StrapiVideoData {
  data: {
    id: number
    attributes: VideoAttributes
  }
}

interface VideoAttributes {
  name: string
  alternativeText: string | null
  caption: string | null
  width: string | null
  height: string | null
  formats: string | null
  hash: string
  ext: string
  mime: string
  size: number
  url: string
  previewUrl: null
  provider: string
  provider_metadata: string | null
  createdAt: string
  updatedAt: string
}

export interface MetaData {
  pagination: {
    page: number
    pageSize: number
    pageCount: number
    total: number
  }
}
