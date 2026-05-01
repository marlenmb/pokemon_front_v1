import { AsyncPipe, CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Pokemon, Evolucion } from '../models/api.models';
import { PokemonService } from '../services/pokemon.service';

@Component({
  selector: 'evolucion-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, AsyncPipe],
  template: `
    <section class="page">
      <header class="page__header">
        <div>
          <h2>Crear Evolución</h2>
          <p>Relaciona dos pokémons para crear una evolución.</p>
        </div>
        <a class="button" routerLink="/pokemons">Volver</a>
      </header>

      <form [formGroup]="evolucionForm" (ngSubmit)="create()" class="form-grid">
        <label>
          Pokémon origen
          <select formControlName="pokemon_origen_id">
            <option [ngValue]="null">Selecciona un Pokémon</option>
            <option *ngFor="let pokemon of pokemons$ | async" [ngValue]="pokemon.id">
              {{ pokemon.nombre }}
            </option>
          </select>
        </label>

        <label>
          Pokémon que evoluciona
          <select formControlName="pokemon_evoluciona_id">
            <option [ngValue]="null">Selecciona un Pokémon</option>
            <option *ngFor="let pokemon of pokemons$ | async" [ngValue]="pokemon.id">
              {{ pokemon.nombre }}
            </option>
          </select>
        </label>

        <button class="button primary" type="submit" [disabled]="evolucionForm.invalid">
          Crear evolución
        </button>
      </form>
    </section>
  `,
  styles: [
    '.page { padding: 1rem; max-width: 760px; margin: 0 auto; }',
    '.page__header { display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; margin-bottom: 1.5rem; }',
    '.form-grid { display: grid; gap: 1rem; background: #fff; padding: 1.5rem; border: 1px solid #d1d5db; border-radius: 16px; }',
    'label { display: grid; gap: 0.5rem; font-weight: 600; color: #111827; }',
    'select { width: 100%; padding: 0.75rem 1rem; border-radius: 12px; border: 1px solid #d1d5db; }',
    '.button { width: fit-content; padding: 0.75rem 1rem; border-radius: 999px; color: white; background: #2563eb; border: none; cursor: pointer; }',
    '.button.primary:disabled { opacity: 0.5; cursor: not-allowed; }',
  ],
})
export class EvolucionFormComponent {
  private readonly service = inject(PokemonService);
  pokemons$ = this.service.getPokemons();
  evolucionForm = new FormGroup({
    pokemon_origen_id: new FormControl<number | null>(null, Validators.required),
    pokemon_evoluciona_id: new FormControl<number | null>(null, Validators.required),
  });

  create(): void {
    if (this.evolucionForm.invalid) return;

    const evolucion = this.evolucionForm.value as Evolucion;
    this.service.createEvolucion(evolucion).subscribe(() => {
      this.evolucionForm.reset();
    });
  }
}
