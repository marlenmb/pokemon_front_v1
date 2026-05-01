import { Routes } from '@angular/router';
import { CategoriaListComponent } from './components/categoria-list.component';
import { DebilidadListComponent } from './components/debilidad-list.component';
import { EvolucionFormComponent } from './components/evolucion-form.component';
import { HabilidadListComponent } from './components/habilidad-list.component';
import { PokemonDetailComponent } from './components/pokemon-detail.component';
import { PokemonFormComponent } from './components/pokemon-form.component';
import { PokemonListComponent } from './components/pokemon-list.component';
import { TipoListComponent } from './components/tipo-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'pokemons', pathMatch: 'full' },
  { path: 'pokemons', component: PokemonListComponent },
  { path: 'pokemons/new', component: PokemonFormComponent },
  { path: 'pokemons/:id/edit', component: PokemonFormComponent },
  { path: 'pokemons/:id', component: PokemonDetailComponent },
  { path: 'categorias', component: CategoriaListComponent },
  { path: 'tipos', component: TipoListComponent },
  { path: 'debilidades', component: DebilidadListComponent },
  { path: 'habilidades', component: HabilidadListComponent },
  { path: 'evoluciones', component: EvolucionFormComponent },
  { path: '**', redirectTo: 'pokemons' },
];
