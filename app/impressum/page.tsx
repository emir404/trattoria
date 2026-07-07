import type { Metadata } from "next";
import { LegalPage, LegalSection } from "../components/LegalPage";

export const metadata: Metadata = {
  title: "Impressum – Trattoria Lara",
  description:
    "Impressum der Ristorante Pizzeria Lara TRATTORIA, Falkenstraße 16, 23564 Lübeck.",
};

export default function ImpressumPage() {
  return (
    <LegalPage title="Impressum">
      <LegalSection heading="Dienstanbieter">
        <p>
          Komal Habib, Ristorante Pizzeria Lara TRATTORIA
          <br />
          Falkenstraße 16
          <br />
          23564 Lübeck
          <br />
          Schleswig-Holstein, DE
        </p>
      </LegalSection>

      <LegalSection heading="USt-IdNr.">
        <p>DE55ZZZ00000032250</p>
      </LegalSection>

      <LegalSection heading="Kontaktmöglichkeiten">
        <p>
          Telefon:{" "}
          <a href="tel:+4945139689244" className="hover:opacity-70">
            +49 451 39689244
          </a>
          <br />
          E-Mail:{" "}
          <a href="mailto:azaanehsan907@gmail.com" className="hover:opacity-70">
            azaanehsan907@gmail.com
          </a>
        </p>
      </LegalSection>

      <LegalSection heading="Social Media">
        <p>
          Dieses Impressum gilt auch für folgende Onlinepräsenz:{" "}
          <a
            href="https://www.facebook.com/RestaurantTrattoriaLara"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-70"
          >
            facebook.com/RestaurantTrattoriaLara
          </a>
        </p>
      </LegalSection>

      <LegalSection heading="Haftung für Inhalte">
        <p>
          Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte
          auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach
          §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht
          verpflichtet, übermittelte oder gespeicherte fremde Informationen zu
          überwachen. Bei Bekanntwerden von entsprechenden Rechtsverletzungen
          werden wir diese Inhalte umgehend entfernen.
        </p>
      </LegalSection>

      <LegalSection heading="Haftung für Links">
        <p>
          Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren
          Inhalte wir keinen Einfluss haben. Für die Inhalte der verlinkten
          Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten
          verantwortlich. Bei Bekanntwerden von Rechtsverletzungen werden wir
          derartige Links umgehend entfernen.
        </p>
      </LegalSection>

      <LegalSection heading="Urheberrecht">
        <p>
          Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen
          Seiten unterliegen dem deutschen Urheberrecht. Downloads und Kopien
          dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch
          gestattet.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
