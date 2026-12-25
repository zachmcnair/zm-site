import dimensions from './image-dimensions.json'

const bySource: Record<string, { width: number; height: number }> = dimensions

export function imageDimensions(src?: string) {
  return src ? bySource[src] : undefined
}
