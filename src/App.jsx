import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft, ArrowRight, Check, ChefHat, ChevronRight, Clock3, Heart,
  House, Leaf, ListChecks, Megaphone, Moon, Plus, Search, Share2,
  ShoppingBasket, Sparkles, Sun, UtensilsCrossed, X,
} from 'lucide-react'
import { pantryGroups, recipes, substitutions } from './recipes.js'

const readStored = (key) => JSON.parse(localStorage.getItem(key) || '[]')

function App() {
  const [pantry, setPantry] = useState(['Yumurta', 'Domates', 'Soğan', 'Sıvı yağ', 'Makarna', 'Patates', 'Yoğurt'])
  const [favorites, setFavorites] = useState(() => readStored('dolapsefi-favorites'))
  const [shoppingList, setShoppingList] = useState(() => readStored('dolapsefi-shopping'))
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('dolapsefi-dark') === 'true')
  const [activeTab, setActiveTab] = useState('Kilerim')
  const [search, setSearch] = useState('')
  const [selectedRecipe, setSelectedRecipe] = useState(null)
  const [checkedIngredients, setCheckedIngredients] = useState([])

  useEffect(() => {
    localStorage.setItem('dolapsefi-favorites', JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    localStorage.setItem('dolapsefi-shopping', JSON.stringify(shoppingList))
  }, [shoppingList])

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

  const openRecipe = (recipe) => {
    setSelectedRecipe(recipe)
    setCheckedIngredients(recipe.ingredients.filter((ingredient) => pantry.includes(ingredient)))
  }

  const tabs = [
    { name: 'Kilerim', icon: House },
    { name: 'Tarifler', icon: UtensilsCrossed },
    { name: 'Favoriler', icon: Heart },
    { name: 'Eksik Listesi', icon: ListChecks },
  ]

  return (
    <div className="app-shell min-h-screen">
      <header className="app-header sticky top-0 z-30">
        <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-5 sm:px-8">
          <button onClick={() => { setSelectedRecipe(null); setActiveTab('Kilerim') }} className="brand-lockup" aria-label="DolapŞefi ana sayfa">
            <span className="brand-mark"><ChefHat size={20} strokeWidth={2.2} /></span>
            <span className="brand-name">dolap<span>şefi</span></span>
          </button>
          <div className="flex items-center gap-2">
            <span className="hidden text-xs font-medium text-stone-500 sm:block">Mutfağın hep yanında</span>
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
          />
        ) : activeTab === 'Eksik Listesi' ? (
          <ShoppingList items={shoppingList} onRemove={(item) => setShoppingList((list) => list.filter((entry) => entry !== item))} onClear={() => setShoppingList([])} />
        ) : (
          <>
            <section className="hero-panel relative overflow-hidden">
              <div className="hero-orb hero-orb-one" />
              <div className="hero-orb hero-orb-two" />
              <div className="relative z-10 max-w-xl">
                <span className="eyebrow"><Sparkles size={14} /> MUTFAKTA İLHAM VAR</span>
                <h1>Bugün ne<br className="sm:hidden" /> pişirsek?</h1>
                <p className="hero-copy">Dolabındakileri seç, sana en güzel tarifleri<br className="hidden sm:block" /> birlikte bulalım.</p>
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

            {activeTab !== 'Favoriler' && (
              <section id="pantry" className="pantry-section">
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

function RecipeDetail({ recipe, pantry, favorites, checkedIngredients, setCheckedIngredients, onBack, onFavorite, onAddMissing }) {
  const isFavorite = favorites.includes(recipe.id)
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
