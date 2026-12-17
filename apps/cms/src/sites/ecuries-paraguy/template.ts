import { template as poignyTemplate } from '../ecuries-poigny/template'
import { seedLogo } from './seedImages'

/**
 * Maquette « Les Écuries de Paraguy » : celle des Écuries de Poigny, avec le nom et les
 * coordonnées fictifs à la place des vrais (le reste vient du CMS, comme pour Poigny).
 */
const PAIRS: [string, string][] = [
  // Lieux réels (Poigny, Provins) : remplacés par un lieu inventé
  ["24 route de la Ferme d'Hennepont à Poigny, à 5 minutes de Provins. La gare de Champbenoist–Poigny est aussi toute proche.", '12 chemin des Prés à Valclair-les-Prés, à 5 minutes du centre du village.'],
  ['>Poigny · 5 min de Provins<', '>Pleine nature · Ambiance familiale<'],
  ['Centre équestre · Poigny (77) · 5 min de Provins', 'Centre équestre · Écurie familiale · Pleine nature'],
  ['la campagne provinoise', 'la campagne'],
  ['du centre et de la gare de Provins', 'du centre du village'],
  ["24 route de la Ferme d'Hennepont", '12 chemin des Prés'],
  ["route de la Ferme d'Hennepont", 'chemin des Prés'],
  ['curies de Poigny', 'curies de Paraguy'],
  ['>POIGNY</text>', '>PARAGUY</text>'],
]
export const template: string = PAIRS.reduce((t, [a, b]) => t.split(a).join(b), poignyTemplate)
export const fallbackLogo = `data:image/png;base64,${seedLogo.b64}`
