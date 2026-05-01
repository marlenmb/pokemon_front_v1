import { AsyncPipe, CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Habilidad } from '../models/api.models';
import { PokemonService } from '../services/pokemon.service';

@Component({
  selector: 'habilidad-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, AsyncPipe],
  template: `
    <section class="page">
      <header class="page__header">
        <div>
          <h2>Habilidades</h2>
          <p>Gestiona las habilidades que pueden tener los pokémons.</p>
        </div>
        <a class="button" routerLink="/pokemons">Volver</a>
      </header>

      <form [formGroup]="habilidadForm" (ngSubmit)="create()" class="form-inline">
        <input formControlName="descripcion" placeholder="Nueva habilidad" />
        <button class="button primary" type="submit" [disabled]="habilidadForm.invalid">
          Crear
        </button>
      </form>

      <div *ngIf="habilidades$ | async as habilidades; else loading">
        <ul class="list">
          <li *ngFor="let habilidad of habilidades">{{ habilidad.descripcion }}</li>
        </ul>
      </div>

      <ng-template #loading>
        <p>Cargando habilidades...</p>
      </ng-template>
    </section>
  `,
  styles: [
    '.page { padding: 1rem; max-width: 760px; margin: 0 auto; }',
    '.page__header { display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; margin-bottom: 1.5rem; }',
    '.form-inline { display: grid; grid-template-columns: 1fr auto; gap: 0.75rem; margin-bottom: 1rem; }',
    'input { width: 100%; padding: 0.75rem 1rem; border-radius: 12px; border: 1px solid #d1d5db; }',
    '.list { list-style: none; padding: 0; margin: 0; display: grid; gap: 0.5rem; }',
    '.list li { padding: 0.85rem 1rem; border-radius: 12px; background: #f8fafc; border: 1px solid #e2e8f0; }',
    '.button { padding: 0.75rem 1rem; border-radius: 999px; color: white; background: #2563eb; border: none; text-decoration: none; display: inline-flex; align-items: center; justify-content: center; }',
    '.button.primary:disabled { opacity: 0.5; cursor: not-allowed; }',
  ],
})
export class HabilidadListComponent {
  private readonly service = inject(PokemonService);
  habilidades$ = this.service.getHabilidades();
  habilidadForm = new FormGroup({ descripcion: new FormControl('', Validators.required) });

  create(): void {
    if (this.habilidadForm.invalid) return;

    this.service.createHabilidad(this.habilidadForm.value as Habilidad).subscribe(() => {
      this.habilidades$ = this.service.getHabilidades();
      this.habilidadForm.reset();
    });
  }
}
