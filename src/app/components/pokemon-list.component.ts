import { AsyncPipe, CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { Pokemon } from '../models/api.models';
import { PokemonService } from '../services/pokemon.service';

@Component({
  selector: 'pokemon-list',
  standalone: true,
  imports: [CommonModule, RouterLink, AsyncPipe],
  template: `
    <section class="page">
      <header class="page__header">
        <h2>Pokémons</h2>
        <a class="button primary" routerLink="/pokemons/new">Crear Pokémon</a>
      </header>

      <div *ngIf="pokemons$ | async as pokemons; else loading">
        <div *ngIf="pokemons.length; else empty">
          <ul class="list">
            <li *ngFor="let pokemon of pokemons" class="card">
              <img *ngIf="pokemon.foto" [src]="pokemon.foto" [alt]="pokemon.nombre" />
              <div>
                <strong>{{ pokemon.nombre }}</strong>
                <p>Código: {{ pokemon.codigo }}</p>
                <p>Género: {{ pokemon.genero || 'Desconocido' }}</p>
                <div class="actions">
                  <a [routerLink]="['/pokemons', pokemon.id]">Ver</a>
                  <a [routerLink]="['/pokemons', pokemon.id, 'edit']">Editar</a>
                </div>
              </div>
            </li>
          </ul>
        </div>
        <ng-template #empty>
          <p>No hay pokémons cargados aún.</p>
        </ng-template>
      </div>

      <ng-template #loading>
        <p>Cargando pokémons...</p>
      </ng-template>
    </section>
  `,
  styles: [
    '.page { padding: 1rem; max-width: 960px; margin: 0 auto; }',
    '.page__header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; }',
    '.list { list-style: none; padding: 0; display: grid; gap: 1rem; }',
    '.card { display: grid; grid-template-columns: 96px 1fr; gap: 1rem; padding: 1rem; border: 1px solid #d0d0d0; border-radius: 12px; background: #fff; }',
    '.card img { width: 96px; height: 96px; object-fit: cover; border-radius: 8px; }',
    '.actions { display: flex; gap: 0.75rem; margin-top: 0.75rem; }',
    '.button { display: inline-flex; align-items: center; justify-content: center; padding: 0.75rem 1rem; border-radius: 999px; text-decoration: none; color: #fff; background: #3b82f6; }',
    '.button.primary { background: #2563eb; }',
    '.button:hover { opacity: 0.9; }',
  ],
})
export class PokemonListComponent {
  private readonly service = inject(PokemonService);
  pokemons$: Observable<Pokemon[]> = this.service.getPokemons();
}
