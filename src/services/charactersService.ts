import { randomUUID } from 'node:crypto';

import {
  type Character,
  characters,
  type CharacterStatus
} from '../data/characters';
import {
  requireCharacter,
  requireCharacterIndex,
  requireCharacterInput,
  requireCharacterPatch,
  requireListFilters
} from '../lib/charactersErrors';

function findIndex(id: string): number {
  return characters.findIndex((character) => character.id === id);
}

export function list(query: Record<string, unknown>): Character[] {
  const { status, species } = requireListFilters(query);
  let filteredCharacters = characters;

  if (status) {
    filteredCharacters = filteredCharacters.filter(
      (character) => character.status === status
    );
  }

  if (species) {
    const normalizedSpecies = species.toLowerCase();
    
    filteredCharacters = filteredCharacters.filter(
      (character) => character.species.toLowerCase() === normalizedSpecies
    );
  }

  return filteredCharacters;
}

export function getStats(): {
  total: number;
  byStatus: Record<CharacterStatus, number>;
} {
  const byStatus = characters.reduce<Record<CharacterStatus, number>>(
    (acc, character) => {
      acc[character.status] += 1;
      return acc;
    },
    { alive: 0, dead: 0, unknown: 0 }
  );

  return { total: characters.length, byStatus };
}

export function getById(id: string): Character {
  return requireCharacter(characters.find((character) => character.id === id));
}

export function create(body: unknown): Character {
  const input = requireCharacterInput(body);
  const created: Character = { id: randomUUID(), ...input };

  characters.push(created);
  return created;
}

export function replace(id: string, body: unknown): Character {
  const index = requireCharacterIndex(findIndex(id));
  const input = requireCharacterInput(body);

  characters[index] = { id, ...input };
  return characters[index];
}

export function patch(id: string, body: unknown): Character {
  const index = requireCharacterIndex(findIndex(id));
  const patchData = requireCharacterPatch(body);

  characters[index] = { ...characters[index], ...patchData };
  return characters[index];
}

export function remove(id: string): void {
  const index = requireCharacterIndex(findIndex(id));
  characters.splice(index, 1);
}
