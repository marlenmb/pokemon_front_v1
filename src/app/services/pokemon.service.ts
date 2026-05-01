import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import {
  Categoria,
  Debilidad,
  Evolucion,
  Habilidad,
  Pokemon,
  PokemonDetalle,
  Tipo,
} from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class PokemonService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api';

  getPokemons(): Observable<Pokemon[]> {
    return this.http.get<Pokemon[]>(`${this.baseUrl}/pokemons`);
  }

  getPokemon(id: number): Observable<PokemonDetalle> {
    return this.http.get<PokemonDetalle>(`${this.baseUrl}/pokemons/${id}`);
  }

  createPokemon(pokemon: Pokemon): Observable<Pokemon> {
    return this.http.post<Pokemon>(`${this.baseUrl}/pokemons`, pokemon);
  }

  updatePokemon(id: number, pokemon: Pokemon): Observable<Pokemon> {
    return this.http.put<Pokemon>(`${this.baseUrl}/pokemons/${id}`, pokemon);
  }

  deletePokemon(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/pokemons/${id}`);
  }

  getCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(`${this.baseUrl}/categorias`);
  }

  createCategoria(categoria: Categoria): Observable<Categoria> {
    return this.http.post<Categoria>(`${this.baseUrl}/categorias`, categoria);
  }

  getTipos(): Observable<Tipo[]> {
    return this.http.get<Tipo[]>(`${this.baseUrl}/tipos`);
  }

  createTipo(tipo: Tipo): Observable<Tipo> {
    return this.http.post<Tipo>(`${this.baseUrl}/tipos`, tipo);
  }

  getDebilidades(): Observable<Debilidad[]> {
    return this.http.get<Debilidad[]>(`${this.baseUrl}/debilidades`);
  }

  createDebilidad(debilidad: Debilidad): Observable<Debilidad> {
    return this.http.post<Debilidad>(`${this.baseUrl}/debilidades`, debilidad);
  }

  getHabilidades(): Observable<Habilidad[]> {
    return this.http.get<Habilidad[]>(`${this.baseUrl}/habilidades`);
  }

  createHabilidad(habilidad: Habilidad): Observable<Habilidad> {
    return this.http.post<Habilidad>(`${this.baseUrl}/habilidades`, habilidad);
  }

  createEvolucion(evolucion: Evolucion): Observable<Evolucion> {
    return this.http.post<Evolucion>(`${this.baseUrl}/evoluciones`, evolucion);
  }
}
