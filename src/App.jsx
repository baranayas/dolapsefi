import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Activity, ArrowLeft, ArrowRight, Bell, Camera, Check, ChefHat, ChevronRight,
  Clock3, Droplets, Flame, GlassWater, Heart, House, ImageUp, Leaf,
  ListChecks, LoaderCircle, Megaphone, Moon, Plus, Search, Settings, Share2,
  ShoppingBasket, Sparkles, Sun, Trash2, X,
} from 'lucide-react'
import { pantryGroups, recipes, substitutions } from './recipes.js'
import { identifyPantryIngredients } from './gemini.js'

const readStored = (key) => JSON.parse(localStorage.getItem(key) || '[]')
const defaultPantry = ['Yumurta', 'Domates', 'Soğan', 'Sıvı yağ', 'Makarna', 'Patates', 'Yoğurt']
const pantryCatalog = pantryGroups.flatMap((group) => group.items.map(([name]) => name))
const normalizeIngredient = (value) => value.toLocaleLowerCase('tr-TR')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/ı/g, 'i')
  .replace(/[^\p{L}\p{N}]+/gu, ' ')
  .trim()
const pantryCatalogByName = new Map(pantryCatalog.map((name) => [normalizeIngredient(name), name]))
const readPantry = () => {
  try {
    const stored = localStorage.getItem('dolapsefi-pantry')
    if (stored === null) return defaultPantry
    const parsed = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed.filter((item) => pantryCatalog.includes(item)) : defaultPantry
  } catch {
    return defaultPantry
  }
}
const todayKey = () => {
  const date = new Date()
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}
const emptyDailyLog = () => ({ date: todayKey(), meals: [], waterMl: 0 })
const readDailyLog = () => {
  try {
    const stored = JSON.parse(localStorage.getItem('dolapsefi-daily-log') || 'null')
    return stored?.date === todayKey()
      ? { date: stored.date, meals: Array.isArray(stored.meals) ? stored.meals : [], waterMl: Math.max(0, Number(stored.waterMl) || 0) }
      : emptyDailyLog()
  } catch {
    return emptyDailyLog()
  }
}
const readDailyGoal = () => {
  const value = Number(localStorage.getItem('dolapsefi-calorie-goal'))
  return Number.isFinite(value) && value >= 500 ? value : 2000
}

function App() {
  const [pantry, setPantry] = useState(readPantry)
  const [favorites, setFavorites] = useState(() => readStored('dolapsefi-favorites'))
  const [shoppingList, setShoppingList] = useState(() => readStored('dolapsefi-shopping'))
  const [dailyLog, setDailyLog] = useState(readDailyLog)
  const [calorieGoal, setCalorieGoal] = useState(readDailyGoal)
  const [remindersEnabled, setRemindersEnabled] = useState(() => localStorage.getItem('dolapsefi-water-reminder') === 'true')
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('dolapsefi-dark') === 'true')
  const [activeTab, setActiveTab] = useState('Kilerim')
  const [search, setSearch] = useState('')
  const [selectedRecipe, setSelectedRecipe] = useState(null)
  const [checkedIngredients, setCheckedIngredients] = useState([])
  const [geminiApiKey, setGeminiApiKey] = useState(() => localStorage.getItem('dolapai-gemini-api-key') || '')
  const [aiSettingsOpen, setAiSettingsOpen] = useState(false)
  const [pendingImage, setPendingImage] = useState(null)
  const [scanMessage, setScanMessage] = useState(null)
  const [isScanning, setIsScanning] = useState(false)
  const cameraInputRef = useRef(null)
  const galleryInputRef = useRef(null)

  useEffect(() => {
    localStorage.setItem('dolapsefi-pantry', JSON.stringify(pantry))
  }, [pantry])

  useEffect(() => {
    localStorage.setItem('dolapsefi-favorites', JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    localStorage.setItem('dolapsefi-shopping', JSON.stringify(shoppingList))
  }, [shoppingList])

  useEffect(() => {
    localStorage.setItem('dolapsefi-daily-log', JSON.stringify(dailyLog))
  }, [dailyLog])

  useEffect(() => {
    localStorage.setItem('dolapsefi-calorie-goal', String(calorieGoal))
  }, [calorieGoal])

  useEffect(() => {
    localStorage.setItem('dolapsefi-water-reminder', String(remindersEnabled))
  }, [remindersEnabled])

  useEffect(() => {
    const rollover = window.setInterval(() => {
      setDailyLog((current) => current.date === todayKey() ? current : emptyDailyLog())
    }, 60_000)
    return () => window.clearInterval(rollover)
  }, [])

  useEffect(() => {
    if (!remindersEnabled || !('Notification' in window) || Notification.permission !== 'granted') return undefined
    const reminder = window.setInterval(() => {
      new Notification('Su içme zamanı', { body: 'Kendine kısa bir mola verip bir bardak su iç.' })
    }, 2 * 60 * 60 * 1000)
    return () => window.clearInterval(reminder)
  }, [remindersEnabled])

  useEffect(() => {
    localStorage.setItem('dolapsefi-dark', String(darkMode))
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  const matchedRecipes = useMemo(() => recipes
    .map((recipe) => {
      const missing = recipe.ingredients.filter((ingredient) => !pantry.includes(ingredient))
      return { ...recipe, missing, match: Math.round(((recipe.ingredients.length - missing.length) / recipe.ingredients.length) * 100) }
    })
    .sort((a, b) => a.missing.length - b.missing.length || b.match - a.match || a.minutes - b.minutes), [pantry])

  const visibleRecipes = useMemo(() => {
    const source = activeTab === 'Favoriler' ? matchedRecipes.filter((recipe) => favorites.includes(recipe.id)) : matchedRecipes
    const query = search.trim().toLocaleLowerCase('tr-TR')
    return query ? source.filter((recipe) => recipe.name.toLocaleLowerCase('tr-TR').includes(query)
      || recipe.ingredients.some((ingredient) => ingredient.toLocaleLowerCase('tr-TR').includes(query))) : source
  }, [activeTab, favorites, matchedRecipes, search])

  const togglePantry = (ingredient) => setPantry((current) => current.includes(ingredient)
    ? current.filter((item) => item !== ingredient)
    : [...current, ingredient])

  const toggleFavorite = (id) => setFavorites((current) => current.includes(id)
    ? current.filter((item) => item !== id)
    : [...current, id])

  const addMissingToList = (ingredients) => setShoppingList((current) =>
    [...new Set([...current, ...ingredients])])

  const scanFridgeImage = async (file, apiKey = geminiApiKey) => {
    setIsScanning(true)
    setScanMessage({ type: 'loading', text: 'Fotoğraf Gemini ile inceleniyor...' })
    try {
      const detected = await identifyPantryIngredients(file, apiKey, pantryCatalog)
      const recognized = [...new Set(detected
        .map((item) => pantryCatalogByName.get(normalizeIngredient(item)))
        .filter(Boolean))]
      if (!recognized.length) {
        setScanMessage({ type: 'error', text: 'Katalogdaki malzemeler fotoğrafta eşleştirilemedi. Daha aydınlık ve dolabı net gösteren bir fotoğraf deneyin.' })
        return
      }
      setPantry((current) => [...new Set([...current, ...recognized])])
      setScanMessage({ type: 'success', ingredients: recognized })
    } catch (error) {
      setScanMessage({ type: 'error', text: error.message || 'Fotoğraf taranamadı. Tekrar deneyin.' })
    } finally {
      setIsScanning(false)
    }
  }

  const handleImageSelected = (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setScanMessage({ type: 'error', text: 'Lütfen bir görsel dosyası seçin.' })
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setScanMessage({ type: 'error', text: 'Fotoğraf en fazla 10 MB olabilir.' })
      return
    }
    if (!geminiApiKey) {
      setPendingImage(file)
      setAiSettingsOpen(true)
      setScanMessage({ type: 'info', text: 'Taramaya devam etmek için önce Gemini API anahtarını kaydet.' })
      return
    }
    scanFridgeImage(file)
  }

  const saveGeminiApiKey = (apiKey) => {
    const cleanedKey = apiKey.trim()
    localStorage.setItem('dolapai-gemini-api-key', cleanedKey)
    setGeminiApiKey(cleanedKey)
    setAiSettingsOpen(false)
    if (pendingImage && cleanedKey) {
      const image = pendingImage
      setPendingImage(null)
      scanFridgeImage(image, cleanedKey)
    }
  }

  const addDailyMeal = (name, calories) => {
    const meal = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      calories: Number(calories),
      time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
    }
    setDailyLog((current) => {
      const base = current.date === todayKey() ? current : emptyDailyLog()
      return { ...base, meals: [...base.meals, meal] }
    })
  }

  const addWater = (amount = 250) => setDailyLog((current) => {
    const base = current.date === todayKey() ? current : emptyDailyLog()
    return { ...base, waterMl: Math.max(0, base.waterMl + amount) }
  })

  const removeDailyMeal = (id) => setDailyLog((current) => ({
    ...current,
    meals: current.meals.filter((meal) => meal.id !== id),
  }))

  const openRecipe = (recipe) => {
    setSelectedRecipe(recipe)
    setCheckedIngredients(recipe.ingredients.filter((ingredient) => pantry.includes(ingredient)))
  }

  const tabs = [
    { name: 'Kilerim', icon: House },
    { name: 'Günlüğüm', icon: Activity },
    { name: 'Favoriler', icon: Heart },
    { name: 'Eksik Listesi', icon: ListChecks },
  ]

  return (
    <div className="app-shell min-h-screen">
      <header className="app-header sticky top-0 z-30">
        <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-5 sm:px-8">
          <button onClick={() => { setSelectedRecipe(null); setActiveTab('Kilerim') }} className="brand-lockup" aria-label="DolapAI ana sayfa">
            <span className="brand-mark"><ChefHat size={20} strokeWidth={2.2} /></span>
            <span className="brand-name">Dolap<span>AI</span></span>
          </button>
          <div className="flex items-center gap-2">
            <span className="hidden text-xs font-medium text-stone-500 sm:block">Akıllı Kiler · AI Fotoğraf Tarama & Kalori Asistanı</span>
            <button
              className="theme-toggle"
              onClick={() => setDarkMode((value) => !value)}
              aria-label={darkMode ? 'Aydınlık moda geç' : 'Karanlık moda geç'}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-28 pt-6 sm:px-8 sm:pt-10">
        {selectedRecipe ? (
          <RecipeDetail
            recipe={selectedRecipe}
            pantry={pantry}
            favorites={favorites}
            checkedIngredients={checkedIngredients}
            setCheckedIngredients={setCheckedIngredients}
            onBack={() => setSelectedRecipe(null)}
            onFavorite={() => toggleFavorite(selectedRecipe.id)}
            onAddMissing={() => addMissingToList(selectedRecipe.missing)}
            onLogMeal={() => addDailyMeal(selectedRecipe.name, selectedRecipe.calories)}
          />
        ) : activeTab === 'Günlüğüm' ? (
          <DailyLog
            dailyLog={dailyLog}
            calorieGoal={calorieGoal}
            setCalorieGoal={setCalorieGoal}
            onAddMeal={addDailyMeal}
            onRemoveMeal={removeDailyMeal}
            onAddWater={addWater}
            remindersEnabled={remindersEnabled}
            setRemindersEnabled={setRemindersEnabled}
          />
        ) : activeTab === 'Eksik Listesi' ? (
          <ShoppingList items={shoppingList} onRemove={(item) => setShoppingList((list) => list.filter((entry) => entry !== item))} onClear={() => setShoppingList([])} />
        ) : (
          <>
            <section className="hero-panel relative overflow-hidden">
              <div className="hero-orb hero-orb-one" />
              <div className="hero-orb hero-orb-two" />
              <div className="relative z-10 max-w-xl">
                <span className="eyebrow"><Sparkles size={14} /> DOLAPAI · AKILLI KİLER</span>
                <h1>Bugün ne<br className="sm:hidden" /> pişirsek?</h1>
                <p className="hero-copy">Fotoğrafını tara, malzemelerine uygun tarifleri<br className="hidden sm:block" /> ve günlük kalori hedefini kolayca takip et.</p>
                <button className="hero-cta" onClick={() => document.getElementById('pantry')?.scrollIntoView({ behavior: 'smooth' })}>
                  Hemen keşfet <ArrowRight size={16} />
                </button>
              </div>
              <div className="hero-art" aria-hidden="true">
                <span className="food-emoji food-tomato">🍅</span>
                <span className="food-emoji food-leaf">🌿</span>
                <span className="food-emoji food-plate">🥘</span>
                <span className="food-emoji food-pepper">🫑</span>
                <span className="food-emoji food-sparkle">✳</span>
              </div>
              <span className="hero-sticker"><span>♡</span> ev yapımı, sevgiyle</span>
            </section>

            {activeTab === 'Kilerim' && (
              <section id="pantry" className="pantry-section">
                <div className="pantry-scan-bar">
                  <div className="pantry-scan-copy">
                    <span className="pantry-scan-icon"><Sparkles size={19} /></span>
                    <div><h3>Akıllı Kiler</h3><p>Fotoğrafını tara, malzemelerin ve tariflerin hemen eşleşsin.</p></div>
                  </div>
                  <div className="pantry-scan-actions">
                    <input ref={cameraInputRef} className="scan-file-input" type="file" accept="image/*" capture="environment" onChange={handleImageSelected} aria-label="Dolap fotoğrafı çek" />
                    <input ref={galleryInputRef} className="scan-file-input" type="file" accept="image/*" onChange={handleImageSelected} aria-label="Galeriden fotoğraf seç" />
                    <button className="scan-primary-button" type="button" disabled={isScanning} onClick={() => cameraInputRef.current?.click()}>
                      {isScanning ? <LoaderCircle size={17} className="spin-icon" /> : <Camera size={17} />}
                      {isScanning ? 'Taranıyor...' : 'Dolabının Fotoğrafını Çek / Yükle'}
                    </button>
                    <button className="scan-gallery-button" type="button" disabled={isScanning} onClick={() => galleryInputRef.current?.click()}><ImageUp size={16} /> Galeri</button>
                    <button className="ai-settings-button" type="button" onClick={() => setAiSettingsOpen(true)}><Settings size={16} /> AI Ayarları</button>
                  </div>
                  {scanMessage && (
                    <div className={`scan-message scan-message-${scanMessage.type}`} role="status" aria-live="polite">
                      {scanMessage.type === 'success'
                        ? <><Check size={15} /><span>{scanMessage.ingredients.length} malzeme kilerinde işaretlendi: {scanMessage.ingredients.join(', ')}. Tarif eşleşmeleri güncellendi.</span></>
                        : scanMessage.type === 'loading'
                          ? <><LoaderCircle size={15} className="spin-icon" /><span>{scanMessage.text}</span></>
                          : <><span>{scanMessage.text}</span><button type="button" aria-label="Tarama mesajını kapat" onClick={() => setScanMessage(null)}><X size={15} /></button></>}
                    </div>
                  )}
                </div>
                <div className="section-heading">
                  <div>
                    <span className="section-kicker">ÖNCE BİR BAKALIM</span>
                    <h2>Kilerim <span className="heading-count">{pantry.length}</span></h2>
                  </div>
                  <span className="section-note"><span className="live-dot" /> Malzemelerine dokun, seç</span>
                </div>
                <label className="search-box">
                  <Search size={18} />
                  <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Malzeme ya da tarif ara..." />
                  {search && <button aria-label="Aramayı temizle" onClick={() => setSearch('')}><X size={15} /></button>}
                </label>

                <div className="ingredient-groups">
                  {pantryGroups.map((group) => {
                    const ingredients = group.items.filter(([name]) => !search.trim()
                      || name.toLocaleLowerCase('tr-TR').includes(search.trim().toLocaleLowerCase('tr-TR')))
                    if (!ingredients.length) return null
                    return (
                      <div className="ingredient-group" key={group.name}>
                        <div className="group-title"><span>{group.emoji}</span>{group.name}</div>
                        <div className="chip-list">
                          {ingredients.map(([name, emoji]) => (
                            <button key={name} onClick={() => togglePantry(name)} className={`ingredient-chip ${pantry.includes(name) ? 'is-selected' : ''}`}>
                              <span>{emoji}</span>{name}{pantry.includes(name) && <Check size={13} strokeWidth={2.8} />}
                            </button>
                          ))}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>
            )}

            <section className="recipes-section" id="recipes">
              <div className="section-heading recipes-heading">
                <div>
                  <span className="section-kicker">{activeTab === 'Favoriler' ? 'SONRA İÇİN SAKLADIKLARIN' : 'TENCEREDE NE VAR?'}</span>
                  <h2>{activeTab === 'Favoriler' ? 'Favorilerim' : 'Sana uygun tarifler'} <span className="heading-count">{visibleRecipes.length}</span></h2>
                  <p className="section-subtitle">{activeTab === 'Favoriler' ? 'En sevdiğin tarifler bir arada.' : 'Elindekilerle yapabileceğin tarifler, tam sana göre.'}</p>
                </div>
                <div className="sort-note"><Sparkles size={14} /> Eşleşmeye göre sıralı</div>
              </div>
              {visibleRecipes.length ? (
                <div className="recipe-grid">
                  {visibleRecipes.map((recipe, index) => (
                    <RecipeCard
                      key={recipe.id}
                      recipe={recipe}
                      index={index}
                      favorite={favorites.includes(recipe.id)}
                      onOpen={() => openRecipe(recipe)}
                      onFavorite={() => toggleFavorite(recipe.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <span>{activeTab === 'Favoriler' ? '💛' : '🧺'}</span>
                  <h3>{activeTab === 'Favoriler' ? 'Henüz favorin yok' : 'Bu aramayla eşleşen tarif bulamadık'}</h3>
                  <p>{activeTab === 'Favoriler' ? 'Beğendiğin tariflerdeki kalbe dokun, burada saklayalım.' : 'Başka bir malzeme veya tarif aramayı dene.'}</p>
                  {activeTab === 'Favoriler' && <button className="subtle-button" onClick={() => setActiveTab('Kilerim')}>Tariflere göz at</button>}
                </div>
              )}
            </section>
          </>
        )}
        {!selectedRecipe && <SponsoredBanner placement="feed-bottom" />}
      </main>

      {!selectedRecipe && (
        <nav className="bottom-nav" aria-label="Ana menü">
          <div className="mx-auto flex max-w-xl items-stretch justify-around px-2">
            {tabs.map(({ name, icon: Icon }) => (
              <button key={name} className={`nav-item ${activeTab === name ? 'active' : ''}`} onClick={() => { setActiveTab(name); setSearch(''); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
                <span className="nav-icon-wrap">
                  <Icon size={20} strokeWidth={activeTab === name ? 2.3 : 1.8} />
                  {name === 'Eksik Listesi' && shoppingList.length > 0 && <span className="nav-badge">{shoppingList.length}</span>}
                </span>
                <span>{name}</span>
              </button>
            ))}
          </div>
        </nav>
      )}
      {aiSettingsOpen && (
        <AiSettingsModal
          apiKey={geminiApiKey}
          onClose={() => { setAiSettingsOpen(false); setPendingImage(null) }}
          onSave={saveGeminiApiKey}
          onClear={() => saveGeminiApiKey('')}
        />
      )}
    </div>
  )
}

function DailyLog({ dailyLog, calorieGoal, setCalorieGoal, onAddMeal, onRemoveMeal, onAddWater, remindersEnabled, setRemindersEnabled }) {
  const [mealName, setMealName] = useState('')
  const [mealCalories, setMealCalories] = useState('')
  const [goalDraft, setGoalDraft] = useState(String(calorieGoal))
  const [reminderMessage, setReminderMessage] = useState('')
  const caloriesToday = dailyLog.meals.reduce((total, meal) => total + Number(meal.calories || 0), 0)
  const calorieProgress = Math.min((caloriesToday / calorieGoal) * 100, 100)
  const waterProgress = Math.min((dailyLog.waterMl / 2500) * 100, 100)
  const glasses = Math.floor(dailyLog.waterMl / 250)

  useEffect(() => setGoalDraft(String(calorieGoal)), [calorieGoal])

  const saveGoal = () => {
    const nextGoal = Number(goalDraft)
    if (Number.isFinite(nextGoal) && nextGoal >= 500 && nextGoal <= 10000) {
      setCalorieGoal(nextGoal)
      return
    }
    setGoalDraft(String(calorieGoal))
  }

  const submitMeal = (event) => {
    event.preventDefault()
    const calories = Number(mealCalories)
    if (!mealName.trim() || !Number.isFinite(calories) || calories <= 0) return
    onAddMeal(mealName.trim(), calories)
    setMealName('')
    setMealCalories('')
  }

  const toggleReminder = async () => {
    setReminderMessage('')
    if (remindersEnabled) {
      setRemindersEnabled(false)
      setReminderMessage('Su hatırlatıcısı kapatıldı.')
      return
    }
    if (!('Notification' in window)) {
      setReminderMessage('Bu tarayıcı bildirimleri desteklemiyor.')
      return
    }
    try {
      const permission = window.Notification.permission === 'granted'
        ? 'granted'
        : await window.Notification.requestPermission()
      if (permission === 'granted') {
        setRemindersEnabled(true)
        setReminderMessage('Hatırlatıcı açık. Uygulama açıkken 2 saatte bir bildirim alacaksın.')
      } else {
        setReminderMessage('Bildirim izni verilmedi. Tarayıcı ayarlarından izin vererek tekrar deneyebilirsin.')
      }
    } catch {
      setReminderMessage('Bildirim izni şu anda alınamadı.')
    }
  }

  return (
    <section className="daily-page">
      <header className="daily-heading">
        <div>
          <span className="section-kicker">BUGÜNÜN RİTMİ</span>
          <h1>Günlüğüm</h1>
          <p>{new Date().toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        </div>
        <span className="daily-entry-count"><Activity size={15} /> {dailyLog.meals.length} öğün kaydı</span>
      </header>

      <div className="daily-dashboard">
        <section className="daily-panel calorie-panel">
          <div className="daily-panel-heading">
            <div className="daily-icon calorie-icon"><Flame size={18} /></div>
            <div><span className="section-kicker">KALORİ TAKİBİ</span><h2>Günlük enerji</h2></div>
          </div>
          <div className="calorie-totals">
            <strong>{caloriesToday.toLocaleString('tr-TR')}</strong>
            <span> / {calorieGoal.toLocaleString('tr-TR')} kcal</span>
          </div>
          <div className="calorie-progress" role="progressbar" aria-label="Günlük kalori hedefi" aria-valuemin="0" aria-valuemax={calorieGoal} aria-valuenow={caloriesToday}>
            <span style={{ width: `${calorieProgress}%` }} />
          </div>
          <p className="daily-progress-copy">{caloriesToday > calorieGoal
            ? `${(caloriesToday - calorieGoal).toLocaleString('tr-TR')} kcal hedefin üzerinde`
            : `${(calorieGoal - caloriesToday).toLocaleString('tr-TR')} kcal hedefin kaldı`}</p>
          <label className="goal-field" htmlFor="calorie-goal">
            <span>Günlük hedef</span>
            <span className="goal-input-wrap"><input id="calorie-goal" type="number" min="500" max="10000" step="50" value={goalDraft} onChange={(event) => setGoalDraft(event.target.value)} onBlur={saveGoal} onKeyDown={(event) => event.key === 'Enter' && event.currentTarget.blur()} /><span>kcal</span></span>
          </label>
          <form className="manual-meal-form" onSubmit={submitMeal}>
            <h3>Ek öğün veya atıştırmalık</h3>
            <label>Öğün adı<input required value={mealName} onChange={(event) => setMealName(event.target.value)} placeholder="Örn. Elma ve yoğurt" /></label>
            <div className="manual-meal-row">
              <label>Kalori<input required type="number" min="1" step="1" value={mealCalories} onChange={(event) => setMealCalories(event.target.value)} placeholder="kcal" /></label>
              <button type="submit"><Plus size={16} /> Ekle</button>
            </div>
          </form>
        </section>

        <section className="daily-panel water-panel">
          <div className="daily-panel-heading">
            <div className="daily-icon water-icon"><Droplets size={18} /></div>
            <div><span className="section-kicker">SU TAKİBİ</span><h2>Biraz su molası</h2></div>
          </div>
          <div className="water-ring" style={{ '--water-progress': `${waterProgress}%` }} role="progressbar" aria-label="Günlük su hedefi" aria-valuemin="0" aria-valuemax="2500" aria-valuenow={dailyLog.waterMl}>
            <div className="water-ring-center">
              <Droplets size={21} />
              <strong>{dailyLog.waterMl.toLocaleString('tr-TR')}</strong>
              <span>ml içildi</span>
            </div>
          </div>
          <p className="water-goal-copy"><strong>{glasses} / 10 bardak</strong><span>Günlük hedef 2.500 ml</span></p>
          <button className="water-add-button" onClick={onAddWater}><GlassWater size={18} /> +1 Bardak <span>(250 ml)</span></button>
          {dailyLog.waterMl >= 250 && <button className="water-undo-button" onClick={() => onAddWater(-250)}>Son bardağı geri al</button>}
          <div className="reminder-control">
            <div className="reminder-copy"><Bell size={16} /><span><strong>Su hatırlatıcısı</strong><small>Her 2 saatte bir</small></span></div>
            <button type="button" className={`reminder-switch ${remindersEnabled ? 'is-on' : ''}`} role="switch" aria-checked={remindersEnabled} aria-label="Su hatırlatıcısını aç veya kapat" onClick={toggleReminder}><span /></button>
          </div>
          {reminderMessage && <p className="reminder-message" role="status">{reminderMessage}</p>}
          {remindersEnabled && <p className="reminder-note">Bildirimler uygulama açıkken gönderilir.</p>}
        </section>
      </div>

      <section className="daily-panel meal-log-panel">
        <div className="daily-panel-heading meal-log-heading">
          <div><span className="section-kicker">BUGÜNÜN KAYITLARI</span><h2>Yediklerim</h2></div>
          <span className="meal-log-total">{caloriesToday.toLocaleString('tr-TR')} kcal</span>
        </div>
        {dailyLog.meals.length ? (
          <ul className="meal-log-list">
            {dailyLog.meals.map((meal) => (
              <li key={meal.id}>
                <span className="meal-log-time">{meal.time || 'Bugün'}</span>
                <span className="meal-log-name">{meal.name}</span>
                <strong>{Number(meal.calories).toLocaleString('tr-TR')} kcal</strong>
                <button onClick={() => onRemoveMeal(meal.id)} aria-label={`${meal.name} kaydını sil`}><Trash2 size={16} /></button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="daily-empty"><span>🍽️</span><p>Henüz öğün eklemedin. Tarifinden veya yukarıdaki formdan kayda başlayabilirsin.</p></div>
        )}
      </section>
    </section>
  )
}

function AiSettingsModal({ apiKey, onClose, onSave, onClear }) {
  const [draftKey, setDraftKey] = useState(apiKey)
  const [showKey, setShowKey] = useState(false)
  const inputRef = useRef(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    inputRef.current?.focus()
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onCloseRef.current()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const submit = (event) => {
    event.preventDefault()
    onSave(draftKey)
  }

  return (
    <div className="ai-modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="ai-settings-modal" role="dialog" aria-modal="true" aria-labelledby="ai-settings-title">
        <div className="ai-modal-heading">
          <div className="ai-modal-icon"><Sparkles size={20} /></div>
          <button type="button" className="ai-modal-close" aria-label="Ayarları kapat" onClick={onClose}><X size={19} /></button>
          <span className="section-kicker">DOLAPAI · GÖRÜNTÜ TARAMA</span>
          <h2 id="ai-settings-title">AI Ayarları</h2>
          <p>Malzemeleri fotoğraftan tanımak için Google Gemini API anahtarını ekle.</p>
        </div>
        <form onSubmit={submit}>
          <label className="api-key-label" htmlFor="gemini-api-key">Gemini API anahtarı</label>
          <div className="api-key-input-wrap">
            <input
              ref={inputRef}
              id="gemini-api-key"
              type={showKey ? 'text' : 'password'}
              autoComplete="off"
              spellCheck="false"
              required
              value={draftKey}
              onChange={(event) => setDraftKey(event.target.value)}
              placeholder="AIza..."
            />
            <button type="button" onClick={() => setShowKey((visible) => !visible)}>{showKey ? 'Gizle' : 'Göster'}</button>
          </div>
          <p className="api-key-help">Ücretsiz anahtarını <a href="https://google.com" target="_blank" rel="noreferrer">Google’da al <ArrowRight size={12} /></a></p>
          <p className="api-key-privacy">Anahtar bu tarayıcıda saklanır ve fotoğrafla birlikte doğrudan Google Gemini’ye gönderilir. Sunucumuza kaydedilmez.</p>
          <div className="ai-modal-actions">
            {apiKey && <button className="api-key-clear" type="button" onClick={onClear}>Anahtarı sil</button>}
            <button className="ai-modal-cancel" type="button" onClick={onClose}>Vazgeç</button>
            <button className="ai-modal-save" type="submit"><Check size={16} /> Kaydet</button>
          </div>
        </form>
      </section>
    </div>
  )
}

function RecipeCard({ recipe, index, favorite, onOpen, onFavorite }) {
  const status = recipe.missing.length === 0
    ? { text: 'Hemen yapabilirsin', className: 'match-perfect' }
    : { text: `${recipe.missing.length} malzeme eksik`, className: recipe.missing.length <= 2 ? 'match-close' : 'match-more' }

  return (
    <article className="recipe-card" style={{ '--card-index': index % 8 }}>
      <button className={`favorite-button ${favorite ? 'is-favorite' : ''}`} onClick={onFavorite} aria-label={favorite ? 'Favorilerden çıkar' : 'Favorilere ekle'}>
        <Heart size={17} fill={favorite ? 'currentColor' : 'none'} />
      </button>
      <button className="card-content" onClick={onOpen}>
        <div className={`recipe-art recipe-art-${index % 6}`}>
          <span className="recipe-emoji">{recipe.emoji}</span>
          <span className={`match-pill ${status.className}`}>
            {recipe.missing.length === 0 ? <Check size={11} /> : <span className="match-spark">✳</span>}
            %{recipe.match} · {status.text}
          </span>
        </div>
        <div className="recipe-info">
          <h3>{recipe.name}</h3>
          <div className="recipe-meta">
            <span><Clock3 size={13} /> {recipe.minutes} dk</span>
            <span className="meta-dot">·</span>
            <span>{recipe.level}</span>
            <span className="meta-dot">·</span>
            <span>{recipe.cost}</span>
          </div>
          <p className="missing-summary">{recipe.missing.length
            ? <>{recipe.missing.length} eksik: {recipe.missing.slice(0, 2).join(', ')}{recipe.missing.length > 2 ? '…' : ''}</>
            : <span className="ready-copy">Dolabındakiler yeterli!</span>}</p>
        </div>
        <span className="card-arrow"><ArrowRight size={16} /></span>
      </button>
    </article>
  )
}

function RecipeDetail({ recipe, pantry, favorites, checkedIngredients, setCheckedIngredients, onBack, onFavorite, onAddMissing, onLogMeal }) {
  const isFavorite = favorites.includes(recipe.id)
  const [mealLogged, setMealLogged] = useState(false)
  return (
    <article className="detail-page">
      <button className="back-button" onClick={onBack}><ArrowLeft size={17} /> Tariflere dön</button>
      <div className="detail-hero">
        <div className={`detail-food recipe-art-${recipes.findIndex((item) => item.id === recipe.id) % 6}`}>{recipe.emoji}</div>
        <div className="detail-title">
          <span className="section-kicker">BUGÜNÜN TARİFİ</span>
          <div className="flex items-start justify-between gap-3">
            <h1>{recipe.name}</h1>
            <button onClick={onFavorite} className={`favorite-button detail-favorite ${isFavorite ? 'is-favorite' : ''}`} aria-label={isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'}><Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} /></button>
          </div>
          <div className="detail-meta"><span><Clock3 size={15} /> {recipe.minutes} dakika</span><span><ChefHat size={15} /> {recipe.level}</span><span><Leaf size={15} /> {recipe.cost}</span><span className="serving-calorie-badge">{recipe.servings} • ~{recipe.calories} kcal</span></div>
          <p>Evdeki malzemelerinle, mis gibi bir ev yemeği.</p>
        </div>
      </div>

      <div className="detail-layout">
        <section className="detail-panel ingredients-panel">
          <div className="detail-panel-heading">
            <div><span className="section-kicker">ÖNCE HAZIRLAYALIM</span><h2>Malzemeler</h2></div>
            <span className="ingredient-progress">{checkedIngredients.length}/{recipe.ingredients.length} hazır</span>
          </div>
          <div className="checklist">
            {recipe.ingredients.map((ingredient) => {
              const isAvailable = pantry.includes(ingredient)
              const isChecked = checkedIngredients.includes(ingredient)
              const label = recipe.ingredientAmounts[ingredient]
              return (
                <button
                  key={ingredient}
                  className={`checklist-row ${isChecked ? 'checked' : ''} ${!isAvailable ? 'ingredient-missing' : ''}`}
                  onClick={() => setCheckedIngredients((current) => isChecked ? current.filter((item) => item !== ingredient) : [...current, ingredient])}
                >
                  <span className="check-circle">{isChecked && <Check size={13} />}</span>
                  <span>{label}</span>
                  {isAvailable ? <span className="available-label">Var ✓</span> : <span className="missing-label">Eksik</span>}
                </button>
              )
            })}
          </div>
          {recipe.missing.length > 0 && recipe.missing.length <= 2 && (
            <div className="missing-box">
              <h3><Sparkles size={15} /> Eksikler için minik bir fikir</h3>
              {recipe.missing.slice(0, 2).map((ingredient) => (
                <p key={ingredient}><b>{recipe.ingredientAmounts[ingredient]}:</b> {substitutions[ingredient] || 'Damak tadına uygun başka bir malzemeyle değiştirebilirsin.'}</p>
              ))}
              <button className="shopping-button" onClick={onAddMissing}><Plus size={16} /> Eksik malzemeleri listeme ekle</button>
            </div>
          )}
        </section>

        <section className="detail-panel steps-panel">
          <div className="detail-panel-heading">
            <div><span className="section-kicker">ADIM ADIM, AFİYETLE</span><h2>Nasıl yapılır?</h2></div>
            <span className="step-count">{recipe.steps.length} adım</span>
          </div>
          <ol className="steps-list">
            {recipe.steps.map((step, index) => (
              <li key={step}><span className="step-number">{String(index + 1).padStart(2, '0')}</span><p>{step}</p></li>
            ))}
          </ol>
          <div className="cook-tip"><span>💡</span><p><strong>Püf Noktası</strong>{recipe.tip}</p></div>
        </section>
      </div>
      <div className="detail-actions">
        <button className="log-meal-button" onClick={() => { onLogMeal(); setMealLogged(true) }}>
          <Plus size={17} /> {mealLogged ? 'Günlüğe eklendi · Tekrar ekle' : 'Bugün Yediklerime Ekle'}
        </button>
        <a
          className="whatsapp-share"
          href={`https://wa.me/?text=${encodeURIComponent(`🍽️ ${recipe.name}\n\nMalzemeler: ${recipe.ingredients.map((ingredient) => recipe.ingredientAmounts[ingredient]).join(', ')}\n\nTarife göz at: ${window.location.origin}`)}`}
          target="_blank"
          rel="noreferrer"
        >
          <Share2 size={17} /> WhatsApp'ta Paylaş
        </a>
        <button className="back-to-list" onClick={onBack}>Diğer tarifleri keşfet <ArrowRight size={16} /></button>
      </div>
      <SponsoredBanner placement="recipe-detail" />
    </article>
  )
}

function SponsoredBanner({ placement }) {
  return (
    <aside className="sponsored-banner" data-ad-placement={placement} aria-label="Sponsorlu içerik alanı">
      <span className="sponsored-icon"><Megaphone size={16} /></span>
      <span className="sponsored-copy">
        <span className="sponsored-label">SPONSORED · REKLAM</span>
        <span>Sponsorlu içerikler için ayrılmış alan</span>
      </span>
      <span className="sponsored-slot">AD SPACE</span>
    </aside>
  )
}

function ShoppingList({ items, onRemove, onClear }) {
  return (
    <section className="shopping-page">
      <div className="shopping-heading-art">🛍️</div>
      <span className="section-kicker">ALIŞVERİŞE HAZIR MISIN?</span>
      <div className="shopping-title-row">
        <div><h1>Eksik listem</h1><p>Tariflerine eklediğin malzemeler burada.</p></div>
        {items.length > 0 && <button className="clear-list" onClick={onClear}>Listeyi temizle</button>}
      </div>
      {items.length ? (
        <div className="shopping-items">
          {items.map((item) => (
            <div className="shopping-row" key={item}>
              <ShoppingBasket size={19} />
              <span>{item}</span>
              <button onClick={() => onRemove(item)} aria-label={`${item} listesinden çıkar`}><X size={17} /></button>
            </div>
          ))}
          <p className="list-footer"><Check size={14} /> Alışverişin bitince malzemenin yanındaki × işaretine dokun.</p>
        </div>
      ) : (
        <div className="empty-state list-empty">
          <span>🧺</span><h3>Listen şimdilik boş</h3>
          <p>Bir tarif seç, eksik malzemelerini tek dokunuşla buraya ekleyelim.</p>
          <span className="empty-hint">İpucu: Tarif kartındaki malzemeleri listene ekleyebilirsin <ChevronRight size={14} /></span>
        </div>
      )}
    </section>
  )
}

export default App
