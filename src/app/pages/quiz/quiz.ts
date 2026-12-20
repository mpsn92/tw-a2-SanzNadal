import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { QuizService } from '../../services/quiz.service';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quiz.html',
})
export class Quiz implements OnInit, OnDestroy {
  tiempoRestante = signal<number>(20);
  private intervalId: any = null;
  readonly TIEMPO_MAX = 20;

  constructor(
    public quiz: QuizService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    if (!this.quiz.preguntaActual()) {
      this.router.navigate(['/']);
      return;
    }
    this.iniciarTemporizador();
  }

  ngOnDestroy(): void {
    this.limpiarTemporizador();
  }

  private iniciarTemporizador() {
    this.limpiarTemporizador();
    this.tiempoRestante.set(this.TIEMPO_MAX);
    this.intervalId = setInterval(() => {
      this.tiempoRestante.update((t) => {
        if (t <= 1) {
          this.limpiarTemporizador();
          this.quiz.responder(null); // Se agota el tiempo: cuenta como fallo
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  }

  private limpiarTemporizador() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  seleccionar(indice: number) {
    if (this.quiz.respondida()) return;
    this.limpiarTemporizador();
    this.quiz.responder(indice);
  }

  siguiente() {
    const hayMas = this.quiz.siguiente();
    if (hayMas) {
      this.iniciarTemporizador();
    } else {
      this.router.navigate(['/resultados']);
    }
  }

  getClaseOpcion(indice: number): string {
    if (!this.quiz.respondida()) {
      return 'w-full text-left p-4 rounded-xl border-2 border-slate-200 bg-white hover:border-indigo-400 hover:bg-indigo-50 font-semibold text-slate-800 transition-all';
    }
    const correcta = this.quiz.preguntaActual()?.correcta;
    const seleccionada = this.quiz.respuestaSeleccionada();

    if (indice === correcta) {
      return 'w-full text-left p-4 rounded-xl border-2 border-emerald-500 bg-emerald-50 text-emerald-800 font-bold';
    }
    if (indice === seleccionada && indice !== correcta) {
      return 'w-full text-left p-4 rounded-xl border-2 border-red-500 bg-red-50 text-red-800 font-bold';
    }
    return 'w-full text-left p-4 rounded-xl border-2 border-slate-200 bg-slate-50 text-slate-400';
  }
}
