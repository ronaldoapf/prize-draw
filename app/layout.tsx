import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import "./globals.css";
import "./guide.css";
import Site from "./site";

export const metadata = {
  title: "Sorteador de números online sem repetição",
  description:
    "Escolha um intervalo, sorteie um número por vez e acompanhe o histórico sem repetições. Veja como usar o sorteador em um bingo.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Site>{children}</Site>
      </body>
    </html>
  );
}
