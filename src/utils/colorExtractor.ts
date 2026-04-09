const FALLBACK_ACCENT = '#1E9BD7'

function rgbToHex(red: number, green: number, blue: number) {
  return `#${[red, green, blue]
    .map((value) => Math.round(value).toString(16).padStart(2, '0'))
    .join('')}`
}

function getSaturation(red: number, green: number, blue: number) {
  const max = Math.max(red, green, blue)
  const min = Math.min(red, green, blue)
  if (max === 0) {
    return 0
  }

  return (max - min) / max
}

export async function extractAccentColor(
  image: HTMLImageElement,
): Promise<string> {
  if (typeof document === 'undefined' || typeof HTMLCanvasElement === 'undefined') {
    return FALLBACK_ACCENT
  }

  const width = image.naturalWidth || image.width
  const height = image.naturalHeight || image.height

  if (!width || !height) {
    return FALLBACK_ACCENT
  }

  try {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext('2d', { willReadFrequently: true })

    if (!context) {
      return FALLBACK_ACCENT
    }

    context.drawImage(image, 0, 0, width, height)

    const samples: Array<{ red: number; green: number; blue: number; saturation: number }> = []
    const startX = width * 0.25
    const startY = height * 0.35
    const bandWidth = width * 0.5
    const bandHeight = height * 0.3

    for (let row = 0; row < 10; row += 1) {
      for (let column = 0; column < 10; column += 1) {
        const x = Math.floor(startX + (bandWidth * column) / 9)
        const y = Math.floor(startY + (bandHeight * row) / 9)
        const [red, green, blue] = context.getImageData(x, y, 1, 1).data
        samples.push({
          red,
          green,
          blue,
          saturation: getSaturation(red, green, blue),
        })
      }
    }

    const topSamples = samples
      .sort((left, right) => right.saturation - left.saturation)
      .slice(0, 3)

    if (!topSamples.length) {
      return FALLBACK_ACCENT
    }

    const average = topSamples.reduce(
      (accumulator, sample) => ({
        red: accumulator.red + sample.red,
        green: accumulator.green + sample.green,
        blue: accumulator.blue + sample.blue,
      }),
      { red: 0, green: 0, blue: 0 },
    )

    return rgbToHex(
      average.red / topSamples.length,
      average.green / topSamples.length,
      average.blue / topSamples.length,
    )
  } catch {
    return FALLBACK_ACCENT
  }
}

export { FALLBACK_ACCENT }
