package app.blazt.directory

import org.json.JSONArray
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL

data class Group @JvmOverloads constructor(val id: String, val name: String, val category: String, val link: String,
                 val description: String, val clicks: Long, val image: String = "") {
    fun json() = JSONObject().put("id", id).put("name", name).put("category", category)
        .put("link", link).put("description", description).put("clicks", clicks).put("image", image)
    companion object {
        fun parse(o: JSONObject) = Group(o.optString("id"), o.optString("name"),
            o.optString("category"), o.optString("link"), o.optString("description"), o.optLong("clicks"), o.optString("image"))
    }
}
data class Partner(val id: String, val name: String, val description: String, val url: String, val type: String,
                   val logo: String = "", val gallery: List<String> = emptyList())

object DirectoryRules {
    fun matches(g: Group, query: String, category: String): Boolean =
        (category == "Tous" || g.category == category) &&
            (query.isBlank() || listOf(g.name, g.description, g.category).any { it.contains(query.trim(), ignoreCase = true) })
    fun whatsappLink(value: String): Boolean = try {
        val uri = java.net.URI(value.trim())
        uri.scheme.equals("https", true) && uri.host?.lowercase() in
            listOf("chat.whatsapp.com", "whatsapp.com", "www.whatsapp.com", "whatsapp.net") &&
            uri.rawUserInfo == null && !uri.path.isNullOrBlank() && uri.path != "/"
    } catch (_: Exception) { false }
}

object DirectoryApi {
    private const val BASE = "https://sfxamqoacoczxczgvocn.supabase.co"
    private const val KEY = "sb_publishable_34Quu1yFLtyCrhu5-hNqyA_NQyOPtgh"
    private fun request(path: String, body: JSONObject? = null): String {
        val connection = URL(BASE + path).openConnection() as HttpURLConnection
        try {
            connection.connectTimeout = 15000
            connection.readTimeout = 20000
            connection.setRequestProperty("apikey", KEY)
            connection.setRequestProperty("Accept", "application/json")
            if (body != null) {
                connection.requestMethod = "POST"
                connection.doOutput = true
                connection.setRequestProperty("Content-Type", "application/json")
                connection.outputStream.use { it.write(body.toString().toByteArray(Charsets.UTF_8)) }
            }
            val code = connection.responseCode
            if (code !in 200..299) throw IllegalStateException("Erreur serveur ($code).")
            return connection.inputStream.bufferedReader(Charsets.UTF_8).use { it.readText() }
        } finally { connection.disconnect() }
    }
    const val PAGE_SIZE = 20
    fun groups(offset: Int = 0, query: String = "", category: String = "Tous", byName: Boolean = false): List<Group> {
        fun encode(value: String) = java.net.URLEncoder.encode(value, "UTF-8").replace("+", "%20")
        val filters = mutableListOf("select=id,name,category,link,description,clicks,image",
            "order=${if (byName) "name.asc,id.asc" else "id.desc"}", "limit=$PAGE_SIZE", "offset=${offset.coerceAtLeast(0)}")
        if (category in listOf("Groupe", "Chaîne", "Communauté")) filters.add("category=eq.${encode(category)}")
        val term = query.trim().replace(Regex("[,()%*\\\\]"), " ").trim().take(100)
        if (term.isNotEmpty()) {
            val pattern = encode("%$term%")
            filters.add("or=(name.ilike.$pattern,description.ilike.$pattern,category.ilike.$pattern)")
        }
        val a = JSONArray(request("/rest/v1/groups?${filters.joinToString("&")}"))
        return (0 until a.length()).map { Group.parse(a.getJSONObject(it)) }
    }
    fun partners(offset: Int = 0): List<Partner> {
        val a = JSONArray(request("/rest/v1/partners?select=id,name,description,app_url,content_type,logo_url,gallery_urls&status=eq.approved&order=created_at.desc,id.asc&limit=$PAGE_SIZE&offset=${offset.coerceAtLeast(0)}"))
        return (0 until a.length()).map {
            val o = a.getJSONObject(it)
            Partner(o.optString("id"), o.optString("name"), o.optString("description"),
                o.optString("app_url"), o.optString("content_type"), o.optString("logo_url"),
                o.optJSONArray("gallery_urls")?.let { a -> (0 until a.length()).map { a.optString(it) } } ?: emptyList())
        }
    }
    fun click(id: String) { request("/rest/v1/rpc/increment_group_clicks", JSONObject().put("p_group_id", id)) }
    fun submitGroup(name: String, category: String, link: String, description: String) {
        request("/rest/v1/group_submissions", JSONObject().put("name", name).put("category", category)
            .put("link", link).put("description", description).put("status", "pending"))
    }
    fun submitPartner(name: String, type: String, url: String, description: String) {
        val result = JSONObject(request("/functions/v1/blazt-partners", JSONObject()
            .put("action", "submit").put("name", name).put("content_type", type)
            .put("app_url", url).put("description", description).put("logo_url", JSONObject.NULL)
            .put("gallery_urls", JSONArray())))
        if (!result.optBoolean("success")) throw IllegalStateException("Candidature refusée par le serveur.")
    }
}


