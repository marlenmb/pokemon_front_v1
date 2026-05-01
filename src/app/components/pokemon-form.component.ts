import { AsyncPipe, CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs/operators';
import { Categoria, Pokemon } from '../models/api.models';
import { PokemonService } from '../services/pokemon.service';

@Component({
  selector: 'pokemon-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, AsyncPipe],
  template: `
    <section class="page">
      <header class="page__header">
        <div>
          <h2>{{ isEditMode ? 'Editar Pokémon' : 'Crear Pokémon' }}</h2>
          <p>{{ isEditMode ? 'Modifica los datos del Pokémon.' : 'Agrega un nuevo Pokémon.' }}</p>
        </div>
        <a class="button" routerLink="/pokemons">Volver a la lista</a>
      </header>

      <form [formGroup]="pokemonForm" (ngSubmit)="submit()" class="form-grid">
        <label>
          Nombre
          <input formControlName="nombre" />
        </label>

        <label>
          Código
          <input formControlName="codigo" />
        </label>

        <label>
          Foto URL
          <input formControlName="foto" />
        </label>

        <label>
          Género
          <input formControlName="genero" />
        </label>

        <label>
          Altura (m)
          <input type="number" formControlName="altura" />
        </label>

        <label>
          Peso (kg)
          <input type="number" formControlName="peso" />
        </label>

        <label>
          Categoría
          <select formControlName="categoria_id">
            <option [ngValue]="null">Sin categoría</option>
            <option *ngFor="let categoria of categorias$ | async" [ngValue]="categoria.id">
              {{ categoria.nombre }}
            </option>
          </select>
        </label>

        <label class="full-width">
          Descripción
          <textarea formControlName="descripcion" rows="4"></textarea>
        </label>

        <button class="button primary" type="submit" [disabled]="pokemonForm.invalid">
          {{ isEditMode ? 'Actualizar' : 'Crear' }}
        </button>
      </form>
    </section>
  `,
  styles: [
    '.page { padding: 1rem; max-width: 900px; margin: 0 auto; }',
    '.page__header { display: flex; justify-content: space-between; align-items: start; gap: 1rem; margin-bottom: 1.5rem; }',
    '.page__header h2 { margin: 0; }',
    '.form-grid { display: grid; gap: 1rem; background: #fff; padding: 1.5rem; border-radius: 16px; border: 1px solid #d1d5db; }',
    'label { display: grid; gap: 0.5rem; font-weight: 600; color: #111827; }',
    'input, select, textarea { width: 100%; padding: 0.75rem 1rem; border: 1px solid #d1d5db; border-radius: 12px; font: inherit; }',
    '.full-width { grid-column: 1 / -1; }',
    '.button { width: fit-content; padding: 0.75rem 1rem; border-radius: 999px; color: white; background: #2563eb; border: none; cursor: pointer; }',
    '.button.primary:disabled { opacity: 0.5; cursor: not-allowed; }',
  ],
})
export class PokemonFormComponent {
  private readonly service = inject(PokemonService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  pokemonForm = new FormGroup({
    nombre: new FormControl('', Validators.required),
    codigo: new FormControl('', Validators.required),
    foto: new FormControl<string | null>(null),
    descripcion: new FormControl<string | null>(null),
    genero: new FormControl('Desconocido'),
    altura: new FormControl<number | null>(null),
    peso: new FormControl<number | null>(null),
    categoria_id: new FormControl<number | null>(null),
  });

  categorias$ = this.service.getCategorias();
  pokemonId: number | null = null;
  isEditMode = false;

  constructor() {
    this.route.paramMap
      .pipe(
        switchMap((params) => {
          const idParam = params.get('id');
          if (!idParam) {
            this.isEditMode = false;
            return this.categorias$;
          }

          this.pokemonId = Number(idParam);
          this.isEditMode = true;
          return this.service.getPokemon(this.pokemonId);
        }),
      )
      .subscribe((result) => {
        if ('nombre' in result) {
          const pokemon = result as Pokemon;
          this.pokemonForm.patchValue(pokemon);
        }
      });
  }

  submit(): void {
    if (this.pokemonForm.invalid) {
      return;
    }

    const pokemon = this.pokemonForm.value as Pokemon;

    if (this.pokemonId) {
      this.service.updatePokemon(this.pokemonId, pokemon).subscribe(() => {
        this.router.navigate(['/pokemons', this.pokemonId]);
      });
      return;
    }

    this.service.createPokemon(pokemon).subscribe(() => {
      this.router.navigate(['/pokemons']);
    });
  }
}
