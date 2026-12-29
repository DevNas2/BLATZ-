package app.blazt.directory

import android.app.Activity
import android.app.AlertDialog
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Typeface
import android.net.Uri
import android.net.ConnectivityManager
import android.net.Network
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.text.Editable
import android.text.TextWatcher
import android.util.LruCache
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.view.WindowInsets
import android.widget.*
import java.net.URL
import java.util.concurrent.Executors

class MainActivity : Activity() {
    private val worker = Executors.newFixedThreadPool(3)
    private val images = Executors.newFixedThreadPool(2)
    private val imageCache = object : LruCache<String, Bitmap>(8 * 1024 * 1024) {
        override fun sizeOf(key: String, value: Bitmap) = value.byteCount
    }
    private val prefs by lazy { getSharedPreferences("directory", MODE_PRIVATE) }
    private lateinit var palette: Palette
    private lateinit var root: LinearLayout
    private lateinit var body: LinearLayout
    private lateinit var results: LinearLayout
    private var groups = listOf<Group>()
    private var explored = listOf<Group>()
    private val favoriteGroups = linkedMapOf<String, Group>()
    private val searchHandler = Handler(Looper.getMainLooper())
    private var searchTask: Runnable? = null
    private var exploreGeneration = 0
    private var exploreLoading = false
    private var exploreMore = false
    private var exploreError = ""
    private var partners = listOf<Partner>()
    private var favorites = mutableSetOf<String>()
    private var page = "Accueil"
    private var previous = "Explorer"
    private var previousScroll = 0
    private lateinit var scrollView: ScrollView
    private var partnerLoadedAt = 0L
    private var detail: Group? = null
    private var category = "Tous"
    private var query = ""
    private var sort = "Catalogue"
    private var loading = false
    private var error = ""
    private var partnerLoading = false
    private var partnersMore = false
    private var partnerError = ""
    private var disconnected = false
    private val connectivity by lazy { getSystemService(ConnectivityManager::class.java) }
    private val networkCallback = object : ConnectivityManager.NetworkCallback() {
        override fun onLost(network: Network) { runOnUiThread { disconnected = true } }
        override fun onAvailable(network: Network) {
            runOnUiThread {
                if (disconnected && !isDestroyed) {
                    disconnected = false
                    refresh()
                    loadPartners(force = true)
                }
            }
        }
    }

    private val tabs = listOf("Accueil" to "home", "Explorer" to "search",
        "Partenaires" to "partners", "Profil" to "person")

    override fun onCreate(savedInstanceState: Bundle?) {
        if (!getSharedPreferences("directory", MODE_PRIVATE).getBoolean("dark", true)) {
            setTheme(R.style.AppThemeLight)
        }
        super.onCreate(savedInstanceState)
        favorites = prefs.getStringSet("favorites", emptySet())!!.toMutableSet()
        runCatching {
            val a = org.json.JSONArray(prefs.getString("cache", "[]"))
            groups = (0 until a.length()).map { Group.parse(a.getJSONObject(it)) }
            val saved = org.json.JSONArray(prefs.getString("favorite_snapshots", "[]"))
            (0 until saved.length()).map { Group.parse(saved.getJSONObject(it)) }
                .filter { it.id in favorites }.forEach { favoriteGroups[it.id] = it }
            groups.filter { it.id in favorites }.forEach { favoriteGroups.putIfAbsent(it.id, it) }
        }
        page = savedInstanceState?.getString("page")?.takeIf { it in tabs.map { t -> t.first } || it == "Paramètres" } ?: "Accueil"
        palette = Palette(prefs.getBoolean("dark", true))
        window.statusBarColor = palette.bg
        window.navigationBarColor = palette.bg
        if (android.os.Build.VERSION.SDK_INT >= 30) {
            window.insetsController?.setSystemBarsAppearance(
                if (palette.dark) 0 else android.view.WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS,
                android.view.WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS)
        }
        root = column().apply { setBackgroundColor(palette.bg) }
        setContentView(root)
        if (android.os.Build.VERSION.SDK_INT >= 35) root.setOnApplyWindowInsetsListener { v, insets ->
            val b = insets.getInsets(WindowInsets.Type.systemBars())
            v.setPadding(b.left, b.top, b.right, b.bottom); insets
        }
        if (!prefs.getBoolean("introduced", false) && savedInstanceState == null) onboarding(0) else render()
        refresh()
        if (page == "Explorer") loadExplore(true)
        loadPartners()
        connectivity.registerDefaultNetworkCallback(networkCallback)
    }
    override fun onSaveInstanceState(out: Bundle) { super.onSaveInstanceState(out); out.putString("page", page) }
    override fun onDestroy() {
        runCatching { connectivity.unregisterNetworkCallback(networkCallback) }
        searchHandler.removeCallbacksAndMessages(null)
        worker.shutdownNow(); images.shutdownNow(); super.onDestroy()
    }
    private fun dp(n: Int) = (n * resources.displayMetrics.density + .5f).toInt()
    private fun column() = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
    private fun row() = LinearLayout(this).apply { gravity = Gravity.CENTER_VERTICAL }
    private fun padding(v: View, n: Int) { v.setPadding(dp(n), dp(n), dp(n), dp(n)) }
    private fun text(s: String, size: Int, bold: Boolean = false, color: Int = palette.text) = TextView(this).apply {
        this.text = s; textSize = size.toFloat(); setTextColor(color)
        if (bold) typeface = Typeface.create("sans-serif-medium", Typeface.NORMAL)
        setLineSpacing(dp(2).toFloat(), 1f)
    }
    private fun gap(parent: LinearLayout, n: Int) { parent.addView(View(this), LinearLayout.LayoutParams(1, dp(n))) }
    private fun panel() = column().apply {
        background = palette.shape(palette.surface, dp(18).toFloat(), true); padding(this, 16)
    }
    private fun action(s: String, primary: Boolean = false, run: () -> Unit) = TextView(this).apply {
        text = s; textSize = 15f; gravity = Gravity.CENTER
        typeface = Typeface.create("sans-serif-medium", Typeface.NORMAL)
        setTextColor(if (primary) (if (palette.dark) palette.bg else android.graphics.Color.WHITE) else palette.accent)
        background = palette.shape(if (primary) palette.accent else palette.surface, dp(14).toFloat(), !primary)
        setPadding(dp(14), dp(12), dp(14), dp(12))
        setOnClickListener { run() }
    }
    private fun stackAction(parent: LinearLayout, s: String, primary: Boolean = false, run: () -> Unit) {
        gap(parent, 8); parent.addView(action(s, primary, run))
    }
    private fun render() {
        introActive = false
        root.removeAllViews()
        val top = row().apply { setPadding(dp(16), dp(12), dp(16), dp(12)) }
        top.addView(SymbolView(this, "brand", 0xFF8B5CF6.toInt(), 0xFF2583FF.toInt()), dp(38), dp(38))
        top.addView(text("BLAZT", 23, true), LinearLayout.LayoutParams(0, -2, 1f).apply { leftMargin = dp(8) })
        top.addView(SymbolView(this, "person", palette.accent).apply {
            contentDescription = "Profil"; setOnClickListener { navigate("Profil") }
        }, dp(32), dp(32))
        root.addView(top)
        val scroll = ScrollView(this).apply { isFillViewport = true; isVerticalScrollBarEnabled = false }
        scrollView = scroll
        root.addView(scroll, LinearLayout.LayoutParams(-1, 0, 1f))
        body = column().apply { setPadding(dp(16), dp(8), dp(16), dp(24)) }
        scroll.addView(body)
        when(page) {
            "Accueil" -> home()
            "Explorer", "Favoris" -> directory()
            "Partenaires" -> partnerPage()
            "Profil" -> profile()
            "Détails" -> detailPage()
            "Paramètres" -> settings()
        }
        val nav = row().apply {
            setBackgroundColor(palette.surface); setPadding(dp(4), dp(6), dp(4), dp(6))
        }
        val selected = when(page) { "Détails" -> previous; "Paramètres" -> "Profil"; else -> page }
        tabs.forEach { (name, icon) ->
            val active = name == selected
            val item = column().apply {
                gravity = Gravity.CENTER
                setPadding(0, dp(4), 0, dp(4))
                background = palette.shape(if (active) palette.line else palette.surface, dp(14).toFloat())
                contentDescription = name
                setOnClickListener { navigate(name) }
            }
            item.addView(SymbolView(this, icon, if (active) palette.accent else palette.muted), dp(24), dp(24))
            item.addView(text(name, 11, active, if (active) palette.accent else palette.muted))
            nav.addView(item, LinearLayout.LayoutParams(0, -2, 1f).apply { leftMargin = dp(2); rightMargin = dp(2) })
        }
        root.addView(nav)
    }
    private fun navigate(destination: String, initialQuery: String = "", initialCategory: String = "Tous") {
        page = destination; query = initialQuery; category = initialCategory
        if (destination == "Explorer") loadExplore(true)
        render()
        if (destination == "Partenaires" || destination == "Accueil") loadPartners()
    }
    @Deprecated("Android back navigation")
    override fun onBackPressed() {
        if (introActive) { prefs.edit().putBoolean("introduced", true).apply(); navigate("Accueil"); return }
        when(page) {
            "Détails" -> { returnFromDetail() }
            "Paramètres" -> navigate("Profil")
            "Accueil" -> super.onBackPressed()
            else -> navigate("Accueil")
        }
    }
    private fun home() {
        val hero = panel().apply { background = palette.shape(palette.hero, dp(22).toFloat()) }
        hero.addView(text("DÉCOUVERTE  /  BLAZT", 12, true, palette.glow))
        gap(hero, 8)
        hero.addView(text("Annuaire WhatsApp", 28, true, 0xFFFFFFFF.toInt()))
        gap(hero, 4)
        hero.addView(text("Explore les groupes et chaînes WhatsApp de l’annuaire.", 16, false, 0xFFCCE0E6.toInt()))
        stackAction(hero, "Explorer l’annuaire", true) { navigate("Explorer") }
        body.addView(hero)
        gap(body, 14)
        val search = EditText(this).apply {
            hint = "Rechercher une communauté"
            setSingleLine()
            imeOptions = android.view.inputmethod.EditorInfo.IME_ACTION_SEARCH
            setTextColor(palette.text); setHintTextColor(palette.muted)
            background = palette.shape(palette.surface, dp(14).toFloat(), true)
            padding(this, 12)
            setOnEditorActionListener { _, _, _ ->
                val value = this.text.toString().trim()
                navigate("Explorer", value); true
            }
        }
        body.addView(search)
        stackAction(body, "Rechercher") {
            val value = search.text.toString().trim()
            navigate("Explorer", value)
        }
        gap(body, 10)
        val categories = row()
        listOf("Groupe", "Chaîne", "Communauté").forEach { type ->
            categories.addView(action(type) {
                navigate("Explorer", initialCategory = type)
            }, LinearLayout.LayoutParams(0, -2, 1f).apply { rightMargin = dp(3) })
        }
        body.addView(categories)
        stackAction(body, "＋  Proposer un groupe") { groupForm() }
        section("Populaires", "Les liens les plus consultés")
        if (loading) body.addView(text("Synchronisation…", 14, false, palette.muted))
        if (error.isNotEmpty()) retry(error) { refresh() }
        groups.sortedByDescending { it.clicks }.take(3).forEach { groupCard(body, it) }
        if (groups.isEmpty() && !loading) body.addView(text("Aucun groupe disponible.", 15, false, palette.muted))
        section("À découvrir", "Une sélection de l’annuaire")
        groups.sortedBy { it.name.lowercase() }.take(3).forEach { groupCard(body, it) }
        section("Partenaires", "Les collaborations BLAZT")
        partners.take(2).forEach { partnerCard(body, it) }
        if (partners.isEmpty()) body.addView(text("Consulte les partenaires de BLAZT.", 15, false, palette.muted))
        stackAction(body, "Voir les partenaires") { navigate("Partenaires") }
    }
    private fun section(title: String, sub: String) {
        gap(body, 22); body.addView(text(title, 22, true))
        body.addView(text(sub, 14, false, palette.muted)); gap(body, 6)
    }
    private fun retry(message: String, run: () -> Unit) {
        body.addView(text(message, 14, false, palette.muted)); stackAction(body, "Réessayer", run = run)
    }
    private fun directory() {
        body.addView(text(if (page == "Favoris") "Mes favoris" else "Explorer", 26, true))
        body.addView(text(if (page == "Favoris") "Retrouve tes liens enregistrés sur cet appareil." else "Recherche et filtre les communautés.", 15, false, palette.muted))
        gap(body, 12)
        val search = EditText(this).apply {
            hint = "Rechercher un groupe"; setSingleLine(); setText(query)
            setTextColor(palette.text); setHintTextColor(palette.muted)
            background = palette.shape(palette.surface, dp(14).toFloat(), true); padding(this, 12)
        }
        body.addView(search); gap(body, 10)
        val types = listOf("Tous", "Groupe", "Chaîne", "Communauté")
        val chips = row()
        types.forEach { type ->
            val chip = text(type, 13, type == category, if (type == category) palette.accent else palette.muted).apply {
                gravity = Gravity.CENTER; padding(this, 6)
                background = palette.shape(palette.surface, dp(12).toFloat(), true)
                setOnClickListener {
                    category = type
                    if (page == "Explorer") loadExplore(true)
                    render()
                }
            }
            chips.addView(chip, LinearLayout.LayoutParams(0, -2, 1f).apply { rightMargin = dp(3) })
        }
        body.addView(chips); gap(body, 8)
        val sorts = listOf("Catalogue", "Nom A–Z")
        body.addView(action("Tri · $sort") {
            AlertDialog.Builder(this).setTitle("Trier les résultats").setItems(sorts.toTypedArray()) { _, i ->
                sort = sorts[i]
                if (page == "Explorer") loadExplore(true)
                render()
            }.show()
        })
        gap(body, 8)
        results = column(); body.addView(results)
        renderResults()
        search.addTextChangedListener(object : TextWatcher {
            override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) {}
            override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) {
                query = s.toString()
                if (page == "Explorer") {
                    exploreGeneration++
                    searchTask?.let { searchHandler.removeCallbacks(it) }
                    searchTask = Runnable { loadExplore(true) }.also { searchHandler.postDelayed(it, 350) }
                } else renderResults()
            }
            override fun afterTextChanged(s: Editable?) {}
        })
    }
    private fun renderResults() {
        if (!::results.isInitialized) return
        results.removeAllViews()
        if (page == "Explorer" && exploreLoading) results.addView(text("Chargement…", 14, false, palette.muted))
        if (page == "Explorer" && exploreError.isNotEmpty()) {
            results.addView(text(exploreError, 14, false, palette.muted))
            stackAction(results, "Réessayer") { loadExplore(true) }
        }

        val filtered = if (page == "Favoris") favoriteGroups.values.filter { DirectoryRules.matches(it, query, category) } else explored
        if (filtered.isEmpty() && !exploreLoading) results.addView(text("Aucun résultat pour cette sélection.", 16))
        filtered.forEach { groupCard(results, it) }
        if (page == "Explorer" && exploreMore && !exploreLoading)
            stackAction(results, "Afficher la suite") { loadExplore(false) }
    }
    private fun groupCard(parent: LinearLayout, g: Group) {
        val card = panel()
        val head = row()
        val image = thumbnail(g.image, g.name)
        head.addView(image, dp(54), dp(54))
        val names = column().apply { setPadding(dp(12), 0, 0, 0) }
        names.addView(text(g.name, 18, true))
        names.addView(text("${g.category} · ${g.clicks} visites", 13, false, palette.muted))
        head.addView(names, LinearLayout.LayoutParams(0, -2, 1f)); card.addView(head)
        if (g.description.isNotBlank()) {
            gap(card, 8); card.addView(text(g.description, 15, false, palette.muted).apply { maxLines = 2 })
        }
        card.setOnClickListener { openDetail(g) }
        stackAction(card, "Voir le groupe") { openDetail(g) }
        stackAction(card, if (g.id in favorites) "Retirer des favoris" else "Ajouter aux favoris") {
            toggleFavorite(g)
            if (page == "Explorer" || page == "Favoris") renderResults() else render()
        }
        stackAction(card, "Rejoindre", true) { prepareInvitation(card, g) }
        gap(parent, 10); parent.addView(card)
    }
    private fun thumbnail(url: String, name: String): View {
        val frame = FrameLayout(this).apply { background = palette.shape(palette.line, dp(14).toFloat()); clipToOutline = true }
        frame.addView(text(name.take(1).uppercase(), 22, true, palette.accent).apply { gravity = Gravity.CENTER })
        if (url.startsWith("https://") || url.startsWith("data:image/")) {
            val image = ImageView(this).apply { scaleType = ImageView.ScaleType.CENTER_CROP; contentDescription = name }
            frame.addView(image)
            imageCache.get(url)?.let { image.setImageBitmap(it); return frame }
            images.execute {
                val bmp = runCatching {
                    val bytes = if (url.startsWith("data:image/")) {
                        android.util.Base64.decode(url.substringAfter(","), android.util.Base64.DEFAULT)
                    } else {
                        val conn = URL(url).openConnection().apply { connectTimeout = 7000; readTimeout = 7000 }
                        conn.getInputStream().use { input ->
                            val out = java.io.ByteArrayOutputStream()
                            val buf = ByteArray(8192)
                            while (true) { val n = input.read(buf); if (n < 0) break; if (out.size() + n > 5 * 1024 * 1024) return@runCatching null; out.write(buf, 0, n) }
                            out.toByteArray()
                        }
                    }
                    val options = BitmapFactory.Options().apply { inJustDecodeBounds = true }
                    BitmapFactory.decodeByteArray(bytes, 0, bytes.size, options)
                    options.inSampleSize = 2
                    while (maxOf(options.outWidth, options.outHeight) / options.inSampleSize > 256) options.inSampleSize *= 2
                    options.inJustDecodeBounds = false
                    BitmapFactory.decodeByteArray(bytes, 0, bytes.size, options)
                }.getOrNull()
                if (bmp != null) { imageCache.put(url, bmp); runOnUiThread { image.setImageBitmap(bmp) } }
            }
        }
        return frame
    }
    private fun openDetail(g: Group) {
        previousScroll = scrollView.scrollY
        previous = page; detail = g; page = "Détails"; render()
    }
    private fun returnFromDetail() {
        page = previous; render()
        scrollView.post { scrollView.scrollTo(0, previousScroll) }
    }
    private fun detailPage() {
        val g = detail ?: return
        body.addView(action("←  Retour") { returnFromDetail() })
        gap(body, 12)
        val card = panel()
        card.addView(thumbnail(g.image, g.name), -1, dp(110))
        gap(card, 12); card.addView(text(g.name, 26, true))
        card.addView(text("${g.category} · ${g.clicks} visites", 14, false, palette.muted))
        gap(card, 12); card.addView(text(g.description, 16))
        stackAction(card, "Rejoindre", true) { prepareInvitation(card, g) }
        stackAction(card, if (g.id in favorites) "Retirer des favoris" else "Ajouter aux favoris") {
            toggleFavorite(g); render()
        }
        stackAction(card, "Partager") { share("${g.name}\n${g.link}") }
        body.addView(card)
    }
    private fun loadExplore(reset: Boolean) {
        if (page != "Explorer") return
        searchTask?.let { searchHandler.removeCallbacks(it) }
        val generation = if (reset) ++exploreGeneration else exploreGeneration
        val offset = if (reset) 0 else explored.size
        if (!reset && exploreLoading) return
        if (reset) { explored = emptyList(); exploreMore = false }
        val term = query
        val type = category
        val nameOrder = sort == "Nom A–Z"
        exploreLoading = true
        exploreError = ""
        if (::results.isInitialized && page == "Explorer") renderResults()
        worker.execute {
            val result = runCatching { DirectoryApi.groups(offset, term, type, nameOrder) }
            runOnUiThread {
                if (isDestroyed || generation != exploreGeneration) return@runOnUiThread
                exploreLoading = false
                result.onSuccess { rows ->
                    explored = if (reset) rows else (explored + rows).distinctBy { it.id }
                    exploreMore = rows.size == DirectoryApi.PAGE_SIZE
                    rows.filter { it.id in favorites }.forEach { favoriteGroups[it.id] = it }
                    saveFavoriteSnapshots()
                }.onFailure { exploreError = "Chargement impossible. Vérifie la connexion." }
                if (page == "Explorer") renderResults()
            }
        }
    }
    private fun saveFavoriteSnapshots() {
        val data = org.json.JSONArray()
        favoriteGroups.values.filter { it.id in favorites }.forEach { data.put(it.json()) }
        prefs.edit().putStringSet("favorites", favorites.toSet()).putString("favorite_snapshots", data.toString()).apply()
    }
    private fun toggleFavorite(g: Group) {
        if (favorites.remove(g.id)) favoriteGroups.remove(g.id)
        else { favorites.add(g.id); favoriteGroups[g.id] = g }
        saveFavoriteSnapshots()
    }
    private fun prepareInvitation(parent: LinearLayout, g: Group) {
        if (!DirectoryRules.whatsappLink(g.link)) { toast("Lien WhatsApp indisponible"); return }
        val ready = column()
        ready.addView(text("Invitation prête.", 14, false, palette.muted))
        stackAction(ready, "Ouvrir WhatsApp", true) {
            if (openUrl(g.link)) worker.execute { runCatching { DirectoryApi.click(g.id) } }
        }
        parent.addView(ready)
    }
    private fun refresh() {
        if (loading) return
        loading = true; error = ""
        worker.execute {
            val result = runCatching { DirectoryApi.groups() }
            runOnUiThread {
                if (isDestroyed || isFinishing) return@runOnUiThread
                loading = false
                result.onSuccess { list ->
                    groups = list
                    list.filter { it.id in favorites }.forEach { favoriteGroups[it.id] = it }
                    saveFavoriteSnapshots()
                    val a = org.json.JSONArray(); list.forEach { a.put(it.json()) }
                    prefs.edit().putString("cache", a.toString()).apply()
                }.onFailure { error = "Connexion indisponible. Les données enregistrées restent accessibles." }
                if (!introActive && page == "Accueil") render()
                else if (!introActive && page == "Favoris") renderResults()
            }
        }
    }
    private fun loadPartners(force: Boolean = false, more: Boolean = false) {
        if (partnerLoading) return
        if (!force && !more && partnerLoadedAt > 0 && android.os.SystemClock.elapsedRealtime() - partnerLoadedAt < 300_000L) return
        partnerLoading = true; partnerError = ""
        worker.execute {
            val r = runCatching { DirectoryApi.partners(if (more) partners.size else 0) }
            runOnUiThread {
                if (isDestroyed || isFinishing) return@runOnUiThread
                partnerLoading = false
                r.onSuccess { rows -> partners = if (more) (partners + rows).distinctBy { it.id } else rows; partnersMore = rows.size == DirectoryApi.PAGE_SIZE; partnerLoadedAt = android.os.SystemClock.elapsedRealtime() }.onFailure { partnerError = "Partenaires indisponibles." }
                if (!introActive && page in listOf("Partenaires", "Accueil")) render()
            }
        }
    }
    private var introActive = false
    private fun partnerPage() {
        body.addView(text("Partenaires", 26, true))
        body.addView(text("Les collaborations approuvées par BLAZT.", 15, false, palette.muted))
        stackAction(body, "Devenir partenaire", true) { partnerForm() }
        if (partnerLoading) body.addView(text("Chargement…", 14, false, palette.muted))
        if (partnerError.isNotEmpty()) retry(partnerError) { loadPartners() }
        if (partners.isEmpty() && !partnerLoading) body.addView(text("Aucun partenaire disponible.", 15))
        partners.forEach { partnerCard(body, it) }
        if (partnersMore && !partnerLoading) stackAction(body, "Afficher la suite") { loadPartners(more = true) }
        stackAction(body, "Actualiser") { loadPartners(true) }
    }
    private fun partnerCard(parent: LinearLayout, p: Partner) {
        val card = panel()
        val head = row()
        head.addView(thumbnail(p.logo, p.name), dp(50), dp(50))
        head.addView(text(p.name, 19, true), LinearLayout.LayoutParams(-2, -2).apply { leftMargin = dp(10) })
        card.addView(head); gap(card, 8)
        card.addView(text(p.type, 13, false, palette.accent))
        card.addView(text(p.description, 15, false, palette.muted))
        p.gallery.take(5).filter { it.startsWith("https://") }.forEach {
            gap(card, 8); card.addView(thumbnail(it, p.name), -1, dp(90))
        }
        stackAction(card, "Visiter") { openUrl(p.url) }
        gap(parent, 10); parent.addView(card)
    }
    private fun profile() {
        body.addView(text("Mon espace", 26, true))
        body.addView(text("Préférences et activités sur cet appareil.", 15, false, palette.muted))
        stackAction(body, "Mes favoris") { navigate("Favoris") }
        stackAction(body, "Proposer un groupe", true) { groupForm() }
        stackAction(body, "Devenir partenaire") { partnerForm() }
        stackAction(body, "Paramètres") { navigate("Paramètres") }
        stackAction(body, "Partager BLAZT") { share("BLAZT : https://devnas2.github.io/Page-de-t-l-chargement-/") }
        stackAction(body, "Assistance") { support() }
    }
    private fun settings() {
        body.addView(text("Paramètres", 26, true))
        stackAction(body, "Thème · ${if (palette.dark) "Sombre" else "Clair"}") {
            prefs.edit().putBoolean("dark", !palette.dark).apply(); recreate()
        }
        stackAction(body, "Revoir l’introduction") { onboarding(0) }
        stackAction(body, "Confidentialité") {
            info("Confidentialité", "Les favoris et préférences sont enregistrés sur cet appareil. Les demandes de groupe et de partenariat sont envoyées à Supabase pour validation.")
        }
        stackAction(body, "Conditions d’utilisation") {
            info("Conditions d’utilisation", "Les liens ouvrent des communautés externes. Vérifie les règles de chaque communauté avant de la rejoindre.")
        }
        stackAction(body, "À propos") { info("BLAZT", "Annuaire de communautés WhatsApp · Version 1.0") }
        body.addView(text("Notifications push non configurées.", 14, false, palette.muted))
    }
    private fun onboarding(index: Int) {
        introActive = true
        val titles = listOf("Découvre des communautés", "Explore les catégories", "Rejoins sur WhatsApp", "Retrouve tes favoris")
        val descriptions = listOf("Parcours les groupes et chaînes de l’annuaire.", "Filtre les résultats selon tes centres d’intérêt.",
            "Ouvre les liens de tes communautés préférées.", "Enregistre les liens utiles sur cet appareil.")
        root.removeAllViews()
        val intro = column().apply { gravity = Gravity.CENTER_VERTICAL; padding(this, 24) }
        root.addView(intro, LinearLayout.LayoutParams(-1, -1))
        intro.addView(SymbolView(this, "brand", 0xFF8B5CF6.toInt(), 0xFF2583FF.toInt()), dp(86), dp(86))
        gap(intro, 16); intro.addView(text("BLAZT  ·  ${index + 1}/4", 14, true, palette.accent))
        gap(intro, 8); intro.addView(text(titles[index], 30, true))
        intro.addView(text(descriptions[index], 17, false, palette.muted))
        intro.alpha = 0f; intro.animate().alpha(1f).setDuration(220).start()
        fun finishIntro() { prefs.edit().putBoolean("introduced", true).apply(); navigate("Accueil") }
        stackAction(intro, if (index == 3) "Commencer" else "Suivant", true) {
            if (index == 3) finishIntro() else onboarding(index + 1)
        }
        stackAction(intro, "Passer") { finishIntro() }
    }
    private fun groupForm() {
        info("Proposer un groupe", "Un compte est nécessaire. La connexion Google n’est pas encore disponible dans cette version.")
    }
    private fun support() {
        AlertDialog.Builder(this).setTitle("Assistance BLAZT")
            .setMessage("Comment rejoindre un groupe ? Prépare l’invitation puis ouvre WhatsApp. Pour toute autre demande, contacte BLAZT.")
            .setNegativeButton("Fermer", null).setPositiveButton("Écrire un e-mail") { _, _ ->
                try {
                    startActivity(Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:blaztstudio1@gmail.com")))
                } catch (_: Exception) { toast("Aucune application e-mail disponible") }
            }.show()
    }
    private fun partnerForm() {
        val form = column().apply { padding(this, 16) }
        val name = field(form, "Nom du projet")
        val types = listOf("Application", "Site web", "Communauté", "Service", "Autre")
        val type = Spinner(this).apply { adapter = ArrayAdapter(this@MainActivity, android.R.layout.simple_spinner_dropdown_item, types) }
        form.addView(type)
        val url = field(form, "Adresse du site (https)")
        val desc = field(form, "Description")
        val dialog = formDialog("Candidature partenaire", form)
        dialog.setOnShowListener {
            dialog.getButton(-1).setOnClickListener {
                val n = name.text.toString().trim(); val u = url.text.toString().trim(); val d = desc.text.toString().trim()
                val uri = Uri.parse(u)
                if (n.isEmpty() || n.length > 90 || d.isEmpty() || uri.scheme != "https" || uri.host.isNullOrBlank()) {
                    toast("Vérifie les informations du projet."); return@setOnClickListener
                }
                submit(dialog) { DirectoryApi.submitPartner(n, types[type.selectedItemPosition], u, d) }
            }
        }; dialog.show()
    }
    private fun field(parent: LinearLayout, hint: String) = EditText(this).apply { this.hint = hint; parent.addView(this) }
    private fun formDialog(title: String, form: LinearLayout) = AlertDialog.Builder(this).setTitle(title)
        .setView(ScrollView(this).apply { addView(form) }).setNegativeButton("Annuler", null).setPositiveButton("Envoyer", null).create()
    private fun submit(dialog: AlertDialog, run: () -> Unit) {
        dialog.getButton(-1).isEnabled = false
        dialog.getButton(-1).text = "Envoi…"
        worker.execute {
            val result = runCatching(run)
            runOnUiThread {
                if (isDestroyed || isFinishing) return@runOnUiThread
                result.onSuccess { dialog.dismiss(); toast("Proposition envoyée pour validation.") }
                    .onFailure { dialog.getButton(-1).isEnabled = true; dialog.getButton(-1).text = "Envoyer"; toast("Envoi impossible. Réessaie plus tard.") }
            }
        }
    }
    private fun info(title: String, message: String) { AlertDialog.Builder(this).setTitle(title).setMessage(message).setPositiveButton("Fermer", null).show() }
    private fun share(s: String) { startActivity(Intent.createChooser(Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, s), "Partager")) }
    private fun openUrl(url: String): Boolean {
        val uri = Uri.parse(url)
        if (uri.scheme !in listOf("https", "http") || uri.host.isNullOrBlank()) { toast("Lien indisponible"); return false }
        return try { startActivity(Intent(Intent.ACTION_VIEW, uri)); true } catch (_: Exception) { toast("Aucune application disponible"); false }
    }
    private fun toast(s: String) { Toast.makeText(this, s, Toast.LENGTH_SHORT).show() }
}






