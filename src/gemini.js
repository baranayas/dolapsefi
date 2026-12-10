const GEMINI_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent'

const readImageAsBase64 = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader()
  reader.onload = () => {
    const dataUrl = String(reader.result || '')
    const separator = dataUrl.indexOf(',')
    if (separator < 0) {
      reject(new Error('Fotoğraf okunamadı. Başka bir görsel deneyin.'))
      return
    }
    resolve(dataUrl.slice(separator + 1))
  }
  reader.onerror = () => reject(new Error('Fotoğraf okunamadı. Başka bir görsel deneyin.'))
  reader.readAsDataURL(file)
})

export async function identifyPantryIngredients(file, apiKey, pantryCatalog) {
  const base64Image = await readImageAsBase64(file)
  const prompt = `Bu fotoğrafta açıkça görülen yiyecek ve kiler malzemelerini belirle. Yalnızca aşağıdaki katalogdaki adlarla eşleşenleri, katalogda yazdığı biçimi aynen kullanarak bir JSON string dizisi olarak döndür. Görselde olmayan veya belirsiz malzemeleri tahmin etme. Başka açıklama ekleme.\nKatalog: ${pantryCatalog.join(', ')}`
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 45_000)

  try {
    const response = await fetch(GEMINI_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: prompt },
            { inline_data: { mime_type: file.type || 'image/jpeg', data: base64Image } },
          ],
        }],
        generationConfig: { responseMimeType: 'application/json' },
      }),
    })
    const payload = await response.json().catch(() => ({}))
    if (!response.ok) {
      throw new Error(payload.error?.message || 'Gemini fotoğrafı analiz edemedi. API anahtarını ve bağlantını kontrol et.')
    }

    const text = payload.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || '')
      .join('')
      .trim()
    if (!text) throw new Error('Fotoğraftan malzeme okunamadı. Daha aydınlık bir fotoğraf deneyin.')

    const ingredients = JSON.parse(text)
    if (!Array.isArray(ingredients) || ingredients.some((item) => typeof item !== 'string')) {
      throw new Error('Gemini beklenen malzeme listesini döndürmedi. Tekrar deneyin.')
    }
    return ingredients
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('Fotoğraf analizi zaman aşımına uğradı. Tekrar deneyin.')
    throw error
  } finally {
    window.clearTimeout(timeout)
  }
}