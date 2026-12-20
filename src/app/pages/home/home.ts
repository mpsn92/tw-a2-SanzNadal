import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { QuizService } from '../../services/quiz.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './home.html',
})
export class Home {
  temaSeleccionado = signal<string>('Redes');
  cantidad = signal<number>(10);

  constructor(
    public quiz: QuizService,
    private router: Router,
  ) {}

  empezar() {
    this.quiz.iniciarQuiz(this.temaSeleccionado(), this.cantidad());
    this.router.navigate(['/quiz']);
  }

  empezarRepaso() {
    this.quiz.iniciarRepaso();
    this.router.navigate(['/quiz']);
  }
}
