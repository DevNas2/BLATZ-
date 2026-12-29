package app.blazt.directory

import org.junit.Assert.*
import org.junit.Test

class DirectoryRulesTest {
    private val group = Group("1", "Musique", "Groupe", "https://chat.whatsapp.com/abc", "Discussion", 2)
    @Test fun filtering() {
        assertTrue(DirectoryRules.matches(group, "musique", "Tous"))
        assertFalse(DirectoryRules.matches(group, "", "Chaîne"))
        assertTrue(DirectoryRules.matches(group, " discussion ", "Groupe"))
    }
    @Test fun links() {
        assertTrue(DirectoryRules.whatsappLink(group.link))
        assertFalse(DirectoryRules.whatsappLink("https://chat.whatsapp.com.example.org/abc"))
        assertFalse(DirectoryRules.whatsappLink("http://chat.whatsapp.com/abc"))
    }
}
