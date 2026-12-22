import { ArrowRight, Plus, Shuffle, Sparkles, Ticket } from "lucide-react";
import Link from "next/link";

const questions = [
  [
    "Um número pode sair duas vezes?",
    "Cada número sai uma única vez por sequência. Quando todos os números do intervalo tiverem saído, o sorteio termina. Ao reiniciar, todos voltam a participar.",
  ],
  [
    "Posso sortear números acima de 99?",
    "Sim. O intervalo de 1 a 99 é só uma sugestão. Você pode usar, por exemplo, de 100 a 500 ou de 1 a 10.000. Os dois limites precisam ser números inteiros positivos.",
  ],
  [
    "Como faço para mudar o intervalo?",
    "Antes do primeiro sorteio, basta editar os campos De e Até. Se já tiver sorteado um número, clique em Reiniciar e confirme. Isso apaga a sequência atual e libera os campos.",
  ],
  [
    "O histórico fica salvo?",
    "O histórico fica disponível enquanto a página estiver aberta. Se quiser guardar o resultado, copie a sequência ou tire uma captura de tela antes de reiniciar, recarregar ou fechar a página.",
  ],
];

export default function Guide() {
  return (
    <div className="guide">
      <section id="como-funciona">
        <h2>Como funciona o sorteio?</h2>
        <div className="steps">
          <article>
            <div className="sample range" aria-hidden="true">
              <span>
                De <b>1</b>
              </span>
              <span>
                Até <b>75</b>
              </span>
            </div>
            <h3>1. Escolha o intervalo</h3>
            <p>
              Informe o primeiro e o último número. De 1 a 75, por exemplo,
              tanto o 1 quanto o 75 podem sair.
            </p>
          </article>
          <article>
            <div className="sample pick" aria-hidden="true">
              <Sparkles />
              <span>
                <Shuffle size={19} /> Sortear número
              </span>
              <Sparkles />
            </div>
            <h3>2. Sorteie um número</h3>
            <p>
              Clique em <strong>Sortear número</strong> ou pressione a barra de
              espaço. O resultado aparece em destaque na bola.
            </p>
          </article>
          <article>
            <div className="sample sequence" aria-hidden="true">
              <b>12</b>
              <b>48</b>
              <b>31</b>
            </div>
            <h3>3. Continue a sequência</h3>
            <p>
              Use <strong>Sortear próximo</strong> para tirar outro número. O
              histórico mostra os resultados na ordem em que saíram.
            </p>
          </article>
        </div>
      </section>
      <aside>
        <Ticket size={48} aria-hidden="true" />
        <div>
          <h3>Vai organizar um bingo?</h3>
          <p>
            Se as cartelas vão de 1 a 75, use esse intervalo e anuncie um número
            por vez. Quando alguém completar a cartela, confira os números no
            histórico.
          </p>
        </div>
        <Link href="/sorteio">
          Ir para o sorteio <ArrowRight size={18} />
        </Link>
      </aside>
      <section id="duvidas">
        <h2>Perguntas frequentes</h2>
        <div>
          {questions.map(([title, answer]) => (
            <details key={title}>
              <summary>
                {title}
                <Plus size={21} />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
