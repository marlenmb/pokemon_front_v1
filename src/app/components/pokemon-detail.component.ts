import { AsyncPipe, CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs/operators';
import { PokemonDetalle } from '../models/api.models';
import { PokemonService } from '../services/pokemon.service';

@Component({
  selector: 'pokemon-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, AsyncPipe],
  template: `
    <section class="page" *ngIf="pokemon$ | async as pokemon; else loading">
      <header class="page__header">
        <div>
          <h2>{{ pokemon.nombre }}</h2>
          <p class="subtitle">
            Código: {{ pokemon.codigo }} • Genero: {{ pokemon.genero || 'Desconocido' }}
          </p>
        </div>
        <div class="button-group">
          <a class="button" [routerLink]="['/pokemons', pokemon.id, 'edit']">Editar</a>
          <a class="button" routerLink="/pokemons">Volver a la lista</a>
        </div>
      </header>

      <article class="detail-card">
        <img *ngIf="pokemon.foto" [src]="pokemon.foto" [alt]="pokemon.nombre" />
        <div>
          <p>{{ pokemon.descripcion || 'No hay descripción.' }}</p>
          <dl>
            <div>
              <dt>Altura</dt>
              <dd>{{ pokemon.altura ?? '-' }} m</dd>
            </div>
            <div>
              <dt>Peso</dt>
              <dd>{{ pokemon.peso ?? '-' }} kg</dd>
            </div>
            <div>
              <dt>Categoría</dt>
              <dd>{{ pokemon.categoria?.nombre || 'Sin categoría' }}</dd>
            </div>
          </dl>

          <section class="chips">
            <div *ngIf="pokemon.tipos.length">
              <strong>Tipos</strong>
              <span *ngFor="let tipo of pokemon.tipos">{{ tipo.nombre }}</span>
            </div>
            <div *ngIf="pokemon.debilidades.length">
              <strong>Debilidades</strong>
              <span *ngFor="let debilidad of pokemon.debilidades">{{ debilidad.nombre }}</span>
            </div>
            <div *ngIf="pokemon.habilidades.length">
              <strong>Habilidades</strong>
              <span *ngFor="let habilidad of pokemon.habilidades">{{ habilidad.descripcion }}</span>
            </div>
          </section>

          <div *ngIf="pokemon.evoluciones.length" class="related">
            <strong>Evoluciones</strong>
            <ul>
              <li *ngFor="let evo of pokemon.evoluciones">{{ evo.nombre }}</li>
            </ul>
          </div>
        </div>
      </article>
    </section>

    <ng-template #loading>
      <section class="page"><p>Cargando detalle...</p></section>
    </ng-template>
  `,
  styles: [
    '.page { padding: 1rem; max-width: 900px; margin: 0 auto; }',
    '.page__header { display: flex; justify-content: space-between; align-items: center; gap: 1rem; margin-bottom: 1rem; }',
    '.subtitle { color: #6b7280; margin: 0.25rem 0 0; }',
    '.detail-card { display: grid; grid-template-columns: 220px 1fr; gap: 1rem; padding: 1.5rem; border: 1px solid #d1d5db; border-radius: 16px; background: #fff; }',
    '.detail-card img { width: 100%; height: auto; border-radius: 16px; object-fit: cover; }',
    'dl { display: grid; grid-template-columns: max-content 1fr; gap: 0.5rem 1rem; margin-top: 1rem; }',
    'dt { font-weight: 700; color: #111827; }',
    'dd { margin: 0; color: #4b5563; }',
    '.chips { display: grid; gap: 1rem; margin-top: 1.5rem; }',
    '.chips div { display: grid; gap: 0.5rem; }',
    '.chips span { display: inline-flex; padding: 0.35rem 0.75rem; border-radius: 999px; background: #eef2ff; color: #3730a3; font-size: 0.9rem; }',
    '.related ul { list-style: none; padding: 0; margin: 0.5rem 0 0; display: grid; gap: 0.4rem; }',
    '.button { padding: 0.75rem 1rem; border-radius: 999px; background: #2563eb; color: white; text-decoration: none; }',
  ],
})
export class PokemonDetailComponent {
  private readonly service = inject(PokemonService);
  private readonly route = inject(ActivatedRoute);

  pokemon$ = this.route.paramMap.pipe(
    switchMap((params) => {
      const pokemonId = Number(params.get('id'));
      return this.service.getPokemon(pokemonId);
    }),
  );
}
