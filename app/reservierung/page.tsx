import type { Metadata } from "next";
import { Reservation } from "../components/Reservation";

export const metadata: Metadata = {
  title: "Reservierung – Trattoria Lara",
  description:
    "Reservieren Sie Ihren Tisch in der Trattoria Lara telefonisch. Reservierungen für Feste und Feierlichkeiten sind möglich. Falkenstraße 16, 23564 Lübeck.",
};

export default function ReservierungPage() {
  return <Reservation />;
}
