import { synonyms } from "@/data/synonyms";
import { Container } from "@/components/ui/Container";

/** One readable sentence naming the other words clients use for this page. */
export function AlsoSearched({ path, lang }: { path: string; lang: "en" | "ar" }) {
  const words = synonyms[path]?.[lang];
  if (!words) return null;
  const text =
    lang === "en"
      ? `Clients in Saudi Arabia also look for this as ${words.slice(0, -1).join(", ")} or ${words[words.length - 1]}.`
      : `يبحث العملاء في السعودية عن هذه الخدمة أيضاً بأسماء مثل: ${words.join("، ")}.`;
  return (
    <section className="pb-10">
      <Container>
        <p className="max-w-3xl text-sm leading-7 text-muted">{text}</p>
      </Container>
    </section>
  );
}
