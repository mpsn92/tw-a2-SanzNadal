import { Injectable, signal, computed } from '@angular/core';
import preguntasJson from '../data/questions.json';

export interface Pregunta {
  id: number;
  tema: string;
  pregunta: string;
  opciones: string[];
  correcta: number;
}

export interface ResultadoPartida {
  fecha: string;
  tema: string;
  total: number;
  aciertos: number;
  porcentaje: number;
}

@Injectable({ providedIn: 'root' })
export class QuizService {
  private todasLasPreguntas: Pregunta[] = preguntasJson as Pregunta[];

  readonly temas = ['Redes', 'Hardware', 'Sistemas Operativos'];

  // Señales del estado del juego
  preguntasPartida = signal<Pregunta[]>([]);
  indiceActual = signal<number>(0);
  respuestaSeleccionada = signal<number | null>(null);
  respondida = signal<boolean>(false);
  aciertos = signal<number>(0);
  fallidas = signal<Pregunta[]>([]);
  temaActual = signal<string>('');
  esModoRepaso = signal<boolean>(false);

  // Señal derivada
  readonly preguntaActual = computed(() => this.preguntasPartida()[this.indiceActual()] ?? null);
  readonly totalPreguntas = computed(() => this.preguntasPartida().length);
  readonly progreso = computed(() =>
    this.totalPreguntas() > 0 ? Math.round((this.indiceActual() / this.totalPreguntas()) * 100) : 0,
  );
  readonly porcentajeFinal = computed(() =>
    this.totalPreguntas() > 0 ? Math.round((this.aciertos() / this.totalPreguntas()) * 100) : 0,
  );

  // Historial en localStorage
  historial = signal<ResultadoPartida[]>(this.cargarHistorial());

  private cargarHistorial(): ResultadoPartida[] {
    if (typeof localStorage === 'undefined') return [];
    try {
      return JSON.parse(localStorage.getItem('quiz_history_tw_a2') || '[]');
    } catch {
      return [];
    }
  }

  private guardarHistorial() {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('quiz_history_tw_a2', JSON.stringify(this.historial()));
    }
  }

  private shuffle<T>(array: T[]): T[] {
    const copia = [...array];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  // Iniciar partida normal
  iniciarQuiz(tema: string, cantidad: number) {
    const filtradas = this.todasLasPreguntas.filter((p) => p.tema === tema);
    const seleccionadas = this.shuffle(filtradas).slice(0, cantidad);
    this.configurarPartida(seleccionadas, tema, false);
  }

  // Ampliación: iniciar modo repaso con preguntas fallidas
  iniciarRepaso() {
    const fallidas = this.fallidas();
    if (fallidas.length === 0) return;
    this.configurarPartida(this.shuffle(fallidas), 'Repaso de fallos', true);
  }

  private configurarPartida(preguntas: Pregunta[], tema: string, esRepaso: boolean) {
    this.preguntasPartida.set(preguntas);
    this.indiceActual.set(0);
    this.respuestaSeleccionada.set(null);
    this.respondida.set(false);
    this.aciertos.set(0);
    this.temaActual.set(tema);
    this.esModoRepaso.set(esRepaso);
  }

  responder(indiceOpcion: number | null) {
    if (this.respondida()) return;
    const pregunta = this.preguntaActual();
    if (!pregunta) return;

    this.respuestaSeleccionada.set(indiceOpcion);
    this.respondida.set(true);

    if (indiceOpcion === pregunta.correcta) {
      this.aciertos.update((n) => n + 1);
    } else {
      this.fallidas.update((lista) => [...lista, pregunta]);
    }
  }

  siguiente(): boolean {
    const siguienteIndice = this.indiceActual() + 1;
    if (siguienteIndice >= this.totalPreguntas()) {
      this.finalizarPartida();
      return false; // Indica que ha terminado
    }
    this.indiceActual.set(siguienteIndice);
    this.respuestaSeleccionada.set(null);
    this.respondida.set(false);
    return true;
  }

  private finalizarPartida() {
    const nuevaPartida: ResultadoPartida = {
      fecha: new Date().toLocaleString('es-ES'),
      tema: this.temaActual(),
      total: this.totalPreguntas(),
      aciertos: this.aciertos(),
      porcentaje: this.porcentajeFinal(),
    };
    this.historial.update((h) => [nuevaPartida, ...h].slice(0, 10));
    this.guardarHistorial();
  }

  reiniciarFallidas() {
    this.fallidas.set([]);
  }
}
