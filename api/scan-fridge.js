const GEMINI_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent'
const MAX_IMAGE_BYTES = 3 * 1024 * 1024
const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'])

const sendError = (response, status, message) => response.status(status).json({ error: message })

export default async function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store')
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST')
    return sendError(response, 405, 'Yalnızca POST istekleri destekleniyor.')
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) return sendError(response, 503, 'Fotoğraf taraması şu anda kullanılamıyor.')

  const body = typeof request.body === 'string'
    ? (() => { try { return JSON.parse(request.body) } catch { return null } })()
    : request.body
  const imageBase64 = body?.imageBase64
  const mimeType = body?.mimeType
  const catalog = body?.catalog

  if (typeof imageBase64 !== 'string' || imageBase64.length === 0 || imageBase64.length > Math.ceil(MAX_IMAGE_BYTES * 4 / 3) + 4) {
    return sendError(response, 400, 'Fotoğraf eksik veya izin verilen boyutu aşıyor (en fazla 3 MB).')
  }
  if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(imageBase64)) {
    return sendError(response, 400, 'Fotoğraf verisi geçersiz.')
  }
  if (!ALLOWED_IMAGE_TYPES.has(mimeType)) {
    return sendError(response, 415, 'JPEG, PNG, WebP veya HEIC biçiminde bir fotoğraf seçin.')
  }
  if (!Array.isArray(catalog) || catalog.length === 0 || catalog.length > 200
    || catalog.some((item) => typeof item !== 'string' || item.length > 60 || !/^[\p{L}\p{N}\s&().-]+$/u.test(item))) {
    return sendError(response, 400, 'Kiler malzeme kataloğu geçersiz.')
  }

  const imageBytes = Buffer.from(imageBase64, 'base64')
  if (imageBytes.length === 0 || imageBytes.length > MAX_IMAGE_BYTES) {
    return sendError(response, 400, 'Fotoğraf en fazla 3 MB olabilir.')
  }

  const prompt = `Bu fotoğrafta açıkça görülen yiyecek ve kiler malzemelerini belirle. Yalnızca aşağıdaki katalogdaki adlarla eşleşenleri, katalogda yazdığı biçimi aynen kullanarak bir JSON string dizisi olarak döndür. Görselde olmayan veya belirsiz malzemeleri tahmin etme. Başka açıklama ekleme.\nKatalog: ${[...new Set(catalog)].join(', ')}`
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 45_000)

  try {
    const geminiResponse = await fetch(GEMINI_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: prompt },
            { inline_data: { mime_type: mimeType, data: imageBase64 } },
          ],
        }],
        generationConfig: { responseMimeType: 'application/json', temperature: 0.1 },
      }),
    })
    const payload = await geminiResponse.json().catch(() => ({}))
    if (!geminiResponse.ok) {
      console.error('Gemini fridge scan failed:', geminiResponse.status, payload.error?.message)
      return sendError(response, 502, 'Fotoğraf analiz edilemedi. Biraz sonra tekrar deneyin.')
    }

    const text = payload.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || '')
      .join('')
      .trim()
    if (!text) return sendError(response, 502, 'Fotoğraftan malzeme okunamadı. Daha aydınlık bir fotoğraf deneyin.')

    let detected
    try {
      detected = JSON.parse(text)
    } catch {
      return sendError(response, 502, 'Fotoğraf analiz sonucu okunamadı. Tekrar deneyin.')
    }
    if (!Array.isArray(detected) || detected.some((item) => typeof item !== 'string')) {
      return sendError(response, 502, 'Fotoğraf analiz sonucu beklenen biçimde değil.')
    }

    const allowedIngredients = new Set(catalog)
    const ingredients = [...new Set(detected.filter((item) => allowedIngredients.has(item)))]
    return response.status(200).json({ ingredients })
  } catch (error) {
    if (error.name === 'AbortError') return sendError(response, 504, 'Fotoğraf analizi zaman aşımına uğradı. Tekrar deneyin.')
    console.error('Gemini fridge scan request failed:', error)
    return sendError(response, 502, 'Fotoğraf analiz servisine şu anda ulaşılamıyor.')
  } finally {
    clearTimeout(timeout)
  }
}