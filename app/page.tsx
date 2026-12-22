import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Ball from "./ball";
import Guide from "./guide";

export default function Home() {
  return (
    <main>
      <section className="hero intro">
        <div className="controls">
          <h1>
            Sorteie números
            <br />
            sem repetição
          </h1>
          <p>
            Escolha o intervalo, sorteie um número por vez e acompanhe a
            sequência completa.
          </p>
          <Link className="draw" href="/sorteio">
            Ir para o sorteio <ArrowRight />
          </Link>
        </div>
        <Ball />
      </section>
      <Guide />
    </main>
  );
}
