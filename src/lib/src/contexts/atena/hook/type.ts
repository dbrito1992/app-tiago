export type FileSystemType = {
  id: number | string
  url: string
  title: string
  length: string
  fileName?: string
  guid?: string
  fileType: string
  file?: File
  defaultImage?: string
  mobile?: FileSystemType[]
}

export type DynamicSection<JsonContent> = {
  id: string
  enabled: boolean
  ref: string
  videoUrl: string
  linkUrl: string
  linkText: string;
  jsonContent: JsonContent;
  images: FileSystemType[]
}

export type DynamicSectionResult<JsonContent = any> = Partial<
  DynamicSection<JsonContent> & {
    title: string
    subtitle: string
    description: string
    linkText: string
    linkSvg: string
    linkTarget: string
    availableLanguages?: Array<{ symbol: string; id: string; image: any[]; main: boolean }>
  }
> 