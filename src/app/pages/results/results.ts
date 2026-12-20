import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { QuizService } from '../../services/quiz.service';

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './results.html',
})
export class Results {
  constructor(
    public quiz: QuizService,
    private router: Router,
  ) {}

  volverInicio() {
    this.router.navigate(['/']);
  }

  repetirRepaso() {
    this.quiz.iniciarRepaso();
    this.router.navigate(['/quiz']);
  }
}
