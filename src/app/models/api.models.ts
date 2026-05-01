export interface Categoria {
  id?: number | null;
  nombre: string;
}

export interface Tipo {
  id?: number | null;
  nombre: string;
}

export interface Debilidad {
  id?: number | null;
  nombre: string;
}

export interface Habilidad {
  id?: number | null;
  descripcion: string;
}

export interface Evolucion {
  id?: number | null;
  pokemon_origen_id: number;
  pokemon_evoluciona_id: number;
}

export interface Pokemon {
  id?: number | null;
  nombre: string;
  foto?: string | null;
  descripcion?: string | null;
  codigo: string;
  genero?: string;
  altura?: number | null;
  peso?: number | null;
  categoria_id?: number | null;
}

export interface PokemonDetalle extends Pokemon {
  categoria?: Categoria | null;
  tipos: Tipo[];
  debilidades: Debilidad[];
  habilidades: Habilidad[];
  evoluciones: Pokemon[];
}
