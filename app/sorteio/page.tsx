"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  History,
  RotateCcw,
  Shuffle,
  X,
  Check,
  Keyboard,
  Settings2,
  Volume2,
  VolumeX,
  LoaderCircle,
} from "lucide-react";
import { useDrawSession } from "../site";
import { drumRoll, cymbalCrash, preloadAudio } from "./sounds";
import Drums from "./drums";
import Ball from "../ball";

const durations = [0.5, 1, 1.8, 2, 3, 5, 10];

function rangeError(start: number, end: number) {
  if (![start, end].every((n) => Number.isInteger(n) && n >= 1))
    return "Use números inteiros positivos.";
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end))
    return "Use valores até 9.007.199.254.740.991.";
  if (start > end) return "O início deve ser menor ou igual ao fim.";
}

export default function Sorteio() {
  const { from, setFrom, to, setTo, draws, setDraws, swaps } = useDrawSession();
  const [sound, setSound] = useState(true);
  const audio = useRef<AudioContext | null>(null);

  function startAudio() {
    try {
      audio.current ??= new AudioContext();
      if (audio.current.state === "suspended")
        void audio.current.resume().catch(() => {});
    } catch {
      // O sorteio continua em navegadores sem suporte a áudio.
    }
  }

  function stopAudio() {
    void audio.current?.close().catch(() => {});
    audio.current = null;
  }

  const [animate, setAnimate] = useState(false);
  const [duration, setDuration] = useState(1.8);
  const [preview, setPreview] = useState<number | null>(null);
  const [finishing, setFinishing] = useState(false);
  const rolling = preview !== null;
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    void preloadAudio();
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    try {
      setSound(localStorage.getItem("sorteador.sound") !== "false");
      const seconds = Number(localStorage.getItem("sorteador.duration"));
      if (durations.includes(seconds)) setDuration(seconds);
      const saved = localStorage.getItem("sorteador.animation");
      setAnimate(saved === null ? !reduced : saved === "true");
    } catch {
      setAnimate(!reduced);
    }
    return () => {
      window.clearTimeout(timer.current);
      stopAudio();
    };
  }, []);

  function saveSetting(key: string, value: number | boolean) {
    try {
      localStorage.setItem("sorteador." + key, String(value));
    } catch {
      // A preferência ainda funciona quando o navegador bloqueia o armazenamento.
    }
  }

  const dialog = useRef<HTMLDialogElement>(null);
  const drawButton = useRef<HTMLButtonElement>(null);
  const start = Number(from);
  const end = Number(to);
  const error = rangeError(start, end);
  const total = error ? 0 : end - start + 1;
  const active = draws.length > 0;
  const done = active && draws.length === total;

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (
        event.code === "Space" &&
        event.target === document.body &&
        !dialog.current?.open &&
        drawButton.current &&
        drawButton.current.getBoundingClientRect().bottom > 0
      ) {
        event.preventDefault();
        if (!event.repeat) drawButton.current?.click();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  function draw() {
    if (error || done || rolling) return;
    window.clearTimeout(timer.current);
    setFinishing(false);
    if (sound) startAudio();
    if (!animate) return reveal();

    // As prévias são apenas visuais. O sorteio ocorre ao final da animação.
    const durationMs = duration * 1000;
    const started = performance.now();
    const count = total - draws.length;
    let index = Math.floor(Math.random() * count);
    if (audio.current) void drumRoll(audio.current, duration);
    function tick() {
      const elapsed = performance.now() - started;
      if (elapsed >= durationMs) {
        setPreview(null);
        setFinishing(true);
        timer.current = window.setTimeout(() => setFinishing(false), 750);
        reveal();
        return;
      }
      setPreview(start + (swaps.current.get(index) ?? index));
      if (count > 1) {
        const offset = 1 + Math.floor(Math.random() * (count - 1));
        index =
          index >= count - offset ? index - (count - offset) : index + offset;
      }
      const delay = 65 + 320 * (elapsed / durationMs) ** 3;
      timer.current = window.setTimeout(
        tick,
        Math.min(delay, durationMs - elapsed),
      );
    }
    tick();
  }

  function reveal() {
    // Fisher-Yates parcial: guardamos apenas as posições que mudaram.
    const last = total - draws.length - 1;
    const index = Math.floor(Math.random() * (last + 1));
    const remaining = swaps.current;
    const next = start + (remaining.get(index) ?? index);
    remaining.set(index, remaining.get(last) ?? last);
    remaining.delete(last);
    setDraws([...draws, next]);
    if (audio.current) void cymbalCrash(audio.current);
  }

  return (
    <>
      <main>
        <section className="hero">
          <div className="controls">
            <h1>Sorteio de números</h1>
            <p>
              {done
                ? "Todos os números foram sorteados."
                : active
                  ? "Continue sorteando sem repetir números."
                  : "Sorteie um número por vez, sem repetição."}
            </p>
            <div
              className={
                Math.max(from.length, to.length) > 6 ? "fields long" : "fields"
              }
            >
              <label>
                De
                <input
                  type="number"
                  inputMode="numeric"
                  min="1"
                  disabled={active || rolling}
                  value={from}
                  className={from.length > 3 ? "compact" : undefined}
                  onChange={(e) => setFrom(e.target.value)}
                />
              </label>
              <ArrowRight size={22} />
              <label>
                Até
                <input
                  type="number"
                  inputMode="numeric"
                  min="1"
                  disabled={active || rolling}
                  value={to}
                  className={to.length > 3 ? "compact" : undefined}
                  onChange={(e) => setTo(e.target.value)}
                />
              </label>
            </div>
            {error && (
              <div className="error" role="alert">
                {error}
              </div>
            )}
            <button
              ref={drawButton}
              className="draw"
              disabled={!!error || done || rolling}
              onClick={draw}
            >
              {rolling ? (
                <LoaderCircle className="spinner" />
              ) : done ? (
                <Check />
              ) : (
                <Shuffle />
              )}
              {rolling
                ? "Sorteando…"
                : done
                  ? "Sorteio concluído"
                  : active
                    ? "Sortear próximo"
                    : "Sortear número"}
            </button>
            <div className="animationSettings">
              <button
                type="button"
                role="switch"
                aria-checked={animate}
                disabled={rolling}
                className="animationSwitch"
                onClick={() => {
                  setAnimate(!animate);
                  saveSetting("animation", !animate);
                }}
              >
                <Settings2 size={18} /> Animação
                <span aria-hidden="true" />
              </button>
              <select
                aria-label="Duração da animação"
                title="Duração da animação"
                disabled={!animate || rolling}
                value={duration}
                onChange={(event) => {
                  const seconds = Number(event.target.value);
                  setDuration(seconds);
                  saveSetting("duration", seconds);
                }}
              >
                {durations.map((seconds) => (
                  <option value={seconds} key={seconds}>
                    {String(seconds).replace(".", ",")} s
                  </option>
                ))}
              </select>
              <button
                type="button"
                role="switch"
                aria-checked={sound}
                className="animationSwitch"
                onClick={() => {
                  if (sound) stopAudio();
                  else startAudio();
                  setSound(!sound);
                  saveSetting("sound", !sound);
                }}
              >
                {sound ? <Volume2 size={18} /> : <VolumeX size={18} />} Som
                <span aria-hidden="true" />
              </button>
            </div>
          </div>
          <Ball
            duration={duration}
            value={
              rolling && total - draws.length === 1
                ? undefined
                : (preview ?? draws.at(-1))
            }
            rolling={rolling}
            animate={animate}
          >
            {animate && (rolling || (active && finishing)) && (
              <Drums rolling={rolling} />
            )}
          </Ball>
        </section>
        <section className="history">
          <div className="heading">
            <History size={23} />
            <h2>Números sorteados</h2>
            <span className="count">
              {draws.length} de {total}
            </span>
            <button
              disabled={!active || rolling}
              onClick={() => dialog.current?.showModal()}
              aria-label="Reiniciar sorteio"
            >
              <RotateCcw size={17} />
              <span>Reiniciar</span>
            </button>
          </div>
          {active ? (
            <ol>
              {draws.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ol>
          ) : (
            <div className="empty">
              <div aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              Os números sorteados aparecerão aqui.
            </div>
          )}
        </section>
        <div className="hint">
          <Keyboard size={18} /> Pressione <kbd>Espaço</kbd> para sortear
        </div>
      </main>
      <dialog ref={dialog} aria-labelledby="title">
        <button
          className="close"
          aria-label="Fechar"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <h2 id="title">Reiniciar sorteio?</h2>
        <p>
          A sequência atual será apagada. Você poderá escolher outro intervalo.
        </p>
        <button
          className="confirm"
          onClick={() => {
            swaps.current.clear();
            setDraws([]);
            dialog.current?.close();
          }}
        >
          Reiniciar sorteio
        </button>
      </dialog>
    </>
  );
}
