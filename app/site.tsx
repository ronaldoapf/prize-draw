"use client";
import Link from "next/link";
import { CircleHelp, Dices, Moon, Sun } from "lucide-react";
import { createContext, useContext, useRef, useState } from "react";

function useSequence() {
  const [from, setFrom] = useState("1");
  const [to, setTo] = useState("99");
  const [draws, setDraws] = useState<number[]>([]);
  const swaps = useRef(new Map<number, number>());

  return { from, setFrom, to, setTo, draws, setDraws, swaps };
}
const SequenceContext = createContext<ReturnType<typeof useSequence> | null>(
  null,
);
export function useDrawSession() {
  const session = useContext(SequenceContext);
  if (!session) throw new Error("Sessão de sorteio indisponível.");
  return session;
}
export default function Site({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);
  const sequence = useSequence();
  return (
    <div className={dark ? "site dark" : "site"}>
      <header id="sorteador">
        <Link href="/" className="brand">
          <span>
            <Dices size={27} />
          </span>
          Sorteador
        </Link>
        <nav>
          <Link href="/#como-funciona" aria-label="Como funciona">
            <CircleHelp size={19} />
            <span>Como funciona</span>
          </Link>
          <Link className="faqLink" href="/#duvidas">
            Dúvidas
          </Link>
          <button
            aria-label={dark ? "Usar tema claro" : "Usar tema escuro"}
            onClick={() => setDark(!dark)}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
        </nav>
      </header>

      <SequenceContext.Provider value={sequence}>
        {children}
      </SequenceContext.Provider>
    </div>
  );
}
