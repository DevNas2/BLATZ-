import app.blazt.directory.DirectoryRules;
import app.blazt.directory.Group;

public class DirectorySmokeTest {
    private static void check(boolean value, String name) {
        if (!value) throw new AssertionError(name);
    }
    public static void main(String[] args) {
        Group group = new Group("1", "Musique", "Groupe", "https://chat.whatsapp.com/abc", "Discussion", 2);
        DirectoryRules rules = DirectoryRules.INSTANCE;
        check(rules.matches(group, "musique", "Tous"), "search");
        check(!rules.matches(group, "", "Chaîne"), "category");
        check(rules.matches(group, " discussion ", "Groupe"), "trim");
        check(rules.whatsappLink(group.getLink()), "whatsapp");
        check(!rules.whatsappLink("https://chat.whatsapp.com.example.org/abc"), "invalid host");
        check(!rules.whatsappLink("http://chat.whatsapp.com/abc"), "invalid scheme");
        System.out.println("6 contrôles réussis.");
    }
}
