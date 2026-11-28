import { Player, CardRecord, GoalRecord, Match } from '../types';
import { generateAllTournamentMatches } from '../utils/fixtureGenerator';

export const PLAYERS_2026_2: Player[] = [
  // 1. AZUL
  { id: 401, dorsal: 10, name: 'ALBERTO OSORIO', teamId: 'AZUL' },
  { id: 402, dorsal: 7, name: 'ANIBAL ROMERO', teamId: 'AZUL' },
  { id: 403, dorsal: 8, name: 'OSCAR PACHECO', teamId: 'AZUL' },
  { id: 404, dorsal: 11, name: 'ALBERT MONTERROZA', teamId: 'AZUL' },
  { id: 405, dorsal: 5, name: 'ALBEIRO BUELVAS', teamId: 'AZUL' },
  { id: 406, dorsal: 9, name: 'LEONARDO CASTILLO', teamId: 'AZUL', isCaptain: true },
  { id: 407, dorsal: 18, name: 'MOISES GOMEZ', teamId: 'AZUL' },
  { id: 408, dorsal: 6, name: 'DOUGLAS COAVAS', teamId: 'AZUL' },

  // 2. VERDE
  { id: 409, dorsal: 10, name: 'ANDY ACEVEDO', teamId: 'VERDE' },
  { id: 410, dorsal: 19, name: 'MARCOS FIGUEROA', teamId: 'VERDE', isCaptain: true },
  { id: 411, dorsal: 43, name: 'LUIS PACHECO', teamId: 'VERDE' },
  { id: 412, dorsal: 22, name: 'JAVIER MELGAREJO', teamId: 'VERDE' },
  { id: 413, dorsal: 6, name: 'JAVIER FADUL', teamId: 'VERDE' },
  { id: 414, dorsal: 9, name: 'LUIS SOLANO', teamId: 'VERDE' },
  { id: 415, dorsal: 11, name: 'IVAN ORREGO', teamId: 'VERDE' },
  { id: 416, dorsal: 4, name: 'JACIT ARABIA', teamId: 'VERDE' },

  // 3. NEGRO
  { id: 417, dorsal: 10, name: 'RIGOBERTO LOZANO', teamId: 'NEGRO' },
  { id: 418, dorsal: 9, name: 'JORGE ACEVEDO', teamId: 'NEGRO' },
  { id: 419, dorsal: 70, name: 'NEL MARTINEZ', teamId: 'NEGRO' },
  { id: 420, dorsal: 7, name: 'RUSBELL VILLALBA', teamId: 'NEGRO', isCaptain: true },
  { id: 421, dorsal: 41, name: 'JHON CUARTAS', teamId: 'NEGRO' },
  { id: 422, dorsal: 6, name: 'MANUEL PEÑA', teamId: 'NEGRO' },
  { id: 423, dorsal: 5, name: 'HUGO MERCADO', teamId: 'NEGRO' },
  { id: 424, dorsal: 17, name: 'ALBERTO BUSTOS', teamId: 'NEGRO' },
  { id: 467, dorsal: 7, name: 'JHON ARROYO', teamId: 'NEGRO' },

  // 4. NARANJA
  { id: 425, dorsal: 8, name: 'DIEGO LOPEZ', teamId: 'NARANJA' },
  { id: 426, dorsal: 56, name: 'CARLOS FIGUEROA', teamId: 'NARANJA', isCaptain: true },
  { id: 427, dorsal: 9, name: 'JORGE LOZANO', teamId: 'NARANJA' },
  { id: 428, dorsal: 10, name: 'CESAR MIZGER', teamId: 'NARANJA' },
  { id: 429, dorsal: 7, name: 'JORGE ORREGO', teamId: 'NARANJA' },
  { id: 430, dorsal: 12, name: 'ALBEIRO OJEDA', teamId: 'NARANJA' },
  { id: 431, dorsal: 4, name: 'EDUAR MONTIEL', teamId: 'NARANJA' },
  { id: 432, dorsal: 5, name: 'JOSE ARROYO', teamId: 'NARANJA' },
  { id: 466, dorsal: 56, name: 'CARLOS RIVERO', teamId: 'NARANJA' },
  { id: 469, dorsal: 56, name: 'LEDER RUIZ', teamId: 'NARANJA' },

  // 5. RAYADO
  { id: 433, dorsal: 10, name: 'DAMIAN MORENO', teamId: 'RAYADO' },
  { id: 434, dorsal: 8, name: 'ALVARO BETIN', teamId: 'RAYADO' },
  { id: 435, dorsal: 9, name: 'MARIO GUERRA', teamId: 'RAYADO' },
  { id: 436, dorsal: 39, name: 'WALTER GOEZ', teamId: 'RAYADO' },
  { id: 437, dorsal: 21, name: 'MARIO VELASCO', teamId: 'RAYADO' },
  { id: 438, dorsal: 13, name: 'ANUAR OJEDA', teamId: 'RAYADO' },
  { id: 439, dorsal: 20, name: 'JORGE LUIS PINTO', teamId: 'RAYADO' },
  { id: 440, dorsal: 12, name: 'FERNANDO HUMANEZ', teamId: 'RAYADO' },
  { id: 465, dorsal: 11, name: 'CARLOS MIRANDA', teamId: 'RAYADO' },

  // 6. ROJO
  { id: 441, dorsal: 5, name: 'JOSE HOYOS', teamId: 'ROJO', isCaptain: true },
  { id: 442, dorsal: 87, name: 'MAURICIO DIAZ', teamId: 'ROJO' },
  { id: 443, dorsal: 11, name: 'URIEL ZAMBRANO', teamId: 'ROJO' },
  { id: 444, dorsal: 19, name: 'NILSON CASTELLANOS', teamId: 'ROJO' },
  { id: 445, dorsal: 6, name: 'ROBERTO PERTUZ', teamId: 'ROJO' },
  { id: 446, dorsal: 3, name: 'GUSTAVO FERNANDEZ', teamId: 'ROJO' },
  { id: 447, dorsal: 7, name: 'ANTONIO ORTEGA', teamId: 'ROJO' },
  { id: 448, dorsal: 1, name: 'ROBERT ORTEGA', teamId: 'ROJO' },

  // 7. AMARILLO
  { id: 449, dorsal: 10, name: 'ALEJANDRO ESCAMILLA', teamId: 'AMARILLO' },
  { id: 450, dorsal: 5, name: 'EDWIN TEJADA', teamId: 'AMARILLO', isCaptain: true },
  { id: 451, dorsal: 18, name: 'YAMIR PINEDA', teamId: 'AMARILLO' },
  { id: 452, dorsal: 11, name: 'PEDRO DE LEON', teamId: 'AMARILLO' },
  { id: 453, dorsal: 7, name: 'JOSE SIERRA', teamId: 'AMARILLO' },
  { id: 454, dorsal: 17, name: 'HECTOR VERGARA', teamId: 'AMARILLO' },
  { id: 455, dorsal: 4, name: 'BERNARDO GALVIS', teamId: 'AMARILLO' },
  { id: 456, dorsal: 19, name: 'EDGARDO PACHECO', teamId: 'AMARILLO' },
  { id: 468, dorsal: 17, name: 'ROBERT VILLALBA', teamId: 'AMARILLO' },

  // 8. BLANCO
  { id: 457, dorsal: 20, name: 'DONALDO MORALES', teamId: 'BLANCO' },
  { id: 458, dorsal: 8, name: 'CAMILO PACHECO', teamId: 'BLANCO', isCaptain: true },
  { id: 459, dorsal: 3, name: 'JOSE FIGUEROA', teamId: 'BLANCO' },
  { id: 460, dorsal: 24, name: 'JUAN ALVAREZ', teamId: 'BLANCO' },
  { id: 461, dorsal: 9, name: 'EVER VILLALBA', teamId: 'BLANCO' },
  { id: 462, dorsal: 5, name: 'DAIRO MERCADO', teamId: 'BLANCO' },
  { id: 463, dorsal: 29, name: 'IVAN DIAZ', teamId: 'BLANCO' },
  { id: 464, dorsal: 25, name: 'DANIEL BORJA', teamId: 'BLANCO' },
];

export const CARDS_2026_2: CardRecord[] = [
  // Fecha 1
  { id: 'c1-1', playerId: 433, fecha: 1, type: 'AMARILLA', createdAt: new Date('2026-08-04').toISOString() },
  { id: 'c1-2', playerId: 448, fecha: 1, type: 'AMARILLA', createdAt: new Date('2026-08-04').toISOString() },
  { id: 'c1-3', playerId: 417, fecha: 1, type: 'AMARILLA', createdAt: new Date('2026-08-04').toISOString() },
  { id: 'c1-4', playerId: 420, fecha: 1, type: 'AMARILLA', createdAt: new Date('2026-08-04').toISOString() },
  { id: 'c1-5', playerId: 459, fecha: 1, type: 'AMARILLA', createdAt: new Date('2026-08-04').toISOString() },
  { id: 'c1-6', playerId: 424, fecha: 1, type: 'AMARILLA', createdAt: new Date('2026-08-04').toISOString() },
  { id: 'c1-7', playerId: 411, fecha: 1, type: 'AMARILLA', createdAt: new Date('2026-08-04').toISOString() },
  { id: 'c1-8', playerId: 430, fecha: 1, type: 'AMARILLA', createdAt: new Date('2026-08-04').toISOString() },
  { id: 'c1-9', playerId: 404, fecha: 1, type: 'AMARILLA', createdAt: new Date('2026-08-04').toISOString() },
  { id: 'c1-10', playerId: 403, fecha: 1, type: 'AMARILLA', createdAt: new Date('2026-08-04').toISOString() },

  // Fecha 2 (6 de Agosto)
  { id: 'c2-1', playerId: 404, fecha: 2, type: 'AMARILLA', createdAt: new Date('2026-08-06').toISOString() }, // ALBERT MONTERROZA (AZUL)
  { id: 'c2-2', playerId: 424, fecha: 2, type: 'AMARILLA', createdAt: new Date('2026-08-06').toISOString() }, // ALBERTO BUSTOS (NEGRO)
  { id: 'c2-3', playerId: 436, fecha: 2, type: 'AMARILLA', createdAt: new Date('2026-08-06').toISOString() }, // WALTER GOEZ (RAYADO)
  { id: 'c2-4', playerId: 464, fecha: 2, type: 'AMARILLA', createdAt: new Date('2026-08-06').toISOString() }, // DANIEL BORJA (BLANCO)
  { id: 'c2-5', playerId: 459, fecha: 2, type: 'AMARILLA', createdAt: new Date('2026-08-06').toISOString() }, // JOSE FIGUEROA (BLANCO)
  { id: 'c2-6', playerId: 406, fecha: 2, type: 'AMARILLA', createdAt: new Date('2026-08-06').toISOString() }, // LEONARDO CASTILLO (AZUL)
  { id: 'c2-7', playerId: 421, fecha: 2, type: 'AMARILLA', createdAt: new Date('2026-08-06').toISOString() }, // JHON CUARTAS (NEGRO)
  { id: 'c2-8', playerId: 423, fecha: 2, type: 'AMARILLA', createdAt: new Date('2026-08-06').toISOString() }, // HUGO MERCADO (NEGRO)

  // Fecha 3 (11 de Agosto)
  { id: 'c3-1', playerId: 451, fecha: 3, type: 'AZUL', createdAt: new Date('2026-08-11').toISOString() }, // YAMIR PINEDA (AMARILLO)
  { id: 'c3-2', playerId: 421, fecha: 3, type: 'AMARILLA', createdAt: new Date('2026-08-11').toISOString() }, // JHON CUARTAS (NEGRO)
  { id: 'c3-3', playerId: 442, fecha: 3, type: 'AMARILLA', createdAt: new Date('2026-08-11').toISOString() }, // MAURICIO DIAZ (ROJO)
  { id: 'c3-4', playerId: 463, fecha: 3, type: 'AMARILLA', createdAt: new Date('2026-08-11').toISOString() }, // IVAN DIAZ (BLANCO)
  { id: 'c3-5', playerId: 407, fecha: 3, type: 'AMARILLA', createdAt: new Date('2026-08-11').toISOString() }, // MOISES GOMEZ (AZUL)

  // Fecha 4 (13 de Agosto)
  { id: 'c4-1', playerId: 435, fecha: 4, type: 'ROJA', createdAt: new Date('2026-08-13').toISOString() }, // MARIO GUERRA (RAYADO) - Roja
  { id: 'c4-2', playerId: 446, fecha: 4, type: 'ROJA', createdAt: new Date('2026-08-13').toISOString() }, // GUSTAVO FERNANDEZ (ROJO) - Roja
  { id: 'c4-3', playerId: 410, fecha: 4, type: 'AZUL', createdAt: new Date('2026-08-13').toISOString() }, // MARCOS FIGUEROA (VERDE) - Azul
  { id: 'c4-4', playerId: 404, fecha: 4, type: 'AMARILLA', createdAt: new Date('2026-08-13').toISOString() }, // ALBERT MONTERROZA (AZUL) - Amarilla (Acumula 3 tarjetas -> Suspensión)
  { id: 'c4-5', playerId: 406, fecha: 4, type: 'AMARILLA', createdAt: new Date('2026-08-13').toISOString() }, // LEONARDO CASTILLO (AZUL) - Amarilla
  { id: 'c4-6', playerId: 426, fecha: 4, type: 'AMARILLA', createdAt: new Date('2026-08-13').toISOString() }, // CARLOS FIGUEROA (NARANJA) - Amarilla
  { id: 'c4-7', playerId: 420, fecha: 4, type: 'AMARILLA', createdAt: new Date('2026-08-13').toISOString() }, // RUSBELL VILLALBA (NEGRO) - Amarilla
  { id: 'c4-8', playerId: 412, fecha: 4, type: 'AMARILLA', createdAt: new Date('2026-08-13').toISOString() }, // JAVIER MELGAREJO (VERDE) - Amarilla
  { id: 'c4-9', playerId: 447, fecha: 4, type: 'AMARILLA', createdAt: new Date('2026-08-13').toISOString() }, // ANTONIO ORTEGA (ROJO) - Amarilla
  { id: 'c4-10', playerId: 459, fecha: 4, type: 'AMARILLA', createdAt: new Date('2026-08-13').toISOString() }, // JOSE FIGUEROA (BLANCO) - Amarilla

  // Fecha 5 (18 de Agosto)
  { id: 'c5-1', playerId: 405, fecha: 5, type: 'AMARILLA', createdAt: new Date('2026-08-18').toISOString() }, // ALBEIRO BUELVAS (AZUL) - Amarilla
  { id: 'c5-2', playerId: 443, fecha: 5, type: 'AMARILLA', createdAt: new Date('2026-08-18').toISOString() }, // URIEL ZAMBRANO (ROJO) - Amarilla
  { id: 'c5-3', playerId: 438, fecha: 5, type: 'AMARILLA', createdAt: new Date('2026-08-18').toISOString() }, // ANUAR OJEDA (RAYADO) - Amarilla
  { id: 'c5-4', playerId: 444, fecha: 5, type: 'AZUL', createdAt: new Date('2026-08-18').toISOString() }, // NILSON CASTELLANOS (ROJO) - Azul
  { id: 'c5-5', playerId: 411, fecha: 5, type: 'AMARILLA', createdAt: new Date('2026-08-18').toISOString() }, // LUIS PACHECO (VERDE) - Amarilla
  { id: 'c5-6', playerId: 420, fecha: 5, type: 'AMARILLA', createdAt: new Date('2026-08-18').toISOString() }, // RUSBELL VILLALBA (NEGRO) - Amarilla
  { id: 'c5-7', playerId: 421, fecha: 5, type: 'AZUL', createdAt: new Date('2026-08-18').toISOString() }, // JHON CUARTAS (NEGRO) - Azul
  { id: 'c5-8', playerId: 427, fecha: 5, type: 'AZUL', createdAt: new Date('2026-08-18').toISOString() }, // JORGE LOZANO (NARANJA) - Azul
  { id: 'c5-9', playerId: 428, fecha: 5, type: 'AMARILLA', createdAt: new Date('2026-08-18').toISOString() }, // CESAR MIZGER (NARANJA) - Amarilla
  { id: 'c5-10', playerId: 429, fecha: 5, type: 'AMARILLA', createdAt: new Date('2026-08-18').toISOString() }, // JORGE ORREGO (NARANJA) - Amarilla
  { id: 'c5-11', playerId: 431, fecha: 5, type: 'AMARILLA', createdAt: new Date('2026-08-18').toISOString() }, // EDUAR MONTIEL (NARANJA) - Amarilla
  { id: 'c5-12', playerId: 432, fecha: 5, type: 'AMARILLA', createdAt: new Date('2026-08-18').toISOString() }, // JOSE ARROYO (NARANJA) - Amarilla

  // Fecha 6 (20 de Agosto)
  { id: 'c6-1', playerId: 418, fecha: 6, type: 'AMARILLA', createdAt: new Date('2026-08-20').toISOString() }, // JORGE ACEVEDO (NEGRO) - Amarilla
  { id: 'c6-2', playerId: 457, fecha: 6, type: 'AMARILLA', createdAt: new Date('2026-08-20').toISOString() }, // DONALDO MORALES (BLANCO) - Amarilla
  { id: 'c6-3', playerId: 410, fecha: 6, type: 'AMARILLA', createdAt: new Date('2026-08-20').toISOString() }, // MARCOS FIGUEROA (VERDE) - Amarilla
  { id: 'c6-4', playerId: 422, fecha: 6, type: 'AMARILLA', createdAt: new Date('2026-08-20').toISOString() }, // MANUEL PEÑA (NEGRO) - Amarilla
  { id: 'c6-5', playerId: 444, fecha: 6, type: 'AMARILLA', createdAt: new Date('2026-08-20').toISOString() }, // NILSON CASTELLANOS (ROJO) - Amarilla
  { id: 'c6-6', playerId: 404, fecha: 6, type: 'AMARILLA', createdAt: new Date('2026-08-20').toISOString() }, // ALBERT MONTERROZA (AZUL) - Amarilla
  { id: 'c6-7', playerId: 406, fecha: 6, type: 'AZUL', createdAt: new Date('2026-08-20').toISOString() }, // LEONARDO CASTILLO (AZUL) - Azul

  // Fecha 7 (25 y 26 de Agosto)
  { id: 'c7-2', playerId: 421, fecha: 7, type: 'AMARILLA', createdAt: new Date('2026-08-25').toISOString() }, // JHON CUARTAS (NEGRO) - Amarilla
  { id: 'c7-3', playerId: 436, fecha: 7, type: 'AMARILLA', createdAt: new Date('2026-08-25').toISOString() }, // WALTER GOEZ (RAYADO) - Amarilla
  { id: 'c7-4', playerId: 410, fecha: 7, type: 'AZUL', createdAt: new Date('2026-08-25').toISOString() }, // MARCOS FIGUEROA (VERDE) - Azul
  { id: 'c7-5', playerId: 450, fecha: 7, type: 'AMARILLA', createdAt: new Date('2026-08-25').toISOString() }, // EDWIN TEJADA (AMARILLO) - Amarilla
  { id: 'c7-6', playerId: 411, fecha: 7, type: 'AMARILLA', createdAt: new Date('2026-08-25').toISOString() }, // LUIS PACHECO (VERDE) - Amarilla
  { id: 'c7-7', playerId: 449, fecha: 7, type: 'AMARILLA', createdAt: new Date('2026-08-25').toISOString() }, // ALEJANDRO ESCAMILLA (AMARILLO) - Amarilla
  { id: 'c7-8', playerId: 416, fecha: 7, type: 'AMARILLA', createdAt: new Date('2026-08-25').toISOString() }, // JACIT ARABIA (VERDE) - Amarilla
  { id: 'c7-9', playerId: 442, fecha: 7, type: 'AZUL', createdAt: new Date('2026-08-26').toISOString() }, // MAURICIO DIAZ (ROJO) - Azul
  { id: 'c7-10', playerId: 459, fecha: 7, type: 'AMARILLA', createdAt: new Date('2026-08-26').toISOString() }, // JOSE FIGUEROA (BLANCO) - Amarilla
  { id: 'c7-11', playerId: 428, fecha: 7, type: 'AMARILLA', createdAt: new Date('2026-08-26').toISOString() }, // CESAR MIZGER (NARANJA) - Amarilla
  { id: 'c7-12', playerId: 432, fecha: 7, type: 'AMARILLA', createdAt: new Date('2026-08-26').toISOString() }, // JOSE ARROYO (NARANJA) - Amarilla

  // Fecha 8 (27 de Agosto)
  { id: 'c8-1', playerId: 452, fecha: 8, type: 'AMARILLA', createdAt: new Date('2026-08-27').toISOString() }, // PEDRO DE LEON (AMARILLO) - Amarilla
  { id: 'c8-2', playerId: 450, fecha: 8, type: 'AMARILLA', createdAt: new Date('2026-08-27').toISOString() }, // EDWIN TEJADA (AMARILLO) - Amarilla
  { id: 'c8-3', playerId: 453, fecha: 8, type: 'AMARILLA', createdAt: new Date('2026-08-27').toISOString() }, // JOSE SIERRA (AMARILLO) - Amarilla
  { id: 'c8-4', playerId: 417, fecha: 8, type: 'ROJA', createdAt: new Date('2026-08-27').toISOString() }, // RIGOBERTO LOZANO (NEGRO) - Roja
  { id: 'c8-6', playerId: 451, fecha: 8, type: 'AMARILLA', createdAt: new Date('2026-08-27').toISOString() }, // YAMIR PINEDA (AMARILLO) - Amarilla
  { id: 'c8-7', playerId: 442, fecha: 8, type: 'AMARILLA', createdAt: new Date('2026-08-27').toISOString() }, // MAURICIO DIAZ (ROJO) - Amarilla
  { id: 'c8-8', playerId: 404, fecha: 8, type: 'AMARILLA', createdAt: new Date('2026-08-27').toISOString() }, // ALBERT MONTERROZA (AZUL) - Amarilla
  { id: 'c8-9', playerId: 407, fecha: 8, type: 'AMARILLA', createdAt: new Date('2026-08-27').toISOString() }, // MOISES GOMEZ (AZUL) - Amarilla
  { id: 'c8-10', playerId: 419, fecha: 8, type: 'AMARILLA', createdAt: new Date('2026-08-27').toISOString() }, // NEL MARTINEZ (NEGRO) - Amarilla
  { id: 'c8-11', playerId: 421, fecha: 8, type: 'AMARILLA', createdAt: new Date('2026-08-27').toISOString() }, // JHON CUARTAS (NEGRO) - Amarilla
  { id: 'c8-12', playerId: 422, fecha: 8, type: 'AZUL', createdAt: new Date('2026-08-27').toISOString() }, // MANUEL PEÑA (NEGRO) - Azul
  { id: 'c8-13', playerId: 459, fecha: 8, type: 'AMARILLA', createdAt: new Date('2026-08-27').toISOString() }, // JOSE FIGUEROA (BLANCO) - Amarilla
  { id: 'c8-14', playerId: 426, fecha: 8, type: 'AMARILLA', createdAt: new Date('2026-08-27').toISOString() }, // CARLOS FIGUEROA (NARANJA) - Amarilla
  { id: 'c8-15', playerId: 427, fecha: 8, type: 'AMARILLA', createdAt: new Date('2026-08-27').toISOString() }, // JORGE LOZANO (NARANJA) - Amarilla

  // Fecha 9 (1 de Septiembre)
  { id: 'c9-1', playerId: 451, fecha: 9, type: 'AMARILLA', createdAt: new Date('2026-09-01').toISOString() }, // YAMIR PINEDA (AMARILLO) - Amarilla
  { id: 'c9-2', playerId: 421, fecha: 9, type: 'AMARILLA', createdAt: new Date('2026-09-01').toISOString() }, // JHON CUARTAS (NEGRO) - Amarilla
  { id: 'c9-3', playerId: 419, fecha: 9, type: 'AMARILLA', createdAt: new Date('2026-09-01').toISOString() }, // NEL MARTINEZ (NEGRO) - Amarilla
  { id: 'c9-4', playerId: 445, fecha: 9, type: 'AMARILLA', createdAt: new Date('2026-09-01').toISOString() }, // ROBERTO PERTUZ (ROJO) - Amarilla
  { id: 'c9-5', playerId: 443, fecha: 9, type: 'AMARILLA', createdAt: new Date('2026-09-01').toISOString() }, // URIEL ZAMBRANO (ROJO) - Amarilla
  { id: 'c9-6', playerId: 461, fecha: 9, type: 'AMARILLA', createdAt: new Date('2026-09-01').toISOString() }, // EVER VILLALBA (BLANCO) - Amarilla
  { id: 'c9-7', playerId: 458, fecha: 9, type: 'AMARILLA', createdAt: new Date('2026-09-01').toISOString() }, // CAMILO PACHECO (BLANCO) - Amarilla
  { id: 'c9-8', playerId: 446, fecha: 9, type: 'AMARILLA', createdAt: new Date('2026-09-01').toISOString() }, // GUSTAVO FERNANDEZ (ROJO) - Amarilla
  { id: 'c9-9', playerId: 459, fecha: 9, type: 'AMARILLA', createdAt: new Date('2026-09-01').toISOString() }, // JOSE FIGUEROA (BLANCO) - Amarilla
  { id: 'c9-10', playerId: 404, fecha: 9, type: 'AMARILLA', createdAt: new Date('2026-09-01').toISOString() }, // ALBERT MONTERROZA (AZUL) - Amarilla
  { id: 'c9-11', playerId: 406, fecha: 9, type: 'AMARILLA', createdAt: new Date('2026-09-01').toISOString() }, // LEONARDO CASTILLO (AZUL) - Amarilla
  { id: 'c9-12', playerId: 431, fecha: 9, type: 'AMARILLA', createdAt: new Date('2026-09-01').toISOString() }, // EDUAR MONTIEL (NARANJA) - Amarilla
  { id: 'c9-13', playerId: 429, fecha: 9, type: 'AMARILLA', createdAt: new Date('2026-09-01').toISOString() }, // JORGE ORREGO (NARANJA) - Amarilla

  // Fecha 10 (3 de Septiembre)
  { id: 'c10-1', playerId: 415, fecha: 10, type: 'AMARILLA', createdAt: new Date('2026-09-03').toISOString() }, // IVAN ORREGO (VERDE) - Amarilla
  { id: 'c10-2', playerId: 426, fecha: 10, type: 'AMARILLA', createdAt: new Date('2026-09-03').toISOString() }, // CARLOS FIGUEROA (NARANJA) - Amarilla (3ra -> Susp. F11)
  { id: 'c10-3', playerId: 429, fecha: 10, type: 'AMARILLA', createdAt: new Date('2026-09-03').toISOString() }, // JORGE ORREGO (NARANJA) - Amarilla (3ra -> Susp. F11)
  { id: 'c10-4', playerId: 436, fecha: 10, type: 'AMARILLA', createdAt: new Date('2026-09-03').toISOString() }, // WALTER GOEZ (RAYADO) - Amarilla (3ra -> Susp. F11)
  { id: 'c10-5', playerId: 449, fecha: 10, type: 'AMARILLA', createdAt: new Date('2026-09-03').toISOString() }, // ALEJANDRO ESCAMILLA (AMARILLO) - Amarilla
  { id: 'c10-6', playerId: 445, fecha: 10, type: 'AMARILLA', createdAt: new Date('2026-09-03').toISOString() }, // ROBERTO PERTUZ (ROJO) - Amarilla
  { id: 'c10-7', playerId: 417, fecha: 10, type: 'AMARILLA', createdAt: new Date('2026-09-03').toISOString() }, // RIGOBERTO LOZANO (NEGRO) - Amarilla (3ra total -> Susp. F11)
  { id: 'c10-8', playerId: 418, fecha: 10, type: 'AMARILLA', createdAt: new Date('2026-09-03').toISOString() }, // JORGE ACEVEDO (NEGRO) - Amarilla
  { id: 'c10-9', playerId: 443, fecha: 10, type: 'AZUL', createdAt: new Date('2026-09-03').toISOString() }, // URIEL ZAMBRANO (ROJO) - Azul (3ra -> Susp. F11)

  // Fecha 12 (10 de Septiembre)
  { id: 'c12-1', playerId: 404, fecha: 12, type: 'AMARILLA', createdAt: new Date('2026-09-10').toISOString() }, // ALBERT MONTERROZA (AZUL)
  { id: 'c12-2', playerId: 429, fecha: 12, type: 'AMARILLA', createdAt: new Date('2026-09-10').toISOString() }, // JORGE ORREGO (NARANJA)
  { id: 'c12-3', playerId: 435, fecha: 12, type: 'AMARILLA', createdAt: new Date('2026-09-10').toISOString() }, // MARIO GUERRA (RAYADO)
  { id: 'c12-4', playerId: 464, fecha: 12, type: 'AMARILLA', createdAt: new Date('2026-09-10').toISOString() }, // DANIEL BORJA (BLANCO)
  { id: 'c12-5', playerId: 451, fecha: 12, type: 'AMARILLA', createdAt: new Date('2026-09-10').toISOString() }, // YAMIR PINEDA (AMARILLO)
  { id: 'c12-6', playerId: 451, fecha: 12, type: 'AZUL', createdAt: new Date('2026-09-10').toISOString() }, // YAMIR PINEDA (AMARILLO)
  { id: 'c12-7', playerId: 456, fecha: 12, type: 'AMARILLA', createdAt: new Date('2026-09-10').toISOString() }, // EDGARDO PACHECO (AMARILLO)
  { id: 'c12-8', playerId: 456, fecha: 12, type: 'AZUL', createdAt: new Date('2026-09-10').toISOString() }, // EDGARDO PACHECO (AMARILLO)
  { id: 'c12-9', playerId: 441, fecha: 12, type: 'AMARILLA', createdAt: new Date('2026-09-10').toISOString() }, // JOSE HOYOS (ROJO)

  // Fecha 13 (15 de Septiembre)
  { id: 'c13-1', playerId: 459, fecha: 13, type: 'AMARILLA', createdAt: new Date('2026-09-15').toISOString() }, // JOSE FIGUEROA (BLANCO)
  { id: 'c13-2', playerId: 417, fecha: 13, type: 'AMARILLA', createdAt: new Date('2026-09-15').toISOString() }, // RIGOBERTO LOZANO (NEGRO)
  { id: 'c13-3', playerId: 444, fecha: 13, type: 'AMARILLA', createdAt: new Date('2026-09-15').toISOString() }, // NILSON CASTELLANOS (ROJO)
  { id: 'c13-4', playerId: 402, fecha: 13, type: 'ROJA', createdAt: new Date('2026-09-15').toISOString() }, // ANIBAL ROMERO (AZUL)
  { id: 'c13-5', playerId: 403, fecha: 13, type: 'AMARILLA', createdAt: new Date('2026-09-15').toISOString() }, // OSCAR PACHECO (AZUL)
  { id: 'c13-6', playerId: 405, fecha: 13, type: 'AMARILLA', createdAt: new Date('2026-09-15').toISOString() }, // ALBEIRO BUELVAS (AZUL)
  { id: 'c13-7', playerId: 408, fecha: 13, type: 'ROJA', createdAt: new Date('2026-09-15').toISOString() }, // DOUGLAS COAVAS (AZUL)
  { id: 'c13-8', playerId: 453, fecha: 13, type: 'AMARILLA', createdAt: new Date('2026-09-15').toISOString() }, // JOSE SIERRA (AMARILLO)
  { id: 'c13-9', playerId: 411, fecha: 13, type: 'AMARILLA', createdAt: new Date('2026-09-15').toISOString() }, // LUIS PACHECO (VERDE)
  { id: 'c13-10', playerId: 414, fecha: 13, type: 'AMARILLA', createdAt: new Date('2026-09-15').toISOString() }, // LUIS SOLANO (VERDE)
  { id: 'c13-11', playerId: 416, fecha: 13, type: 'AMARILLA', createdAt: new Date('2026-09-15').toISOString() }, // JACIT ARABIA (VERDE)

  // Fecha 14 (17 de Septiembre)
  { id: 'c14-1', playerId: 450, fecha: 14, type: 'AMARILLA', createdAt: new Date('2026-09-17').toISOString() }, // EDWIN TEJADA (AMARILLO)
  { id: 'c14-2', playerId: 455, fecha: 14, type: 'AMARILLA', createdAt: new Date('2026-09-17').toISOString() }, // BERNARDO GALVIS (AMARILLO)
  { id: 'c14-3', playerId: 456, fecha: 14, type: 'AMARILLA', createdAt: new Date('2026-09-17').toISOString() }, // EDGARDO PACHECO (AMARILLO)
  { id: 'c14-4', playerId: 456, fecha: 14, type: 'ROJA', createdAt: new Date('2026-09-17').toISOString() }, // EDGARDO PACHECO (AMARILLO)
  { id: 'c14-5', playerId: 430, fecha: 14, type: 'AMARILLA', createdAt: new Date('2026-09-17').toISOString() }, // ALBEIRO OJEDA (NARANJA)
  { id: 'c14-6', playerId: 430, fecha: 14, type: 'AZUL', createdAt: new Date('2026-09-17').toISOString() }, // ALBEIRO OJEDA (NARANJA)
  { id: 'c14-7', playerId: 431, fecha: 14, type: 'AMARILLA', createdAt: new Date('2026-09-17').toISOString() }, // EDUAR MONTIEL (NARANJA)
  { id: 'c14-8', playerId: 467, fecha: 14, type: 'AMARILLA', createdAt: new Date('2026-09-17').toISOString() }, // JHON ARROYO (NEGRO)
  { id: 'c14-9', playerId: 421, fecha: 14, type: 'AMARILLA', createdAt: new Date('2026-09-17').toISOString() }, // JHON CUARTAS (NEGRO)
  { id: 'c14-10', playerId: 422, fecha: 14, type: 'AMARILLA', createdAt: new Date('2026-09-17').toISOString() }, // MANUEL PEÑA (NEGRO)
  { id: 'c14-11', playerId: 406, fecha: 14, type: 'AMARILLA', createdAt: new Date('2026-09-17').toISOString() }, // LEONARDO CASTILLO (AZUL)
  { id: 'c14-12', playerId: 457, fecha: 14, type: 'AMARILLA', createdAt: new Date('2026-09-17').toISOString() }, // DONALDO MORALES (BLANCO)
  { id: 'c14-13', playerId: 412, fecha: 14, type: 'AMARILLA', createdAt: new Date('2026-09-17').toISOString() }, // JAVIER MELGAREJO (VERDE)
  { id: 'c14-14', playerId: 416, fecha: 14, type: 'AMARILLA', createdAt: new Date('2026-09-17').toISOString() }, // JACIT ARABIA (VERDE)

  // Fecha 15 (22 de Septiembre)
  { id: 'c15-1', playerId: 458, fecha: 15, type: 'AMARILLA', createdAt: new Date('2026-09-22').toISOString() }, // CAMILO PACHECO (BLANCO)
  { id: 'c15-2', playerId: 410, fecha: 15, type: 'AMARILLA', createdAt: new Date('2026-09-22').toISOString() }, // MARCOS FIGUEROA (VERDE)
  { id: 'c15-3', playerId: 410, fecha: 15, type: 'AZUL', createdAt: new Date('2026-09-22').toISOString() }, // MARCOS FIGUEROA (VERDE)
  { id: 'c15-4', playerId: 412, fecha: 15, type: 'AMARILLA', createdAt: new Date('2026-09-22').toISOString() }, // JAVIER MELGAREJO (VERDE)
  { id: 'c15-5', playerId: 443, fecha: 15, type: 'AMARILLA', createdAt: new Date('2026-09-22').toISOString() }, // URIEL ZAMBRANO (ROJO)
  { id: 'c15-6', playerId: 419, fecha: 15, type: 'AMARILLA', createdAt: new Date('2026-09-22').toISOString() }, // NEL MARTINEZ (NEGRO)

  // Fecha 16 (24 de Septiembre)
  { id: 'c16-1', playerId: 458, fecha: 16, type: 'AMARILLA', createdAt: new Date('2026-09-24').toISOString() }, // CAMILO PACHECO (BLANCO)
  { id: 'c16-2', playerId: 459, fecha: 16, type: 'AMARILLA', createdAt: new Date('2026-09-24').toISOString() }, // JOSE FIGUEROA (BLANCO)
  { id: 'c16-3', playerId: 469, fecha: 16, type: 'AMARILLA', createdAt: new Date('2026-09-24').toISOString() }, // LEDER RUIZ (NARANJA)
  { id: 'c16-4', playerId: 452, fecha: 16, type: 'AMARILLA', createdAt: new Date('2026-09-24').toISOString() }, // PEDRO DE LEON (AMARILLO)
  { id: 'c16-5', playerId: 453, fecha: 16, type: 'ROJA', createdAt: new Date('2026-09-24').toISOString() }, // JOSE SIERRA (AMARILLO)
  { id: 'c16-6', playerId: 402, fecha: 16, type: 'ROJA', createdAt: new Date('2026-09-24').toISOString() }, // ANIBAL ROMERO (AZUL)
  { id: 'c16-7', playerId: 406, fecha: 16, type: 'AMARILLA', createdAt: new Date('2026-09-24').toISOString() }, // LEONARDO CASTILLO (AZUL)
  { id: 'c16-8', playerId: 435, fecha: 16, type: 'AMARILLA', createdAt: new Date('2026-09-24').toISOString() }, // MARIO GUERRA (RAYADO)
  { id: 'c16-9', playerId: 438, fecha: 16, type: 'AMARILLA', createdAt: new Date('2026-09-24').toISOString() }, // ANUAR OJEDA (RAYADO)
  { id: 'c16-10', playerId: 439, fecha: 16, type: 'AMARILLA', createdAt: new Date('2026-09-24').toISOString() }, // JORGE LUIS PINTO (RAYADO)
  { id: 'c16-11', playerId: 465, fecha: 16, type: 'AMARILLA', createdAt: new Date('2026-09-24').toISOString() }, // CARLOS MIRANDA (RAYADO)
  { id: 'c16-12', playerId: 411, fecha: 16, type: 'AMARILLA', createdAt: new Date('2026-09-24').toISOString() }, // LUIS PACHECO (VERDE)
  { id: 'c16-13', playerId: 418, fecha: 16, type: 'AMARILLA', createdAt: new Date('2026-09-24').toISOString() }, // JORGE ACEVEDO (NEGRO)

  // Fecha 17 (29 de Septiembre)
  { id: 'c17-1', playerId: 457, fecha: 17, type: 'AMARILLA', createdAt: new Date('2026-09-29').toISOString() }, // DONALDO MORALES (BLANCO)
  { id: 'c17-2', playerId: 464, fecha: 17, type: 'AZUL', createdAt: new Date('2026-09-29').toISOString() }, // DANIEL BORJA (BLANCO)
  { id: 'c17-3', playerId: 418, fecha: 17, type: 'AMARILLA', createdAt: new Date('2026-09-29').toISOString() }, // JORGE ACEVEDO (NEGRO)
  { id: 'c17-4', playerId: 423, fecha: 17, type: 'AMARILLA', createdAt: new Date('2026-09-29').toISOString() }, // HUGO MERCADO (NEGRO)
  { id: 'c17-5', playerId: 451, fecha: 17, type: 'AMARILLA', createdAt: new Date('2026-09-29').toISOString() }, // YAMIR PINEDA (AMARILLO)
  { id: 'c17-6', playerId: 445, fecha: 17, type: 'AMARILLA', createdAt: new Date('2026-09-29').toISOString() }, // ROBERTO PERTUZ (ROJO)
  { id: 'c17-7', playerId: 445, fecha: 17, type: 'AZUL', createdAt: new Date('2026-09-29').toISOString() }, // ROBERTO PERTUZ (ROJO)
  { id: 'c17-8', playerId: 446, fecha: 17, type: 'AZUL', createdAt: new Date('2026-09-29').toISOString() }, // GUSTAVO FERNANDEZ (ROJO)
  { id: 'c17-9', playerId: 414, fecha: 17, type: 'AMARILLA', createdAt: new Date('2026-09-29').toISOString() }, // LUIS SOLANO (VERDE)
  { id: 'c17-10', playerId: 429, fecha: 17, type: 'AMARILLA', createdAt: new Date('2026-09-29').toISOString() }, // JORGE ORREGO (NARANJA)

  // Fecha 18 (1 de Octubre)
  { id: 'c18-1', playerId: 435, fecha: 18, type: 'AMARILLA', createdAt: new Date('2026-10-01').toISOString() }, // MARIO GUERRA (RAYADO)
  { id: 'c18-2', playerId: 457, fecha: 18, type: 'AMARILLA', createdAt: new Date('2026-10-01').toISOString() }, // DONALDO MORALES (BLANCO)
  { id: 'c18-3', playerId: 457, fecha: 18, type: 'AZUL', createdAt: new Date('2026-10-01').toISOString() }, // DONALDO MORALES (BLANCO)
  { id: 'c18-4', playerId: 410, fecha: 18, type: 'AMARILLA', createdAt: new Date('2026-10-01').toISOString() }, // MARCOS FIGUEROA (VERDE)
  { id: 'c18-5', playerId: 411, fecha: 18, type: 'AMARILLA', createdAt: new Date('2026-10-01').toISOString() }, // LUIS PACHECO (VERDE)
  { id: 'c18-6', playerId: 411, fecha: 18, type: 'AZUL', createdAt: new Date('2026-10-01').toISOString() }, // LUIS PACHECO (VERDE)
  { id: 'c18-7', playerId: 411, fecha: 18, type: 'ROJA', createdAt: new Date('2026-10-01').toISOString() }, // LUIS PACHECO (VERDE)
  { id: 'c18-8', playerId: 403, fecha: 18, type: 'AMARILLA', createdAt: new Date('2026-10-01').toISOString() }, // OSCAR PACHECO (AZUL)
  { id: 'c18-9', playerId: 449, fecha: 18, type: 'AMARILLA', createdAt: new Date('2026-10-01').toISOString() }, // ALEJANDRO ESCAMILLA (AMARILLO)
  { id: 'c18-10', playerId: 452, fecha: 18, type: 'AMARILLA', createdAt: new Date('2026-10-01').toISOString() }, // PEDRO DE LEON (AMARILLO)
  { id: 'c18-11', playerId: 455, fecha: 18, type: 'AMARILLA', createdAt: new Date('2026-10-01').toISOString() }, // BERNARDO GALVIS (AMARILLO)
  { id: 'c18-12', playerId: 425, fecha: 18, type: 'AMARILLA', createdAt: new Date('2026-10-01').toISOString() }, // DIEGO LOPEZ (NARANJA)
  { id: 'c18-13', playerId: 429, fecha: 18, type: 'AMARILLA', createdAt: new Date('2026-10-01').toISOString() }, // JORGE ORREGO (NARANJA)
  { id: 'c18-14', playerId: 443, fecha: 18, type: 'AMARILLA', createdAt: new Date('2026-10-01').toISOString() }, // URIEL ZAMBRANO (ROJO)
  { id: 'c18-15', playerId: 417, fecha: 18, type: 'AMARILLA', createdAt: new Date('2026-10-01').toISOString() }, // RIGOBERTO LOZANO (NEGRO)
  { id: 'c18-16', playerId: 419, fecha: 18, type: 'AMARILLA', createdAt: new Date('2026-10-01').toISOString() }, // NEL MARTINEZ (NEGRO)

  // Fecha 19 (6 de Octubre)
  { id: 'c19-1', playerId: 417, fecha: 19, type: 'AMARILLA', createdAt: new Date('2026-10-06').toISOString() }, // RIGOBERTO LOZANO (NEGRO)
  { id: 'c19-2', playerId: 417, fecha: 19, type: 'AZUL', createdAt: new Date('2026-10-06').toISOString() }, // RIGOBERTO LOZANO (NEGRO)
  { id: 'c19-3', playerId: 467, fecha: 19, type: 'AMARILLA', createdAt: new Date('2026-10-06').toISOString() }, // JHON ARROYO (NEGRO)
  { id: 'c19-4', playerId: 422, fecha: 19, type: 'ROJA', createdAt: new Date('2026-10-06').toISOString() }, // MANUEL PEÑA (NEGRO)
  { id: 'c19-5', playerId: 445, fecha: 19, type: 'AMARILLA', createdAt: new Date('2026-10-06').toISOString() }, // ROBERTO PERTUZ (ROJO)
  { id: 'c19-6', playerId: 448, fecha: 19, type: 'AMARILLA', createdAt: new Date('2026-10-06').toISOString() }, // ROBERT ORTEGA (ROJO)
  { id: 'c19-7', playerId: 433, fecha: 19, type: 'AMARILLA', createdAt: new Date('2026-10-06').toISOString() }, // DAMIAN MORENO (RAYADO)

  // Fecha 20 (8 de Octubre)
  { id: 'c20-1', playerId: 434, fecha: 20, type: 'AMARILLA', createdAt: new Date('2026-10-08').toISOString() }, // ALVARO BETIN (RAYADO)
  { id: 'c20-2', playerId: 417, fecha: 20, type: 'AMARILLA', createdAt: new Date('2026-10-08').toISOString() }, // RIGOBERTO LOZANO (NEGRO)
  { id: 'c20-3', playerId: 418, fecha: 20, type: 'AMARILLA', createdAt: new Date('2026-10-08').toISOString() }, // JORGE ACEVEDO (NEGRO)
  { id: 'c20-4', playerId: 421, fecha: 20, type: 'AMARILLA', createdAt: new Date('2026-10-08').toISOString() }, // JHON CUARTAS (NEGRO)
  { id: 'c20-5', playerId: 452, fecha: 20, type: 'AMARILLA', createdAt: new Date('2026-10-08').toISOString() }, // PEDRO DE LEON (AMARILLO)
  { id: 'c20-6', playerId: 453, fecha: 20, type: 'AMARILLA', createdAt: new Date('2026-10-08').toISOString() }, // JOSE SIERRA (AMARILLO)
  { id: 'c20-7', playerId: 458, fecha: 20, type: 'AMARILLA', createdAt: new Date('2026-10-08').toISOString() }, // CAMILO PACHECO (BLANCO)
  { id: 'c20-8', playerId: 458, fecha: 20, type: 'AZUL', createdAt: new Date('2026-10-08').toISOString() }, // CAMILO PACHECO (BLANCO)

  // Fecha 21 (13 de Octubre)
  { id: 'c21-1', playerId: 452, fecha: 21, type: 'AMARILLA', createdAt: new Date('2026-10-13').toISOString() }, // PEDRO DE LEON (AMARILLO)
  { id: 'c21-2', playerId: 417, fecha: 21, type: 'AMARILLA', createdAt: new Date('2026-10-13').toISOString() }, // RIGOBERTO LOZANO (NEGRO)
  { id: 'c21-3', playerId: 419, fecha: 21, type: 'AMARILLA', createdAt: new Date('2026-10-13').toISOString() }, // NEL MARTINEZ (NEGRO)
  { id: 'c21-4', playerId: 434, fecha: 21, type: 'AMARILLA', createdAt: new Date('2026-10-13').toISOString() }, // ALVARO BETIN (RAYADO)
  { id: 'c21-5', playerId: 439, fecha: 21, type: 'AMARILLA', createdAt: new Date('2026-10-13').toISOString() }, // JORGE LUIS PINTO (RAYADO)
  { id: 'c21-6', playerId: 445, fecha: 21, type: 'AMARILLA', createdAt: new Date('2026-10-13').toISOString() }, // ROBERTO PERTUZ (ROJO)
  { id: 'c21-7', playerId: 428, fecha: 21, type: 'AMARILLA', createdAt: new Date('2026-10-13').toISOString() }, // CESAR MIZGER (NARANJA)
  { id: 'c21-8', playerId: 428, fecha: 21, type: 'AZUL', createdAt: new Date('2026-10-13').toISOString() }, // CESAR MIZGER (NARANJA)
  { id: 'c21-9', playerId: 431, fecha: 21, type: 'AMARILLA', createdAt: new Date('2026-10-13').toISOString() }, // EDUAR MONTIEL (NARANJA)
  { id: 'c21-10', playerId: 432, fecha: 21, type: 'AMARILLA', createdAt: new Date('2026-10-13').toISOString() }, // JOSE ARROYO (NARANJA)
  { id: 'c21-11', playerId: 432, fecha: 21, type: 'AZUL', createdAt: new Date('2026-10-13').toISOString() }, // JOSE ARROYO (NARANJA)
  { id: 'c21-12', playerId: 432, fecha: 21, type: 'ROJA', createdAt: new Date('2026-10-13').toISOString() }, // JOSE ARROYO (NARANJA)

  // Fecha 22 (15 de Octubre)
  { id: 'c22-1', playerId: 411, fecha: 22, type: 'AMARILLA', createdAt: new Date('2026-10-15').toISOString() }, // LUIS PACHECO (VERDE)
  { id: 'c22-2', playerId: 439, fecha: 22, type: 'AMARILLA', createdAt: new Date('2026-10-15').toISOString() }, // JORGE LUIS PINTO (RAYADO)
  { id: 'c22-3', playerId: 450, fecha: 22, type: 'AMARILLA', createdAt: new Date('2026-10-15').toISOString() }, // EDWIN TEJADA (AMARILLO)
  { id: 'c22-4', playerId: 451, fecha: 22, type: 'AMARILLA', createdAt: new Date('2026-10-15').toISOString() }, // YAMIR PINEDA (AMARILLO)
  { id: 'c22-5', playerId: 452, fecha: 22, type: 'AMARILLA', createdAt: new Date('2026-10-15').toISOString() }, // PEDRO DE LEON (AMARILLO)
  { id: 'c22-6', playerId: 417, fecha: 22, type: 'AMARILLA', createdAt: new Date('2026-10-15').toISOString() }, // RIGOBERTO LOZANO (NEGRO)
  { id: 'c22-7', playerId: 421, fecha: 22, type: 'AMARILLA', createdAt: new Date('2026-10-15').toISOString() }, // JHON CUARTAS (NEGRO)
  { id: 'c22-8', playerId: 457, fecha: 22, type: 'AMARILLA', createdAt: new Date('2026-10-15').toISOString() }, // DONALDO MORALES (BLANCO)
  { id: 'c22-9', playerId: 459, fecha: 22, type: 'AMARILLA', createdAt: new Date('2026-10-15').toISOString() }, // JOSE FIGUEROA (BLANCO)

  // Fecha 23 (20 de Octubre)
  { id: 'c23-1', playerId: 421, fecha: 23, type: 'AMARILLA', createdAt: new Date('2026-10-20').toISOString() }, // JHON CUARTAS (NEGRO)
  { id: 'c23-2', playerId: 422, fecha: 23, type: 'AMARILLA', createdAt: new Date('2026-10-20').toISOString() }, // MANUEL PEÑA (NEGRO)
  { id: 'c23-3', playerId: 416, fecha: 23, type: 'AMARILLA', createdAt: new Date('2026-10-20').toISOString() }, // JACIT ARABIA (VERDE)
  { id: 'c23-4', playerId: 429, fecha: 23, type: 'AMARILLA', createdAt: new Date('2026-10-20').toISOString() }, // JORGE ORREGO (NARANJA)
  { id: 'c23-5', playerId: 429, fecha: 23, type: 'AZUL', createdAt: new Date('2026-10-20').toISOString() }, // JORGE ORREGO (NARANJA)
  { id: 'c23-6', playerId: 431, fecha: 23, type: 'AMARILLA', createdAt: new Date('2026-10-20').toISOString() }, // EDUAR MONTIEL (NARANJA)
  { id: 'c23-7', playerId: 432, fecha: 23, type: 'AMARILLA', createdAt: new Date('2026-10-20').toISOString() }, // JOSE ARROYO (NARANJA)
  { id: 'c23-8', playerId: 401, fecha: 23, type: 'AMARILLA', createdAt: new Date('2026-10-20').toISOString() }, // ALBERTO OSORIO (AZUL)
  { id: 'c23-9', playerId: 452, fecha: 23, type: 'AMARILLA', createdAt: new Date('2026-10-20').toISOString() }, // PEDRO DE LEON (AMARILLO)
  { id: 'c23-10', playerId: 443, fecha: 23, type: 'AMARILLA', createdAt: new Date('2026-10-20').toISOString() }, // URIEL ZAMBRANO (ROJO)
  { id: 'c23-11', playerId: 446, fecha: 23, type: 'AMARILLA', createdAt: new Date('2026-10-20').toISOString() }, // GUSTAVO FERNANDEZ (ROJO)

  // Fecha 24 (22 de Octubre)
  { id: 'c24-1', playerId: 437, fecha: 24, type: 'AMARILLA', createdAt: new Date('2026-10-22').toISOString() }, // MARIO VELASCO (RAYADO)
  { id: 'c24-2', playerId: 418, fecha: 24, type: 'AMARILLA', createdAt: new Date('2026-10-22').toISOString() }, // JORGE ACEVEDO (NEGRO)
  { id: 'c24-3', playerId: 421, fecha: 24, type: 'AMARILLA', createdAt: new Date('2026-10-22').toISOString() }, // JHON CUARTAS (NEGRO)
  { id: 'c24-4', playerId: 421, fecha: 24, type: 'AZUL', createdAt: new Date('2026-10-22').toISOString() }, // JHON CUARTAS (NEGRO)
  { id: 'c24-5', playerId: 458, fecha: 24, type: 'AMARILLA', createdAt: new Date('2026-10-22').toISOString() }, // CAMILO PACHECO (BLANCO)
  { id: 'c24-6', playerId: 459, fecha: 24, type: 'AMARILLA', createdAt: new Date('2026-10-22').toISOString() }, // JOSE FIGUEROA (BLANCO)
  { id: 'c24-7', playerId: 460, fecha: 24, type: 'AMARILLA', createdAt: new Date('2026-10-22').toISOString() }, // JUAN ALVAREZ (BLANCO)
  { id: 'c24-8', playerId: 416, fecha: 24, type: 'AMARILLA', createdAt: new Date('2026-10-22').toISOString() }, // JACIT ARABIA (VERDE)
  { id: 'c24-9', playerId: 416, fecha: 24, type: 'AZUL', createdAt: new Date('2026-10-22').toISOString() }, // JACIT ARABIA (VERDE)
  { id: 'c24-10', playerId: 428, fecha: 24, type: 'AMARILLA', createdAt: new Date('2026-10-22').toISOString() }, // CESAR MIZGER (NARANJA)
  { id: 'c24-11', playerId: 432, fecha: 24, type: 'AMARILLA', createdAt: new Date('2026-10-22').toISOString() }, // JOSE ARROYO (NARANJA)
  { id: 'c24-12', playerId: 401, fecha: 24, type: 'AMARILLA', createdAt: new Date('2026-10-22').toISOString() }, // ALBERTO OSORIO (AZUL)
  { id: 'c24-13', playerId: 402, fecha: 24, type: 'AMARILLA', createdAt: new Date('2026-10-22').toISOString() }, // ANIBAL ROMERO (AZUL)
  { id: 'c24-14', playerId: 450, fecha: 24, type: 'AMARILLA', createdAt: new Date('2026-10-22').toISOString() }, // EDWIN TEJADA (AMARILLO)
  { id: 'c24-15', playerId: 452, fecha: 24, type: 'AMARILLA', createdAt: new Date('2026-10-22').toISOString() }, // PEDRO DE LEON (AMARILLO)

  // Fecha 25 (27 de Octubre)
  { id: 'c25-1', playerId: 410, fecha: 25, type: 'AMARILLA', createdAt: new Date('2026-10-27').toISOString() }, // MARCOS FIGUEROA (VERDE)
  { id: 'c25-2', playerId: 410, fecha: 25, type: 'AZUL', createdAt: new Date('2026-10-27').toISOString() }, // MARCOS FIGUEROA (VERDE)
  { id: 'c25-3', playerId: 410, fecha: 25, type: 'ROJA', createdAt: new Date('2026-10-27').toISOString() }, // MARCOS FIGUEROA (VERDE)
  { id: 'c25-4', playerId: 411, fecha: 25, type: 'AMARILLA', createdAt: new Date('2026-10-27').toISOString() }, // LUIS PACHECO (VERDE)
  { id: 'c25-5', playerId: 451, fecha: 25, type: 'AMARILLA', createdAt: new Date('2026-10-27').toISOString() }, // YAMIR PINEDA (AMARILLO)
  { id: 'c25-6', playerId: 451, fecha: 25, type: 'AZUL', createdAt: new Date('2026-10-27').toISOString() }, // YAMIR PINEDA (AMARILLO)
  { id: 'c25-7', playerId: 451, fecha: 25, type: 'ROJA', createdAt: new Date('2026-10-27').toISOString() }, // YAMIR PINEDA (AMARILLO)
  { id: 'c25-8', playerId: 453, fecha: 25, type: 'AMARILLA', createdAt: new Date('2026-10-27').toISOString() }, // JOSE SIERRA (AMARILLO)
  { id: 'c25-9', playerId: 441, fecha: 25, type: 'AMARILLA', createdAt: new Date('2026-10-27').toISOString() }, // JOSE HOYOS (ROJO)
  { id: 'c25-10', playerId: 448, fecha: 25, type: 'AMARILLA', createdAt: new Date('2026-10-27').toISOString() }, // ROBERT ORTEGA (ROJO)
  { id: 'c25-11', playerId: 427, fecha: 25, type: 'AMARILLA', createdAt: new Date('2026-10-27').toISOString() }, // JORGE LOZANO (NARANJA)
  { id: 'c25-12', playerId: 401, fecha: 25, type: 'AMARILLA', createdAt: new Date('2026-10-27').toISOString() }, // ALBERTO OSORIO (AZUL)
  { id: 'c25-13', playerId: 435, fecha: 25, type: 'AMARILLA', createdAt: new Date('2026-10-27').toISOString() }, // MARIO GUERRA (RAYADO)

  // Fecha 26 (28 y 29 de Octubre)
  { id: 'c26-1', playerId: 404, fecha: 26, type: 'AMARILLA', createdAt: new Date('2026-10-28').toISOString() }, // ALBERT MONTERROZA (AZUL)
  { id: 'c26-2', playerId: 445, fecha: 26, type: 'AMARILLA', createdAt: new Date('2026-10-28').toISOString() }, // ROBERTO PERTUZ (ROJO)
  { id: 'c26-3', playerId: 446, fecha: 26, type: 'AMARILLA', createdAt: new Date('2026-10-28').toISOString() }, // GUSTAVO FERNANDEZ (ROJO)
  { id: 'c26-4', playerId: 446, fecha: 26, type: 'AZUL', createdAt: new Date('2026-10-28').toISOString() }, // GUSTAVO FERNANDEZ (ROJO)
  { id: 'c26-5', playerId: 448, fecha: 26, type: 'AMARILLA', createdAt: new Date('2026-10-28').toISOString() }, // ROBERT ORTEGA (ROJO)
  { id: 'c26-6', playerId: 434, fecha: 26, type: 'AMARILLA', createdAt: new Date('2026-10-29').toISOString() }, // ALVARO BETIN (RAYADO)
  { id: 'c26-7', playerId: 417, fecha: 26, type: 'AMARILLA', createdAt: new Date('2026-10-29').toISOString() }, // RIGOBERTO LOZANO (NEGRO)
  { id: 'c26-8', playerId: 419, fecha: 26, type: 'AMARILLA', createdAt: new Date('2026-10-29').toISOString() }, // NEL MARTINEZ (NEGRO)
  { id: 'c26-9', playerId: 421, fecha: 26, type: 'AMARILLA', createdAt: new Date('2026-10-29').toISOString() }, // JHON CUARTAS (NEGRO)
  { id: 'c26-10', playerId: 460, fecha: 26, type: 'AZUL', createdAt: new Date('2026-10-29').toISOString() }, // JUAN ALVAREZ (BLANCO)
  { id: 'c26-11', playerId: 450, fecha: 26, type: 'AMARILLA', createdAt: new Date('2026-10-29').toISOString() }, // EDWIN TEJADA (AMARILLO)
  { id: 'c26-12', playerId: 453, fecha: 26, type: 'AMARILLA', createdAt: new Date('2026-10-29').toISOString() }, // JOSE SIERRA (AMARILLO)
  { id: 'c26-13', playerId: 454, fecha: 26, type: 'AMARILLA', createdAt: new Date('2026-10-29').toISOString() }, // HECTOR VERGARA (AMARILLO)
  { id: 'c26-14', playerId: 432, fecha: 26, type: 'AMARILLA', createdAt: new Date('2026-10-29').toISOString() }, // JOSE ARROYO (NARANJA)
  { id: 'c26-15', playerId: 432, fecha: 26, type: 'AZUL', createdAt: new Date('2026-10-29').toISOString() }, // JOSE ARROYO (NARANJA)

  // Fecha 27 (3 de Noviembre)
  { id: 'c27-1', playerId: 466, fecha: 27, type: 'AMARILLA', createdAt: new Date('2026-11-03').toISOString() }, // CARLOS RIVERO (NARANJA)
  { id: 'c27-2', playerId: 427, fecha: 27, type: 'AMARILLA', createdAt: new Date('2026-11-03').toISOString() }, // JORGE LOZANO (NARANJA)
  { id: 'c27-3', playerId: 422, fecha: 27, type: 'AMARILLA', createdAt: new Date('2026-11-03').toISOString() }, // MANUEL PEÑA (NEGRO)
  { id: 'c27-4', playerId: 422, fecha: 27, type: 'AZUL', createdAt: new Date('2026-11-03').toISOString() }, // MANUEL PEÑA (NEGRO)
  { id: 'c27-5', playerId: 442, fecha: 27, type: 'AMARILLA', createdAt: new Date('2026-11-03').toISOString() }, // MAURICIO DIAZ (ROJO)
  { id: 'c27-6', playerId: 443, fecha: 27, type: 'AMARILLA', createdAt: new Date('2026-11-03').toISOString() }, // URIEL ZAMBRANO (ROJO)
  { id: 'c27-7', playerId: 443, fecha: 27, type: 'AZUL', createdAt: new Date('2026-11-03').toISOString() }, // URIEL ZAMBRANO (ROJO)
  { id: 'c27-8', playerId: 445, fecha: 27, type: 'AMARILLA', createdAt: new Date('2026-11-03').toISOString() }, // ROBERTO PERTUZ (ROJO)
  { id: 'c27-9', playerId: 416, fecha: 27, type: 'AMARILLA', createdAt: new Date('2026-11-03').toISOString() }, // JACIT ARABIA (VERDE)
  { id: 'c27-10', playerId: 416, fecha: 27, type: 'AZUL', createdAt: new Date('2026-11-03').toISOString() }, // JACIT ARABIA (VERDE)
  { id: 'c27-11', playerId: 433, fecha: 27, type: 'AMARILLA', createdAt: new Date('2026-11-03').toISOString() }, // DAMIAN MORENO (RAYADO)
  { id: 'c27-12', playerId: 401, fecha: 27, type: 'AMARILLA', createdAt: new Date('2026-11-03').toISOString() }, // ALBERTO OSORIO (AZUL)
  { id: 'c27-13', playerId: 405, fecha: 27, type: 'AMARILLA', createdAt: new Date('2026-11-03').toISOString() }, // ALBEIRO BUELVAS (AZUL)

  // Fecha 28 (5 de Noviembre)
  { id: 'c28-1', playerId: 449, fecha: 28, type: 'AMARILLA', createdAt: new Date('2026-11-05').toISOString() }, // ALEJANDRO ESCAMILLA (AMARILLO)
  { id: 'c28-2', playerId: 468, fecha: 28, type: 'AMARILLA', createdAt: new Date('2026-11-05').toISOString() }, // ROBERT VILLALBA (AMARILLO)
  { id: 'c28-3', playerId: 456, fecha: 28, type: 'AMARILLA', createdAt: new Date('2026-11-05').toISOString() }, // EDGARDO PACHECO (AMARILLO)
  { id: 'c28-4', playerId: 456, fecha: 28, type: 'AZUL', createdAt: new Date('2026-11-05').toISOString() }, // EDGARDO PACHECO (AMARILLO)
  { id: 'c28-5', playerId: 442, fecha: 28, type: 'AMARILLA', createdAt: new Date('2026-11-05').toISOString() }, // MAURICIO DIAZ (ROJO)
  { id: 'c28-6', playerId: 443, fecha: 28, type: 'AMARILLA', createdAt: new Date('2026-11-05').toISOString() }, // URIEL ZAMBRANO (ROJO)
  { id: 'c28-7', playerId: 427, fecha: 28, type: 'AMARILLA', createdAt: new Date('2026-11-05').toISOString() }, // JORGE LOZANO (NARANJA)
  { id: 'c28-8', playerId: 428, fecha: 28, type: 'AMARILLA', createdAt: new Date('2026-11-05').toISOString() }, // CESAR MIZGER (NARANJA)
  { id: 'c28-9', playerId: 401, fecha: 28, type: 'AMARILLA', createdAt: new Date('2026-11-05').toISOString() }, // ALBERTO OSORIO (AZUL)
  { id: 'c28-10', playerId: 406, fecha: 28, type: 'AMARILLA', createdAt: new Date('2026-11-05').toISOString() }, // LEONARDO CASTILLO (AZUL)
  { id: 'c28-11', playerId: 418, fecha: 28, type: 'AMARILLA', createdAt: new Date('2026-11-05').toISOString() }, // JORGE ACEVEDO (NEGRO)
  { id: 'c28-12', playerId: 412, fecha: 28, type: 'AMARILLA', createdAt: new Date('2026-11-05').toISOString() }, // JAVIER MELGAREJO (VERDE)

  // Fecha 29 (10 de Noviembre)
  { id: 'c29-1', playerId: 418, fecha: 29, type: 'AMARILLA', createdAt: new Date('2026-11-10').toISOString() }, // JORGE ACEVEDO (NEGRO)
  { id: 'c29-2', playerId: 443, fecha: 29, type: 'AMARILLA', createdAt: new Date('2026-11-10').toISOString() }, // URIEL ZAMBRANO (ROJO)
  { id: 'c29-3', playerId: 451, fecha: 29, type: 'AMARILLA', createdAt: new Date('2026-11-10').toISOString() }, // YAMIR PINEDA (AMARILLO)
  { id: 'c29-4', playerId: 432, fecha: 29, type: 'AMARILLA', createdAt: new Date('2026-11-10').toISOString() }, // JOSE ARROYO (NARANJA)

  // Fecha 30 (17 de Noviembre)
  { id: 'c30-1', playerId: 457, fecha: 30, type: 'AMARILLA', createdAt: new Date('2026-11-17').toISOString() }, // DONALDO MORALES (BLANCO)
  { id: 'c30-2', playerId: 459, fecha: 30, type: 'AMARILLA', createdAt: new Date('2026-11-17').toISOString() }, // JOSE FIGUEROA (BLANCO)
  { id: 'c30-3', playerId: 446, fecha: 30, type: 'AMARILLA', createdAt: new Date('2026-11-17').toISOString() }, // GUSTAVO FERNANDEZ (ROJO)
  { id: 'c30-4', playerId: 452, fecha: 30, type: 'AMARILLA', createdAt: new Date('2026-11-17').toISOString() }, // PEDRO DE LEON (AMARILLO)
  { id: 'c30-5', playerId: 455, fecha: 30, type: 'AMARILLA', createdAt: new Date('2026-11-17').toISOString() }, // BERNARDO GALVIS (AMARILLO)
  { id: 'c30-6', playerId: 417, fecha: 30, type: 'AMARILLA', createdAt: new Date('2026-11-17').toISOString() }, // RIGOBERTO LOZANO (NEGRO)
  { id: 'c30-7', playerId: 467, fecha: 30, type: 'AMARILLA', createdAt: new Date('2026-11-17').toISOString() }, // JHON ARROYO (NEGRO)
  { id: 'c30-8', playerId: 433, fecha: 30, type: 'AMARILLA', createdAt: new Date('2026-11-17').toISOString() }, // DAMIAN MORENO (RAYADO)
  { id: 'c30-9', playerId: 403, fecha: 30, type: 'AMARILLA', createdAt: new Date('2026-11-17').toISOString() }, // OSCAR PACHECO (AZUL)
  { id: 'c30-10', playerId: 407, fecha: 30, type: 'AMARILLA', createdAt: new Date('2026-11-17').toISOString() }, // MOISES GOMEZ (AZUL)

  // Fecha 31 (19 de Noviembre)
  { id: 'c31-1', playerId: 401, fecha: 31, type: 'AMARILLA', createdAt: new Date('2026-11-19').toISOString() }, // ALBERTO OSORIO (AZUL)
  { id: 'c31-2', playerId: 462, fecha: 31, type: 'AMARILLA', createdAt: new Date('2026-11-19').toISOString() }, // DAIRO MERCADO (BLANCO)
  { id: 'c31-3', playerId: 416, fecha: 31, type: 'AMARILLA', createdAt: new Date('2026-11-19').toISOString() }, // JACIT ARABIA (VERDE)
  { id: 'c31-4', playerId: 438, fecha: 31, type: 'AMARILLA', createdAt: new Date('2026-11-19').toISOString() }, // ANUAR OJEDA (RAYADO)
  { id: 'c31-5', playerId: 450, fecha: 31, type: 'AMARILLA', createdAt: new Date('2026-11-19').toISOString() }, // EDWIN TEJADA (AMARILLO)
  { id: 'c31-6', playerId: 453, fecha: 31, type: 'AMARILLA', createdAt: new Date('2026-11-19').toISOString() }, // JOSE SIERRA (AMARILLO)

  // Fecha 32 (24 de Noviembre)
  { id: 'c32-1', playerId: 450, fecha: 32, type: 'AMARILLA', createdAt: new Date('2026-11-24').toISOString() }, // EDWIN TEJADA (AMARILLO)
  { id: 'c32-2', playerId: 452, fecha: 32, type: 'AMARILLA', createdAt: new Date('2026-11-24').toISOString() }, // PEDRO DE LEON (AMARILLO)
  { id: 'c32-3', playerId: 411, fecha: 32, type: 'AMARILLA', createdAt: new Date('2026-11-24').toISOString() }, // LUIS PACHECO (VERDE)
  { id: 'c32-4', playerId: 413, fecha: 32, type: 'AMARILLA', createdAt: new Date('2026-11-24').toISOString() }, // JAVIER FADUL (VERDE)
  { id: 'c32-5', playerId: 431, fecha: 32, type: 'AMARILLA', createdAt: new Date('2026-11-24').toISOString() }, // EDUAR MONTIEL (NARANJA)
  { id: 'c32-6', playerId: 457, fecha: 32, type: 'ROJA', createdAt: new Date('2026-11-24').toISOString() }, // DONALDO MORALES (BLANCO)
  { id: 'c32-7', playerId: 417, fecha: 32, type: 'AMARILLA', createdAt: new Date('2026-11-24').toISOString() }, // RIGOBERTO LOZANO (NEGRO)
  { id: 'c32-8', playerId: 419, fecha: 32, type: 'AMARILLA', createdAt: new Date('2026-11-24').toISOString() }, // NEL MARTINEZ (NEGRO)
  { id: 'c32-9', playerId: 467, fecha: 32, type: 'AMARILLA', createdAt: new Date('2026-11-24').toISOString() }, // JHON ARROYO (NEGRO)

  // Fecha 33 (26 de Noviembre)
  { id: 'c33-1', playerId: 441, fecha: 33, type: 'AMARILLA', createdAt: new Date('2026-11-26').toISOString() }, // JOSE HOYOS (ROJO)
  { id: 'c33-2', playerId: 419, fecha: 33, type: 'AMARILLA', createdAt: new Date('2026-11-26').toISOString() }, // NEL MARTINEZ (NEGRO)
  { id: 'c33-3', playerId: 468, fecha: 33, type: 'AMARILLA', createdAt: new Date('2026-11-26').toISOString() }, // ROBERT VILLALBA (AMARILLO)
  { id: 'c33-4', playerId: 405, fecha: 33, type: 'AMARILLA', createdAt: new Date('2026-11-26').toISOString() }, // ALBEIRO BUELVAS (AZUL)
];

export const GOALS_2026_2: GoalRecord[] = [
  // Fecha 1
  { id: 'g1-1', playerId: 435, fecha: 1, teamId: 'RAYADO', createdAt: new Date('2026-08-04').toISOString() },
  { id: 'g1-2', playerId: 433, fecha: 1, teamId: 'RAYADO', createdAt: new Date('2026-08-04').toISOString() },
  { id: 'g1-3', playerId: 409, fecha: 1, teamId: 'VERDE', createdAt: new Date('2026-08-04').toISOString() },
  { id: 'g1-4', playerId: 404, fecha: 1, teamId: 'AZUL', createdAt: new Date('2026-08-04').toISOString() },
  { id: 'g1-5', playerId: 449, fecha: 1, teamId: 'AMARILLO', createdAt: new Date('2026-08-04').toISOString() },

  // Fecha 2 (6 de Agosto)
  // AMARILLO (3) vs BLANCO (1)
  { id: 'g2-1', playerId: 449, fecha: 2, teamId: 'AMARILLO', createdAt: new Date('2026-08-06').toISOString() }, // ALEJANDRO ESCAMILLA
  { id: 'g2-2', playerId: 452, fecha: 2, teamId: 'AMARILLO', createdAt: new Date('2026-08-06').toISOString() }, // PEDRO DE LEON
  { id: 'g2-3', playerId: 451, fecha: 2, teamId: 'AMARILLO', createdAt: new Date('2026-08-06').toISOString() }, // YAMIR PINEDA
  { id: 'g2-4', playerId: 461, fecha: 2, teamId: 'BLANCO', createdAt: new Date('2026-08-06').toISOString() }, // EVER VILLALBA

  // NARANJA (5) vs ROJO (2)
  { id: 'g2-5', playerId: 425, fecha: 2, teamId: 'NARANJA', createdAt: new Date('2026-08-06').toISOString() }, // DIEGO LOPEZ
  { id: 'g2-6', playerId: 425, fecha: 2, teamId: 'NARANJA', createdAt: new Date('2026-08-06').toISOString() }, // DIEGO LOPEZ
  { id: 'g2-7', playerId: 426, fecha: 2, teamId: 'NARANJA', createdAt: new Date('2026-08-06').toISOString() }, // CARLOS FIGUEROA
  { id: 'g2-8', playerId: 427, fecha: 2, teamId: 'NARANJA', createdAt: new Date('2026-08-06').toISOString() }, // JORGE LOZANO
  { id: 'g2-9', playerId: 427, fecha: 2, teamId: 'NARANJA', createdAt: new Date('2026-08-06').toISOString() }, // JORGE LOZANO
  { id: 'g2-10', playerId: 441, fecha: 2, teamId: 'ROJO', createdAt: new Date('2026-08-06').toISOString() }, // JOSE HOYOS
  { id: 'g2-11', playerId: 442, fecha: 2, teamId: 'ROJO', createdAt: new Date('2026-08-06').toISOString() }, // MAURICIO DIAZ

  // AZUL (4) vs NEGRO (1)
  { id: 'g2-12', playerId: 401, fecha: 2, teamId: 'AZUL', createdAt: new Date('2026-08-06').toISOString() }, // ALBERTO OSORIO
  { id: 'g2-13', playerId: 401, fecha: 2, teamId: 'AZUL', createdAt: new Date('2026-08-06').toISOString() }, // ALBERTO OSORIO
  { id: 'g2-14', playerId: 404, fecha: 2, teamId: 'AZUL', createdAt: new Date('2026-08-06').toISOString() }, // ALBERT MONTERROZA
  { id: 'g2-15', playerId: 403, fecha: 2, teamId: 'AZUL', createdAt: new Date('2026-08-06').toISOString() }, // OSCAR PACHECO
  { id: 'g2-16', playerId: 420, fecha: 2, teamId: 'NEGRO', createdAt: new Date('2026-08-06').toISOString() }, // RUSBELL VILLALBA

  // VERDE (1) vs RAYADO (2)
  { id: 'g2-17', playerId: 409, fecha: 2, teamId: 'VERDE', createdAt: new Date('2026-08-06').toISOString() }, // ANDY ACEVEDO
  { id: 'g2-18', playerId: 434, fecha: 2, teamId: 'RAYADO', createdAt: new Date('2026-08-06').toISOString() }, // ALVARO BETIN
  { id: 'g2-19', playerId: 435, fecha: 2, teamId: 'RAYADO', createdAt: new Date('2026-08-06').toISOString() }, // MARIO GUERRA

  // Fecha 3 (11 de Agosto)
  { id: 'g3-1', playerId: 412, fecha: 3, teamId: 'VERDE', createdAt: new Date('2026-08-11').toISOString() }, // JAVIER MELGAREJO (VERDE)
  { id: 'g3-2', playerId: 411, fecha: 3, teamId: 'VERDE', createdAt: new Date('2026-08-11').toISOString() }, // LUIS PACHECO (VERDE)
  { id: 'g3-3', playerId: 409, fecha: 3, teamId: 'VERDE', createdAt: new Date('2026-08-11').toISOString() }, // ANDY ACEVEDO (VERDE)
  { id: 'g3-4', playerId: 441, fecha: 3, teamId: 'ROJO', createdAt: new Date('2026-08-11').toISOString() }, // JOSE HOYOS (ROJO)
  { id: 'g3-5', playerId: 457, fecha: 3, teamId: 'BLANCO', createdAt: new Date('2026-08-11').toISOString() }, // DONALDO MORALES (BLANCO)
  { id: 'g3-6', playerId: 459, fecha: 3, teamId: 'BLANCO', createdAt: new Date('2026-08-11').toISOString() }, // JOSE FIGUEROA (BLANCO)
  { id: 'g3-7', playerId: 437, fecha: 3, teamId: 'RAYADO', createdAt: new Date('2026-08-11').toISOString() }, // MARIO VELAZCO (RAYADO)
  { id: 'g3-8', playerId: 427, fecha: 3, teamId: 'NARANJA', createdAt: new Date('2026-08-11').toISOString() }, // JORGE LOZANO (NARANJA)
  { id: 'g3-9', playerId: 428, fecha: 3, teamId: 'NARANJA', createdAt: new Date('2026-08-11').toISOString() }, // CESAR MIZGER (NARANJA)
  { id: 'g3-10', playerId: 429, fecha: 3, teamId: 'NARANJA', createdAt: new Date('2026-08-11').toISOString() }, // JORGE ORREGO (NARANJA)
  { id: 'g3-11', playerId: 401, fecha: 3, teamId: 'AZUL', createdAt: new Date('2026-08-11').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 1)
  { id: 'g3-12', playerId: 401, fecha: 3, teamId: 'AZUL', createdAt: new Date('2026-08-11').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 2)

  // Fecha 4 (13 de Agosto)
  // ROJO (1) vs BLANCO (1)
  { id: 'g4-1', playerId: 443, fecha: 4, teamId: 'ROJO', createdAt: new Date('2026-08-13').toISOString() }, // URIEL ZAMBRANO (ROJO)
  { id: 'g4-2', playerId: 461, fecha: 4, teamId: 'BLANCO', createdAt: new Date('2026-08-13').toISOString() }, // EVER VILLALBA (BLANCO)

  // VERDE (2) vs NEGRO (1)
  { id: 'g4-3', playerId: 412, fecha: 4, teamId: 'VERDE', createdAt: new Date('2026-08-13').toISOString() }, // JAVIER MELGAREJO (VERDE)
  { id: 'g4-4', playerId: 414, fecha: 4, teamId: 'VERDE', createdAt: new Date('2026-08-13').toISOString() }, // LUIS SOLANO (VERDE)
  { id: 'g4-5', playerId: 417, fecha: 4, teamId: 'NEGRO', createdAt: new Date('2026-08-13').toISOString() }, // RIGOBERTO LOZANO (NEGRO)

  // AMARILLO (1) vs RAYADO (6)
  { id: 'g4-6', playerId: 451, fecha: 4, teamId: 'AMARILLO', createdAt: new Date('2026-08-13').toISOString() }, // YAMIR PINEDA (AMARILLO)
  { id: 'g4-7', playerId: 434, fecha: 4, teamId: 'RAYADO', createdAt: new Date('2026-08-13').toISOString() }, // ALVARO BETIN (RAYADO)
  { id: 'g4-8', playerId: 436, fecha: 4, teamId: 'RAYADO', createdAt: new Date('2026-08-13').toISOString() }, // WALTER GOEZ (RAYADO - Gol 1)
  { id: 'g4-9', playerId: 436, fecha: 4, teamId: 'RAYADO', createdAt: new Date('2026-08-13').toISOString() }, // WALTER GOEZ (RAYADO - Gol 2)
  { id: 'g4-10', playerId: 433, fecha: 4, teamId: 'RAYADO', createdAt: new Date('2026-08-13').toISOString() }, // DAMIAN MORENO (RAYADO - Gol 1)
  { id: 'g4-11', playerId: 433, fecha: 4, teamId: 'RAYADO', createdAt: new Date('2026-08-13').toISOString() }, // DAMIAN MORENO (RAYADO - Gol 2)
  { id: 'g4-12', playerId: 433, fecha: 4, teamId: 'RAYADO', createdAt: new Date('2026-08-13').toISOString() }, // DAMIAN MORENO (RAYADO - Gol 3)

  // AZUL (4) vs NARANJA (1)
  { id: 'g4-13', playerId: 404, fecha: 4, teamId: 'AZUL', createdAt: new Date('2026-08-13').toISOString() }, // ALBERT MONTERROZA (AZUL - Gol 1)
  { id: 'g4-14', playerId: 404, fecha: 4, teamId: 'AZUL', createdAt: new Date('2026-08-13').toISOString() }, // ALBERT MONTERROZA (AZUL - Gol 2)
  { id: 'g4-15', playerId: 404, fecha: 4, teamId: 'AZUL', createdAt: new Date('2026-08-13').toISOString() }, // ALBERT MONTERROZA (AZUL - Gol 3)
  { id: 'g4-16', playerId: 406, fecha: 4, teamId: 'AZUL', createdAt: new Date('2026-08-13').toISOString() }, // LEONARDO CASTILLO (AZUL)
  { id: 'g4-17', playerId: 425, fecha: 4, teamId: 'NARANJA', createdAt: new Date('2026-08-13').toISOString() }, // DIEGO LOPEZ (NARANJA)

  // Fecha 5 (18 de Agosto)
  // AZUL (3) vs VERDE (2)
  { id: 'g5-1', playerId: 404, fecha: 5, teamId: 'AZUL', createdAt: new Date('2026-08-18').toISOString() }, // ALBERT MONTERROZA (AZUL - Gol 1)
  { id: 'g5-2', playerId: 404, fecha: 5, teamId: 'AZUL', createdAt: new Date('2026-08-18').toISOString() }, // ALBERT MONTERROZA (AZUL - Gol 2)
  { id: 'g5-3', playerId: 404, fecha: 5, teamId: 'AZUL', createdAt: new Date('2026-08-18').toISOString() }, // ALBERT MONTERROZA (AZUL - Gol 3)
  { id: 'g5-18', playerId: 410, fecha: 5, teamId: 'VERDE', createdAt: new Date('2026-08-18').toISOString() }, // MARCOS FIGUEROA (VERDE)
  { id: 'g5-19', playerId: 412, fecha: 5, teamId: 'VERDE', createdAt: new Date('2026-08-18').toISOString() }, // JAVIER MELGAREJO (VERDE)

  // ROJO (2) vs AMARILLO (1)
  { id: 'g5-4', playerId: 445, fecha: 5, teamId: 'ROJO', createdAt: new Date('2026-08-18').toISOString() }, // ROBERTO PERTUZ (ROJO - Gol 1)
  { id: 'g5-5', playerId: 445, fecha: 5, teamId: 'ROJO', createdAt: new Date('2026-08-18').toISOString() }, // ROBERTO PERTUZ (ROJO - Gol 2)
  { id: 'g5-6', playerId: 451, fecha: 5, teamId: 'AMARILLO', createdAt: new Date('2026-08-18').toISOString() }, // YAMIR PINEDA (AMARILLO)

  // NEGRO (5) vs NARANJA (4)
  { id: 'g5-7', playerId: 420, fecha: 5, teamId: 'NEGRO', createdAt: new Date('2026-08-18').toISOString() }, // RUSBELL VILLALBA (NEGRO - Gol 1)
  { id: 'g5-8', playerId: 420, fecha: 5, teamId: 'NEGRO', createdAt: new Date('2026-08-18').toISOString() }, // RUSBELL VILLALBA (NEGRO - Gol 2)
  { id: 'g5-9', playerId: 420, fecha: 5, teamId: 'NEGRO', createdAt: new Date('2026-08-18').toISOString() }, // RUSBELL VILLALBA (NEGRO - Gol 3)
  { id: 'g5-10', playerId: 423, fecha: 5, teamId: 'NEGRO', createdAt: new Date('2026-08-18').toISOString() }, // HUGO MERCADO (NEGRO)
  { id: 'g5-11', playerId: 421, fecha: 5, teamId: 'NEGRO', createdAt: new Date('2026-08-18').toISOString() }, // JHON CUARTAS (NEGRO)
  { id: 'g5-12', playerId: 426, fecha: 5, teamId: 'NARANJA', createdAt: new Date('2026-08-18').toISOString() }, // CARLOS FIGUEROA (NARANJA)
  { id: 'g5-13', playerId: 429, fecha: 5, teamId: 'NARANJA', createdAt: new Date('2026-08-18').toISOString() }, // JORGE ORREGO (NARANJA - Gol 1)
  { id: 'g5-14', playerId: 429, fecha: 5, teamId: 'NARANJA', createdAt: new Date('2026-08-18').toISOString() }, // JORGE ORREGO (NARANJA - Gol 2)
  { id: 'g5-20', playerId: 430, fecha: 5, teamId: 'NARANJA', createdAt: new Date('2026-08-18').toISOString() }, // ALBEIRO OJEDA (NARANJA)

  // RAYADO (3) vs BLANCO (0)
  { id: 'g5-15', playerId: 437, fecha: 5, teamId: 'RAYADO', createdAt: new Date('2026-08-18').toISOString() }, // MARIO VELAZCO (RAYADO - Gol 1)
  { id: 'g5-16', playerId: 437, fecha: 5, teamId: 'RAYADO', createdAt: new Date('2026-08-18').toISOString() }, // MARIO VELAZCO (RAYADO - Gol 2)
  { id: 'g5-17', playerId: 436, fecha: 5, teamId: 'RAYADO', createdAt: new Date('2026-08-18').toISOString() }, // WALTER GOEZ (RAYADO)

  // Fecha 6 (20 de Agosto)
  // NARANJA (1) vs AMARILLO (1)
  { id: 'g6-1', playerId: 429, fecha: 6, teamId: 'NARANJA', createdAt: new Date('2026-08-20').toISOString() }, // JORGE ORREGO (NARANJA)
  { id: 'g6-2', playerId: 452, fecha: 6, teamId: 'AMARILLO', createdAt: new Date('2026-08-20').toISOString() }, // PEDRO DE LEON (AMARILLO)
  // AZUL (4) vs RAYADO (1)
  { id: 'g6-3', playerId: 404, fecha: 6, teamId: 'AZUL', createdAt: new Date('2026-08-20').toISOString() }, // ALBERT MONTERROZA (AZUL - Gol 1)
  { id: 'g6-4', playerId: 401, fecha: 6, teamId: 'AZUL', createdAt: new Date('2026-08-20').toISOString() }, // ALBERTO OSORIO (AZUL)
  { id: 'g6-5', playerId: 404, fecha: 6, teamId: 'AZUL', createdAt: new Date('2026-08-20').toISOString() }, // ALBERT MONTERROZA (AZUL - Gol 2)
  { id: 'g6-6', playerId: 405, fecha: 6, teamId: 'AZUL', createdAt: new Date('2026-08-20').toISOString() }, // ALBEIRO BUELVAS (AZUL)
  { id: 'g6-7', playerId: 435, fecha: 6, teamId: 'RAYADO', createdAt: new Date('2026-08-20').toISOString() }, // MARIO GUERRA (RAYADO)
  // VERDE (1) vs BLANCO (2)
  { id: 'g6-8', playerId: 409, fecha: 6, teamId: 'VERDE', createdAt: new Date('2026-08-20').toISOString() }, // ANDY ACEVEDO (VERDE)
  { id: 'g6-9', playerId: 459, fecha: 6, teamId: 'BLANCO', createdAt: new Date('2026-08-20').toISOString() }, // JOSE FIGUEROA (BLANCO)
  { id: 'g6-10', playerId: 461, fecha: 6, teamId: 'BLANCO', createdAt: new Date('2026-08-20').toISOString() }, // EVER VILLALBA (BLANCO)
  // NEGRO (1) vs ROJO (3)
  { id: 'g6-11', playerId: 420, fecha: 6, teamId: 'NEGRO', createdAt: new Date('2026-08-20').toISOString() }, // RUSBELL VILLALBA (NEGRO)
  { id: 'g6-12', playerId: 442, fecha: 6, teamId: 'ROJO', createdAt: new Date('2026-08-20').toISOString() }, // MAURICIO DIAZ (ROJO)
  { id: 'g6-13', playerId: 445, fecha: 6, teamId: 'ROJO', createdAt: new Date('2026-08-20').toISOString() }, // ROBERTO PERTUZ (ROJO - Gol 1)
  { id: 'g6-14', playerId: 445, fecha: 6, teamId: 'ROJO', createdAt: new Date('2026-08-20').toISOString() }, // ROBERTO PERTUZ (ROJO - Gol 2)

  // Fecha 7 (25 de Agosto)
  // NEGRO (1) vs RAYADO (3)
  { id: 'g7-1', playerId: 417, fecha: 7, teamId: 'NEGRO', createdAt: new Date('2026-08-25').toISOString() }, // RIGOBERTO LOZANO (NEGRO)
  { id: 'g7-2', playerId: 436, fecha: 7, teamId: 'RAYADO', createdAt: new Date('2026-08-25').toISOString() }, // WALTER GOEZ (RAYADO - Gol 1)
  { id: 'g7-3', playerId: 437, fecha: 7, teamId: 'RAYADO', createdAt: new Date('2026-08-25').toISOString() }, // MARIO VELASCO (RAYADO)
  { id: 'g7-4', playerId: 436, fecha: 7, teamId: 'RAYADO', createdAt: new Date('2026-08-25').toISOString() }, // WALTER GOEZ (RAYADO - Gol 2)

  // VERDE (1) vs AMARILLO (1)
  { id: 'g7-5', playerId: 412, fecha: 7, teamId: 'VERDE', createdAt: new Date('2026-08-25').toISOString() }, // JAVIER MELGAREJO (VERDE)
  { id: 'g7-6', playerId: 451, fecha: 7, teamId: 'AMARILLO', createdAt: new Date('2026-08-25').toISOString() }, // YAMIR PINEDA (AMARILLO)

  // AZUL (3) vs ROJO (2)
  { id: 'g7-7', playerId: 401, fecha: 7, teamId: 'AZUL', createdAt: new Date('2026-08-26').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 1)
  { id: 'g7-8', playerId: 401, fecha: 7, teamId: 'AZUL', createdAt: new Date('2026-08-26').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 2)
  { id: 'g7-9', playerId: 404, fecha: 7, teamId: 'AZUL', createdAt: new Date('2026-08-26').toISOString() }, // ALBERT MONTERROZA (AZUL)
  { id: 'g7-10', playerId: 446, fecha: 7, teamId: 'ROJO', createdAt: new Date('2026-08-26').toISOString() }, // GUSTAVO FERNANDEZ (ROJO - Gol 1)
  { id: 'g7-11', playerId: 446, fecha: 7, teamId: 'ROJO', createdAt: new Date('2026-08-26').toISOString() }, // GUSTAVO FERNANDEZ (ROJO - Gol 2)

  // NARANJA (0) vs BLANCO (1)
  { id: 'g7-12', playerId: 459, fecha: 7, teamId: 'BLANCO', createdAt: new Date('2026-08-26').toISOString() }, // JOSE FIGUEROA (BLANCO)

  // Fecha 8 (27 de Agosto)
  // BLANCO (0) vs NARANJA (2)
  { id: 'g8-6', playerId: 425, fecha: 8, teamId: 'NARANJA', createdAt: new Date('2026-08-27').toISOString() }, // DIEGO LOPEZ (NARANJA)
  { id: 'g8-7', playerId: 426, fecha: 8, teamId: 'NARANJA', createdAt: new Date('2026-08-27').toISOString() }, // CARLOS FIGUEROA (NARANJA)

  // AZUL (2) vs AMARILLO (3)
  { id: 'g8-1', playerId: 451, fecha: 8, teamId: 'AMARILLO', createdAt: new Date('2026-08-27').toISOString() }, // YAMIR PINEDA (AMARILLO - Gol 1)
  { id: 'g8-2', playerId: 451, fecha: 8, teamId: 'AMARILLO', createdAt: new Date('2026-08-27').toISOString() }, // YAMIR PINEDA (AMARILLO - Gol 2)
  { id: 'g8-3', playerId: 451, fecha: 8, teamId: 'AMARILLO', createdAt: new Date('2026-08-27').toISOString() }, // YAMIR PINEDA (AMARILLO - Gol 3)
  { id: 'g8-4', playerId: 401, fecha: 8, teamId: 'AZUL', createdAt: new Date('2026-08-27').toISOString() }, // ALBERTO OSORIO (AZUL)
  { id: 'g8-5', playerId: 404, fecha: 8, teamId: 'AZUL', createdAt: new Date('2026-08-27').toISOString() }, // ALBERT MONTERROZA (AZUL)

  // NEGRO (1) vs RAYADO (0)
  { id: 'g8-9', playerId: 421, fecha: 8, teamId: 'NEGRO', createdAt: new Date('2026-08-27').toISOString() }, // JHON CUARTAS (NEGRO)

  // ROJO (0) vs VERDE (1)
  { id: 'g8-8', playerId: 411, fecha: 8, teamId: 'VERDE', createdAt: new Date('2026-08-27').toISOString() }, // LUIS PACHECO (VERDE)

  // Fecha 9 (1 de Septiembre)
  // AMARILLO (4) vs NEGRO (2)
  { id: 'g9-1', playerId: 449, fecha: 9, teamId: 'AMARILLO', createdAt: new Date('2026-09-01').toISOString() }, // ALEJANDRO ESCAMILLA (AMARILLO - Gol 1)
  { id: 'g9-2', playerId: 449, fecha: 9, teamId: 'AMARILLO', createdAt: new Date('2026-09-01').toISOString() }, // ALEJANDRO ESCAMILLA (AMARILLO - Gol 2)
  { id: 'g9-3', playerId: 452, fecha: 9, teamId: 'AMARILLO', createdAt: new Date('2026-09-01').toISOString() }, // PEDRO DE LEON (AMARILLO)
  { id: 'g9-4', playerId: 451, fecha: 9, teamId: 'AMARILLO', createdAt: new Date('2026-09-01').toISOString() }, // YAMIR PINEDA (AMARILLO)
  { id: 'g9-5', playerId: 419, fecha: 9, teamId: 'NEGRO', createdAt: new Date('2026-09-01').toISOString() }, // NEL MARTINEZ (NEGRO)
  { id: 'g9-6', playerId: 420, fecha: 9, teamId: 'NEGRO', createdAt: new Date('2026-09-01').toISOString() }, // RUSBELL VILLALBA (NEGRO)

  // BLANCO (1) vs ROJO (1)
  { id: 'g9-7', playerId: 445, fecha: 9, teamId: 'ROJO', createdAt: new Date('2026-09-01').toISOString() }, // ROBERTO PERTUZ (ROJO)
  { id: 'g9-8', playerId: 463, fecha: 9, teamId: 'BLANCO', createdAt: new Date('2026-09-01').toISOString() }, // IVAN DIAZ (BLANCO)

  // VERDE (2) vs RAYADO (2)
  { id: 'g9-9', playerId: 437, fecha: 9, teamId: 'RAYADO', createdAt: new Date('2026-09-01').toISOString() }, // MARIO VELASCO (RAYADO)
  { id: 'g9-10', playerId: 433, fecha: 9, teamId: 'RAYADO', createdAt: new Date('2026-09-01').toISOString() }, // DAMIAN MORENO (RAYADO)
  { id: 'g9-11', playerId: 409, fecha: 9, teamId: 'VERDE', createdAt: new Date('2026-09-01').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 1)
  { id: 'g9-12', playerId: 409, fecha: 9, teamId: 'VERDE', createdAt: new Date('2026-09-01').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 2)

  // AZUL (1) vs NARANJA (1)
  { id: 'g9-13', playerId: 403, fecha: 9, teamId: 'AZUL', createdAt: new Date('2026-09-01').toISOString() }, // OSCAR PACHECO (AZUL)
  { id: 'g9-14', playerId: 427, fecha: 9, teamId: 'NARANJA', createdAt: new Date('2026-09-01').toISOString() }, // JORGE LOZANO (NARANJA)

  // Fecha 10 (3 de Septiembre)
  // NARANJA (0) vs VERDE (7)
  { id: 'g10-1', playerId: 409, fecha: 10, teamId: 'VERDE', createdAt: new Date('2026-09-03').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 1)
  { id: 'g10-2', playerId: 409, fecha: 10, teamId: 'VERDE', createdAt: new Date('2026-09-03').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 2)
  { id: 'g10-3', playerId: 409, fecha: 10, teamId: 'VERDE', createdAt: new Date('2026-09-03').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 3)
  { id: 'g10-4', playerId: 414, fecha: 10, teamId: 'VERDE', createdAt: new Date('2026-09-03').toISOString() }, // LUIS SOLANO (VERDE - Gol 1)
  { id: 'g10-5', playerId: 414, fecha: 10, teamId: 'VERDE', createdAt: new Date('2026-09-03').toISOString() }, // LUIS SOLANO (VERDE - Gol 2)
  { id: 'g10-6', playerId: 411, fecha: 10, teamId: 'VERDE', createdAt: new Date('2026-09-03').toISOString() }, // LUIS PACHECO (VERDE)
  { id: 'g10-7', playerId: 410, fecha: 10, teamId: 'VERDE', createdAt: new Date('2026-09-03').toISOString() }, // MARCOS FIGUEROA (VERDE)

  // BLANCO (1) vs AMARILLO (0)
  { id: 'g10-8', playerId: 461, fecha: 10, teamId: 'BLANCO', createdAt: new Date('2026-09-03').toISOString() }, // EVER VILLALBA (BLANCO)

  // ROJO (5) vs NEGRO (1)
  { id: 'g10-9', playerId: 445, fecha: 10, teamId: 'ROJO', createdAt: new Date('2026-09-03').toISOString() }, // ROBERTO PERTUZ (ROJO - Gol 1)
  { id: 'g10-10', playerId: 442, fecha: 10, teamId: 'ROJO', createdAt: new Date('2026-09-03').toISOString() }, // MAURICIO DIAZ (ROJO)
  { id: 'g10-11', playerId: 447, fecha: 10, teamId: 'ROJO', createdAt: new Date('2026-09-03').toISOString() }, // ANTONIO ORTEGA (ROJO)
  { id: 'g10-12', playerId: 445, fecha: 10, teamId: 'ROJO', createdAt: new Date('2026-09-03').toISOString() }, // ROBERTO PERTUZ (ROJO - Gol 2)
  { id: 'g10-13', playerId: 443, fecha: 10, teamId: 'ROJO', createdAt: new Date('2026-09-03').toISOString() }, // URIEL ZAMBRANO (ROJO)
  { id: 'g10-14', playerId: 418, fecha: 10, teamId: 'NEGRO', createdAt: new Date('2026-09-03').toISOString() }, // JORGE ACEVEDO (NEGRO)

  // Fecha 12 (10 de Septiembre)
  // NEGRO (1) vs NARANJA (3) (1 gol de Naranja recortado en la foto)
  { id: 'g12-1', playerId: 417, fecha: 12, teamId: 'NEGRO', createdAt: new Date('2026-09-10').toISOString() }, // RIGOBERTO LOZANO (NEGRO)
  { id: 'g12-2', playerId: 429, fecha: 12, teamId: 'NARANJA', createdAt: new Date('2026-09-10').toISOString() }, // JORGE ORREGO (NARANJA - Gol 1)
  { id: 'g12-3', playerId: 429, fecha: 12, teamId: 'NARANJA', createdAt: new Date('2026-09-10').toISOString() }, // JORGE ORREGO (NARANJA - Gol 2)
  // AMARILLO (2) vs ROJO (2) (goles de Amarillo recortados en la foto)
  { id: 'g12-4', playerId: 445, fecha: 12, teamId: 'ROJO', createdAt: new Date('2026-09-10').toISOString() }, // ROBERTO PERTUZ (ROJO)
  { id: 'g12-5', playerId: 447, fecha: 12, teamId: 'ROJO', createdAt: new Date('2026-09-10').toISOString() }, // ANTONIO ORTEGA (ROJO)

  // Fecha 13 (15 de Septiembre)
  // BLANCO (2) vs NEGRO (1)
  { id: 'g13-1', playerId: 459, fecha: 13, teamId: 'BLANCO', createdAt: new Date('2026-09-15').toISOString() }, // JOSE FIGUEROA (BLANCO)
  { id: 'g13-2', playerId: 460, fecha: 13, teamId: 'BLANCO', createdAt: new Date('2026-09-15').toISOString() }, // JUAN ALVAREZ (BLANCO)
  { id: 'g13-3', playerId: 417, fecha: 13, teamId: 'NEGRO', createdAt: new Date('2026-09-15').toISOString() }, // RIGOBERTO LOZANO (NEGRO)
  // ROJO (1) vs AZUL (2)
  { id: 'g13-4', playerId: 446, fecha: 13, teamId: 'ROJO', createdAt: new Date('2026-09-15').toISOString() }, // GUSTAVO FERNANDEZ (ROJO)
  { id: 'g13-5', playerId: 404, fecha: 13, teamId: 'AZUL', createdAt: new Date('2026-09-15').toISOString() }, // ALBERT MONTERROZA (AZUL - Gol 1)
  { id: 'g13-6', playerId: 404, fecha: 13, teamId: 'AZUL', createdAt: new Date('2026-09-15').toISOString() }, // ALBERT MONTERROZA (AZUL - Gol 2)
  // AMARILLO (1) vs VERDE (2)
  { id: 'g13-7', playerId: 450, fecha: 13, teamId: 'AMARILLO', createdAt: new Date('2026-09-15').toISOString() }, // EDWIN TEJADA (AMARILLO)
  { id: 'g13-8', playerId: 409, fecha: 13, teamId: 'VERDE', createdAt: new Date('2026-09-15').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 1)
  { id: 'g13-9', playerId: 409, fecha: 13, teamId: 'VERDE', createdAt: new Date('2026-09-15').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 2)
  // RAYADO (3) vs NARANJA (0)
  { id: 'g13-10', playerId: 433, fecha: 13, teamId: 'RAYADO', createdAt: new Date('2026-09-19').toISOString() }, // DAMIAN MORENO (RAYADO)
  { id: 'g13-11', playerId: 435, fecha: 13, teamId: 'RAYADO', createdAt: new Date('2026-09-19').toISOString() }, // MARIO GUERRA (RAYADO - Gol 1)
  { id: 'g13-12', playerId: 435, fecha: 13, teamId: 'RAYADO', createdAt: new Date('2026-09-19').toISOString() }, // MARIO GUERRA (RAYADO - Gol 2)

  // Fecha 14 (17 de Septiembre)
  // AMARILLO (0) vs NARANJA (1)
  { id: 'g14-1', playerId: 427, fecha: 14, teamId: 'NARANJA', createdAt: new Date('2026-09-17').toISOString() }, // JORGE LOZANO (NARANJA)
  // NEGRO (2) vs AZUL (4)
  { id: 'g14-2', playerId: 418, fecha: 14, teamId: 'NEGRO', createdAt: new Date('2026-09-17').toISOString() }, // JORGE ACEVEDO (NEGRO)
  { id: 'g14-3', playerId: 467, fecha: 14, teamId: 'NEGRO', createdAt: new Date('2026-09-17').toISOString() }, // JHON ARROYO (NEGRO)
  { id: 'g14-4', playerId: 403, fecha: 14, teamId: 'AZUL', createdAt: new Date('2026-09-17').toISOString() }, // OSCAR PACHECO (AZUL - Gol 1)
  { id: 'g14-5', playerId: 403, fecha: 14, teamId: 'AZUL', createdAt: new Date('2026-09-17').toISOString() }, // OSCAR PACHECO (AZUL - Gol 2)
  { id: 'g14-6', playerId: 404, fecha: 14, teamId: 'AZUL', createdAt: new Date('2026-09-17').toISOString() }, // ALBERT MONTERROZA (AZUL - Gol 1)
  { id: 'g14-7', playerId: 404, fecha: 14, teamId: 'AZUL', createdAt: new Date('2026-09-17').toISOString() }, // ALBERT MONTERROZA (AZUL - Gol 2)
  // BLANCO (1) vs VERDE (1)
  { id: 'g14-8', playerId: 457, fecha: 14, teamId: 'BLANCO', createdAt: new Date('2026-09-17').toISOString() }, // DONALDO MORALES (BLANCO)
  { id: 'g14-9', playerId: 409, fecha: 14, teamId: 'VERDE', createdAt: new Date('2026-09-17').toISOString() }, // ANDY ACEVEDO (VERDE)
  // RAYADO (5) vs ROJO (1)
  { id: 'g14-10', playerId: 433, fecha: 14, teamId: 'RAYADO', createdAt: new Date('2026-09-17').toISOString() }, // DAMIAN MORENO (RAYADO)
  { id: 'g14-11', playerId: 434, fecha: 14, teamId: 'RAYADO', createdAt: new Date('2026-09-17').toISOString() }, // ALVARO BETIN (RAYADO - Gol 1)
  { id: 'g14-12', playerId: 434, fecha: 14, teamId: 'RAYADO', createdAt: new Date('2026-09-17').toISOString() }, // ALVARO BETIN (RAYADO - Gol 2)
  { id: 'g14-13', playerId: 436, fecha: 14, teamId: 'RAYADO', createdAt: new Date('2026-09-17').toISOString() }, // WALTER GOEZ (RAYADO - Gol 1)
  { id: 'g14-14', playerId: 436, fecha: 14, teamId: 'RAYADO', createdAt: new Date('2026-09-17').toISOString() }, // WALTER GOEZ (RAYADO - Gol 2)
  { id: 'g14-15', playerId: 441, fecha: 14, teamId: 'ROJO', createdAt: new Date('2026-09-17').toISOString() }, // JOSE HOYOS (ROJO)

  // Fecha 15 (22 de Septiembre)
  // RAYADO (0) vs AMARILLO (2)
  { id: 'g15-1', playerId: 449, fecha: 15, teamId: 'AMARILLO', createdAt: new Date('2026-09-22').toISOString() }, // ALEJANDRO ESCAMILLA (AMARILLO)
  { id: 'g15-2', playerId: 452, fecha: 15, teamId: 'AMARILLO', createdAt: new Date('2026-09-22').toISOString() }, // PEDRO DE LEON (AMARILLO)
  // BLANCO (1) vs VERDE (3)
  { id: 'g15-3', playerId: 457, fecha: 15, teamId: 'BLANCO', createdAt: new Date('2026-09-22').toISOString() }, // DONALDO MORALES (BLANCO)
  { id: 'g15-4', playerId: 409, fecha: 15, teamId: 'VERDE', createdAt: new Date('2026-09-22').toISOString() }, // ANDY ACEVEDO (VERDE)
  { id: 'g15-5', playerId: 410, fecha: 15, teamId: 'VERDE', createdAt: new Date('2026-09-22').toISOString() }, // MARCOS FIGUEROA (VERDE)
  { id: 'g15-6', playerId: 414, fecha: 15, teamId: 'VERDE', createdAt: new Date('2026-09-22').toISOString() }, // LUIS SOLANO (VERDE)
  // ROJO (1) vs AZUL (1)
  { id: 'g15-7', playerId: 445, fecha: 15, teamId: 'ROJO', createdAt: new Date('2026-09-22').toISOString() }, // ROBERTO PERTUZ (ROJO)
  { id: 'g15-8', playerId: 403, fecha: 15, teamId: 'AZUL', createdAt: new Date('2026-09-22').toISOString() }, // OSCAR PACHECO (AZUL)
  // NEGRO (1) vs NARANJA (2)
  { id: 'g15-9', playerId: 418, fecha: 15, teamId: 'NEGRO', createdAt: new Date('2026-09-22').toISOString() }, // JORGE ACEVEDO (NEGRO)
  { id: 'g15-10', playerId: 425, fecha: 15, teamId: 'NARANJA', createdAt: new Date('2026-09-22').toISOString() }, // DIEGO LOPEZ (NARANJA)
  { id: 'g15-11', playerId: 469, fecha: 15, teamId: 'NARANJA', createdAt: new Date('2026-09-22').toISOString() }, // LEDER RUIZ (NARANJA)

  // Fecha 16 (24 de Septiembre)
  // BLANCO (1) vs NARANJA (4)
  { id: 'g16-1', playerId: 459, fecha: 16, teamId: 'BLANCO', createdAt: new Date('2026-09-24').toISOString() }, // JOSE FIGUEROA (BLANCO)
  { id: 'g16-2', playerId: 425, fecha: 16, teamId: 'NARANJA', createdAt: new Date('2026-09-24').toISOString() }, // DIEGO LOPEZ (NARANJA - Gol 1)
  { id: 'g16-3', playerId: 425, fecha: 16, teamId: 'NARANJA', createdAt: new Date('2026-09-24').toISOString() }, // DIEGO LOPEZ (NARANJA - Gol 2)
  { id: 'g16-4', playerId: 427, fecha: 16, teamId: 'NARANJA', createdAt: new Date('2026-09-24').toISOString() }, // JORGE LOZANO (NARANJA - Gol 1)
  { id: 'g16-5', playerId: 427, fecha: 16, teamId: 'NARANJA', createdAt: new Date('2026-09-24').toISOString() }, // JORGE LOZANO (NARANJA - Gol 2)
  // AMARILLO (2) vs AZUL (1)
  { id: 'g16-6', playerId: 449, fecha: 16, teamId: 'AMARILLO', createdAt: new Date('2026-09-24').toISOString() }, // ALEJANDRO ESCAMILLA (AMARILLO)
  { id: 'g16-7', playerId: 450, fecha: 16, teamId: 'AMARILLO', createdAt: new Date('2026-09-24').toISOString() }, // EDWIN TEJADA (AMARILLO)
  { id: 'g16-8', playerId: 401, fecha: 16, teamId: 'AZUL', createdAt: new Date('2026-09-24').toISOString() }, // ALBERTO OSORIO (AZUL)
  // RAYADO (5) vs ROJO (2)
  { id: 'g16-9', playerId: 434, fecha: 16, teamId: 'RAYADO', createdAt: new Date('2026-09-24').toISOString() }, // ALVARO BETIN (RAYADO - Gol 1)
  { id: 'g16-10', playerId: 434, fecha: 16, teamId: 'RAYADO', createdAt: new Date('2026-09-24').toISOString() }, // ALVARO BETIN (RAYADO - Gol 2)
  { id: 'g16-11', playerId: 436, fecha: 16, teamId: 'RAYADO', createdAt: new Date('2026-09-24').toISOString() }, // WALTER GOEZ (RAYADO - Gol 1)
  { id: 'g16-12', playerId: 436, fecha: 16, teamId: 'RAYADO', createdAt: new Date('2026-09-24').toISOString() }, // WALTER GOEZ (RAYADO - Gol 2)
  { id: 'g16-13', playerId: 437, fecha: 16, teamId: 'RAYADO', createdAt: new Date('2026-09-24').toISOString() }, // MARIO VELASCO (RAYADO)
  { id: 'g16-14', playerId: 446, fecha: 16, teamId: 'ROJO', createdAt: new Date('2026-09-24').toISOString() }, // GUSTAVO FERNANDEZ (ROJO - Gol 1)
  { id: 'g16-15', playerId: 446, fecha: 16, teamId: 'ROJO', createdAt: new Date('2026-09-24').toISOString() }, // GUSTAVO FERNANDEZ (ROJO - Gol 2)

  // Fecha 17 (29 de Septiembre)
  // BLANCO (1) vs NEGRO (2)
  { id: 'g17-1', playerId: 461, fecha: 17, teamId: 'BLANCO', createdAt: new Date('2026-09-29').toISOString() }, // EVER VILLALBA (BLANCO)
  { id: 'g17-2', playerId: 418, fecha: 17, teamId: 'NEGRO', createdAt: new Date('2026-09-29').toISOString() }, // JORGE ACEVEDO (NEGRO)
  { id: 'g17-3', playerId: 423, fecha: 17, teamId: 'NEGRO', createdAt: new Date('2026-09-29').toISOString() }, // HUGO MERCADO (NEGRO)
  // RAYADO (6) vs AZUL (3)
  { id: 'g17-4', playerId: 433, fecha: 17, teamId: 'RAYADO', createdAt: new Date('2026-09-29').toISOString() }, // DAMIAN MORENO (RAYADO)
  { id: 'g17-5', playerId: 434, fecha: 17, teamId: 'RAYADO', createdAt: new Date('2026-09-29').toISOString() }, // ALVARO BETIN (RAYADO)
  { id: 'g17-6', playerId: 435, fecha: 17, teamId: 'RAYADO', createdAt: new Date('2026-09-29').toISOString() }, // MARIO GUERRA (RAYADO - Gol 1)
  { id: 'g17-7', playerId: 435, fecha: 17, teamId: 'RAYADO', createdAt: new Date('2026-09-29').toISOString() }, // MARIO GUERRA (RAYADO - Gol 2)
  { id: 'g17-8', playerId: 436, fecha: 17, teamId: 'RAYADO', createdAt: new Date('2026-09-29').toISOString() }, // WALTER GOEZ (RAYADO - Gol 1)
  { id: 'g17-9', playerId: 436, fecha: 17, teamId: 'RAYADO', createdAt: new Date('2026-09-29').toISOString() }, // WALTER GOEZ (RAYADO - Gol 2)
  { id: 'g17-10', playerId: 401, fecha: 17, teamId: 'AZUL', createdAt: new Date('2026-09-29').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 1)
  { id: 'g17-11', playerId: 401, fecha: 17, teamId: 'AZUL', createdAt: new Date('2026-09-29').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 2)
  { id: 'g17-12', playerId: 408, fecha: 17, teamId: 'AZUL', createdAt: new Date('2026-09-29').toISOString() }, // DOUGLAS COAVAS (AZUL)
  // AMARILLO (1) vs ROJO (1)
  { id: 'g17-13', playerId: 451, fecha: 17, teamId: 'AMARILLO', createdAt: new Date('2026-09-29').toISOString() }, // YAMIR PINEDA (AMARILLO)
  { id: 'g17-14', playerId: 442, fecha: 17, teamId: 'ROJO', createdAt: new Date('2026-09-29').toISOString() }, // MAURICIO DIAZ (ROJO)
  // VERDE (2) vs NARANJA (0)
  { id: 'g17-15', playerId: 409, fecha: 17, teamId: 'VERDE', createdAt: new Date('2026-09-29').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 1)
  { id: 'g17-16', playerId: 409, fecha: 17, teamId: 'VERDE', createdAt: new Date('2026-09-29').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 2)

  // Fecha 18 (1 de Octubre)
  // RAYADO (2) vs BLANCO (0)
  { id: 'g18-9', playerId: 435, fecha: 18, teamId: 'RAYADO', createdAt: new Date('2026-10-01').toISOString() }, // MARIO GUERRA (RAYADO)
  { id: 'g18-10', playerId: 436, fecha: 18, teamId: 'RAYADO', createdAt: new Date('2026-10-01').toISOString() }, // WALTER GOEZ (RAYADO)
  // VERDE (1) vs AZUL (0)
  { id: 'g18-1', playerId: 409, fecha: 18, teamId: 'VERDE', createdAt: new Date('2026-10-01').toISOString() }, // ANDY ACEVEDO (VERDE)
  // AMARILLO (0) vs NARANJA (2)
  { id: 'g18-2', playerId: 469, fecha: 18, teamId: 'NARANJA', createdAt: new Date('2026-10-01').toISOString() }, // LEDER RUIZ (NARANJA)
  { id: 'g18-3', playerId: 427, fecha: 18, teamId: 'NARANJA', createdAt: new Date('2026-10-01').toISOString() }, // JORGE LOZANO (NARANJA)
  // ROJO (3) vs NEGRO (2)
  { id: 'g18-4', playerId: 442, fecha: 18, teamId: 'ROJO', createdAt: new Date('2026-10-01').toISOString() }, // MAURICIO DIAZ (ROJO)
  { id: 'g18-5', playerId: 443, fecha: 18, teamId: 'ROJO', createdAt: new Date('2026-10-01').toISOString() }, // URIEL ZAMBRANO (ROJO)
  { id: 'g18-6', playerId: 447, fecha: 18, teamId: 'ROJO', createdAt: new Date('2026-10-01').toISOString() }, // ANTONIO ORTEGA (ROJO)
  { id: 'g18-7', playerId: 417, fecha: 18, teamId: 'NEGRO', createdAt: new Date('2026-10-01').toISOString() }, // RIGOBERTO LOZANO (NEGRO)
  { id: 'g18-8', playerId: 419, fecha: 18, teamId: 'NEGRO', createdAt: new Date('2026-10-01').toISOString() }, // NEL MARTINEZ (NEGRO)

  // Fecha 19 (6 de Octubre)
  // AZUL (5) vs NEGRO (0)
  { id: 'g19-1', playerId: 401, fecha: 19, teamId: 'AZUL', createdAt: new Date('2026-10-06').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 1)
  { id: 'g19-2', playerId: 401, fecha: 19, teamId: 'AZUL', createdAt: new Date('2026-10-06').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 2)
  { id: 'g19-3', playerId: 401, fecha: 19, teamId: 'AZUL', createdAt: new Date('2026-10-06').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 3)
  { id: 'g19-4', playerId: 402, fecha: 19, teamId: 'AZUL', createdAt: new Date('2026-10-06').toISOString() }, // ANIBAL ROMERO (AZUL)
  { id: 'g19-5', playerId: 403, fecha: 19, teamId: 'AZUL', createdAt: new Date('2026-10-06').toISOString() }, // OSCAR PACHECO (AZUL)
  // AMARILLO (4) vs BLANCO (0)
  { id: 'g19-6', playerId: 451, fecha: 19, teamId: 'AMARILLO', createdAt: new Date('2026-10-06').toISOString() }, // YAMIR PINEDA (AMARILLO - Gol 1)
  { id: 'g19-7', playerId: 451, fecha: 19, teamId: 'AMARILLO', createdAt: new Date('2026-10-06').toISOString() }, // YAMIR PINEDA (AMARILLO - Gol 2)
  { id: 'g19-8', playerId: 452, fecha: 19, teamId: 'AMARILLO', createdAt: new Date('2026-10-06').toISOString() }, // PEDRO DE LEON (AMARILLO)
  { id: 'g19-9', playerId: 453, fecha: 19, teamId: 'AMARILLO', createdAt: new Date('2026-10-06').toISOString() }, // JOSE SIERRA (AMARILLO)
  // VERDE (5) vs ROJO (2)
  { id: 'g19-10', playerId: 409, fecha: 19, teamId: 'VERDE', createdAt: new Date('2026-10-06').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 1)
  { id: 'g19-11', playerId: 409, fecha: 19, teamId: 'VERDE', createdAt: new Date('2026-10-06').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 2)
  { id: 'g19-12', playerId: 409, fecha: 19, teamId: 'VERDE', createdAt: new Date('2026-10-06').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 3)
  { id: 'g19-13', playerId: 414, fecha: 19, teamId: 'VERDE', createdAt: new Date('2026-10-06').toISOString() }, // LUIS SOLANO (VERDE)
  { id: 'g19-14', playerId: 415, fecha: 19, teamId: 'VERDE', createdAt: new Date('2026-10-06').toISOString() }, // IVAN ORREGO (VERDE)
  { id: 'g19-15', playerId: 441, fecha: 19, teamId: 'ROJO', createdAt: new Date('2026-10-06').toISOString() }, // JOSE HOYOS (ROJO - Gol 1)
  { id: 'g19-16', playerId: 441, fecha: 19, teamId: 'ROJO', createdAt: new Date('2026-10-06').toISOString() }, // JOSE HOYOS (ROJO - Gol 2)
  // RAYADO (2) vs NARANJA (1)
  { id: 'g19-17', playerId: 433, fecha: 19, teamId: 'RAYADO', createdAt: new Date('2026-10-06').toISOString() }, // DAMIAN MORENO (RAYADO)
  { id: 'g19-18', playerId: 434, fecha: 19, teamId: 'RAYADO', createdAt: new Date('2026-10-06').toISOString() }, // ALVARO BETIN (RAYADO)
  { id: 'g19-19', playerId: 429, fecha: 19, teamId: 'NARANJA', createdAt: new Date('2026-10-06').toISOString() }, // JORGE ORREGO (NARANJA)

  // Fecha 20 (8 de Octubre)
  // RAYADO (0) vs VERDE (1)
  { id: 'g20-1', playerId: 414, fecha: 20, teamId: 'VERDE', createdAt: new Date('2026-10-08').toISOString() }, // LUIS SOLANO (VERDE)
  // ROJO (1) vs NARANJA (4)
  { id: 'g20-2', playerId: 442, fecha: 20, teamId: 'ROJO', createdAt: new Date('2026-10-08').toISOString() }, // MAURICIO DIAZ (ROJO)
  { id: 'g20-3', playerId: 469, fecha: 20, teamId: 'NARANJA', createdAt: new Date('2026-10-08').toISOString() }, // LEDER RUIZ (NARANJA)
  { id: 'g20-4', playerId: 427, fecha: 20, teamId: 'NARANJA', createdAt: new Date('2026-10-08').toISOString() }, // JORGE LOZANO (NARANJA - Gol 1)
  { id: 'g20-5', playerId: 427, fecha: 20, teamId: 'NARANJA', createdAt: new Date('2026-10-08').toISOString() }, // JORGE LOZANO (NARANJA - Gol 2)
  { id: 'g20-6', playerId: 427, fecha: 20, teamId: 'NARANJA', createdAt: new Date('2026-10-08').toISOString() }, // JORGE LOZANO (NARANJA - Gol 3)
  // BLANCO (0) vs AZUL (5)
  { id: 'g20-7', playerId: 401, fecha: 20, teamId: 'AZUL', createdAt: new Date('2026-10-08').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 1)
  { id: 'g20-8', playerId: 401, fecha: 20, teamId: 'AZUL', createdAt: new Date('2026-10-08').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 2)
  { id: 'g20-9', playerId: 401, fecha: 20, teamId: 'AZUL', createdAt: new Date('2026-10-08').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 3)
  { id: 'g20-10', playerId: 401, fecha: 20, teamId: 'AZUL', createdAt: new Date('2026-10-08').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 4)
  { id: 'g20-11', playerId: 401, fecha: 20, teamId: 'AZUL', createdAt: new Date('2026-10-08').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 5)

  // Fecha 21 (13 de Octubre)
  // VERDE (7) vs AMARILLO (1)
  { id: 'g21-1', playerId: 409, fecha: 21, teamId: 'VERDE', createdAt: new Date('2026-10-13').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 1)
  { id: 'g21-2', playerId: 409, fecha: 21, teamId: 'VERDE', createdAt: new Date('2026-10-13').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 2)
  { id: 'g21-3', playerId: 409, fecha: 21, teamId: 'VERDE', createdAt: new Date('2026-10-13').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 3)
  { id: 'g21-4', playerId: 409, fecha: 21, teamId: 'VERDE', createdAt: new Date('2026-10-13').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 4)
  { id: 'g21-5', playerId: 415, fecha: 21, teamId: 'VERDE', createdAt: new Date('2026-10-13').toISOString() }, // IVAN ORREGO (VERDE - Gol 1)
  { id: 'g21-6', playerId: 415, fecha: 21, teamId: 'VERDE', createdAt: new Date('2026-10-13').toISOString() }, // IVAN ORREGO (VERDE - Gol 2)
  { id: 'g21-7', playerId: 415, fecha: 21, teamId: 'VERDE', createdAt: new Date('2026-10-13').toISOString() }, // IVAN ORREGO (VERDE - Gol 3)
  { id: 'g21-8', playerId: 450, fecha: 21, teamId: 'AMARILLO', createdAt: new Date('2026-10-13').toISOString() }, // EDWIN TEJADA (AMARILLO)
  // NEGRO (1) vs RAYADO (4)
  { id: 'g21-9', playerId: 419, fecha: 21, teamId: 'NEGRO', createdAt: new Date('2026-10-13').toISOString() }, // NEL MARTINEZ (NEGRO)
  { id: 'g21-10', playerId: 435, fecha: 21, teamId: 'RAYADO', createdAt: new Date('2026-10-13').toISOString() }, // MARIO GUERRA (RAYADO)
  { id: 'g21-11', playerId: 436, fecha: 21, teamId: 'RAYADO', createdAt: new Date('2026-10-13').toISOString() }, // WALTER GOEZ (RAYADO - Gol 1)
  { id: 'g21-12', playerId: 436, fecha: 21, teamId: 'RAYADO', createdAt: new Date('2026-10-13').toISOString() }, // WALTER GOEZ (RAYADO - Gol 2)
  { id: 'g21-13', playerId: 437, fecha: 21, teamId: 'RAYADO', createdAt: new Date('2026-10-13').toISOString() }, // MARIO VELASCO (RAYADO)
  // ROJO (1) vs BLANCO (3)
  { id: 'g21-14', playerId: 446, fecha: 21, teamId: 'ROJO', createdAt: new Date('2026-10-13').toISOString() }, // GUSTAVO FERNANDEZ (ROJO)
  { id: 'g21-15', playerId: 459, fecha: 21, teamId: 'BLANCO', createdAt: new Date('2026-10-13').toISOString() }, // JOSE FIGUEROA (BLANCO)
  { id: 'g21-16', playerId: 460, fecha: 21, teamId: 'BLANCO', createdAt: new Date('2026-10-13').toISOString() }, // JUAN ALVAREZ (BLANCO - Gol 1)
  { id: 'g21-17', playerId: 460, fecha: 21, teamId: 'BLANCO', createdAt: new Date('2026-10-13').toISOString() }, // JUAN ALVAREZ (BLANCO - Gol 2)
  // AZUL (3) vs NARANJA (4)
  { id: 'g21-18', playerId: 401, fecha: 21, teamId: 'AZUL', createdAt: new Date('2026-10-13').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 1)
  { id: 'g21-19', playerId: 401, fecha: 21, teamId: 'AZUL', createdAt: new Date('2026-10-13').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 2)
  { id: 'g21-20', playerId: 404, fecha: 21, teamId: 'AZUL', createdAt: new Date('2026-10-13').toISOString() }, // ALBERT MONTERROZA (AZUL)
  { id: 'g21-21', playerId: 425, fecha: 21, teamId: 'NARANJA', createdAt: new Date('2026-10-13').toISOString() }, // DIEGO LOPEZ (NARANJA - Gol 1)
  { id: 'g21-22', playerId: 425, fecha: 21, teamId: 'NARANJA', createdAt: new Date('2026-10-13').toISOString() }, // DIEGO LOPEZ (NARANJA - Gol 2)
  { id: 'g21-23', playerId: 429, fecha: 21, teamId: 'NARANJA', createdAt: new Date('2026-10-13').toISOString() }, // JORGE ORREGO (NARANJA)
  { id: 'g21-24', playerId: 432, fecha: 21, teamId: 'NARANJA', createdAt: new Date('2026-10-13').toISOString() }, // JOSE ARROYO (NARANJA)

  // Fecha 22 (15 de Octubre)
  // VERDE (1) vs AZUL (1) - Nota: Gol de VERDE sin marca en planilla
  { id: 'g22-1', playerId: 402, fecha: 22, teamId: 'AZUL', createdAt: new Date('2026-10-15').toISOString() }, // ANIBAL ROMERO (AZUL)
  // RAYADO (0) vs NARANJA (1)
  { id: 'g22-2', playerId: 428, fecha: 22, teamId: 'NARANJA', createdAt: new Date('2026-10-15').toISOString() }, // CESAR MIZGER (NARANJA)
  // AMARILLO (2) vs NEGRO (2)
  { id: 'g22-3', playerId: 449, fecha: 22, teamId: 'AMARILLO', createdAt: new Date('2026-10-15').toISOString() }, // ALEJANDRO ESCAMILLA (AMARILLO - Gol 1)
  { id: 'g22-4', playerId: 449, fecha: 22, teamId: 'AMARILLO', createdAt: new Date('2026-10-15').toISOString() }, // ALEJANDRO ESCAMILLA (AMARILLO - Gol 2)
  { id: 'g22-5', playerId: 467, fecha: 22, teamId: 'NEGRO', createdAt: new Date('2026-10-15').toISOString() }, // JHON ARROYO (NEGRO)
  { id: 'g22-6', playerId: 421, fecha: 22, teamId: 'NEGRO', createdAt: new Date('2026-10-15').toISOString() }, // JHON CUARTAS (NEGRO)
  // BLANCO (4) vs ROJO (1)
  { id: 'g22-7', playerId: 459, fecha: 22, teamId: 'BLANCO', createdAt: new Date('2026-10-15').toISOString() }, // JOSE FIGUEROA (BLANCO)
  { id: 'g22-8', playerId: 460, fecha: 22, teamId: 'BLANCO', createdAt: new Date('2026-10-15').toISOString() }, // JUAN ALVAREZ (BLANCO)
  { id: 'g22-9', playerId: 461, fecha: 22, teamId: 'BLANCO', createdAt: new Date('2026-10-15').toISOString() }, // EVER VILLALBA (BLANCO - Gol 1)
  { id: 'g22-10', playerId: 461, fecha: 22, teamId: 'BLANCO', createdAt: new Date('2026-10-15').toISOString() }, // EVER VILLALBA (BLANCO - Gol 2)
  { id: 'g22-11', playerId: 447, fecha: 22, teamId: 'ROJO', createdAt: new Date('2026-10-15').toISOString() }, // ANTONIO ORTEGA (ROJO)

  // Fecha 23 (20 de Octubre)
  // NEGRO (1) vs VERDE (3)
  { id: 'g23-1', playerId: 467, fecha: 23, teamId: 'NEGRO', createdAt: new Date('2026-10-20').toISOString() }, // JHON ARROYO (NEGRO)
  { id: 'g23-2', playerId: 409, fecha: 23, teamId: 'VERDE', createdAt: new Date('2026-10-20').toISOString() }, // ANDY ACEVEDO (VERDE)
  { id: 'g23-3', playerId: 410, fecha: 23, teamId: 'VERDE', createdAt: new Date('2026-10-20').toISOString() }, // MARCOS FIGUEROA (VERDE)
  { id: 'g23-4', playerId: 416, fecha: 23, teamId: 'VERDE', createdAt: new Date('2026-10-20').toISOString() }, // JACIT ARABIA (VERDE)
  // BLANCO (2) vs NARANJA (1)
  { id: 'g23-5', playerId: 458, fecha: 23, teamId: 'BLANCO', createdAt: new Date('2026-10-20').toISOString() }, // CAMILO PACHECO (BLANCO)
  { id: 'g23-6', playerId: 459, fecha: 23, teamId: 'BLANCO', createdAt: new Date('2026-10-20').toISOString() }, // JOSE FIGUEROA (BLANCO)
  { id: 'g23-7', playerId: 427, fecha: 23, teamId: 'NARANJA', createdAt: new Date('2026-10-20').toISOString() }, // JORGE LOZANO (NARANJA)
  // RAYADO (2) vs AZUL (4)
  { id: 'g23-8', playerId: 433, fecha: 23, teamId: 'RAYADO', createdAt: new Date('2026-10-20').toISOString() }, // DAMIAN MORENO (RAYADO)
  { id: 'g23-9', playerId: 435, fecha: 23, teamId: 'RAYADO', createdAt: new Date('2026-10-20').toISOString() }, // MARIO GUERRA (RAYADO)
  { id: 'g23-10', playerId: 404, fecha: 23, teamId: 'AZUL', createdAt: new Date('2026-10-20').toISOString() }, // ALBERT MONTERROZA (AZUL - Gol 1)
  { id: 'g23-11', playerId: 404, fecha: 23, teamId: 'AZUL', createdAt: new Date('2026-10-20').toISOString() }, // ALBERT MONTERROZA (AZUL - Gol 2)
  { id: 'g23-12', playerId: 404, fecha: 23, teamId: 'AZUL', createdAt: new Date('2026-10-20').toISOString() }, // ALBERT MONTERROZA (AZUL - Gol 3)
  { id: 'g23-13', playerId: 404, fecha: 23, teamId: 'AZUL', createdAt: new Date('2026-10-20').toISOString() }, // ALBERT MONTERROZA (AZUL - Gol 4)
  // AMARILLO (1) vs ROJO (2)
  { id: 'g23-14', playerId: 449, fecha: 23, teamId: 'AMARILLO', createdAt: new Date('2026-10-20').toISOString() }, // ALEJANDRO ESCAMILLA (AMARILLO)
  { id: 'g23-15', playerId: 442, fecha: 23, teamId: 'ROJO', createdAt: new Date('2026-10-20').toISOString() }, // MAURICIO DIAZ (ROJO)
  { id: 'g23-16', playerId: 446, fecha: 23, teamId: 'ROJO', createdAt: new Date('2026-10-20').toISOString() }, // GUSTAVO FERNANDEZ (ROJO)

  // Fecha 24 (22 de Octubre)
  // RAYADO (2) vs ROJO (1)
  { id: 'g24-1', playerId: 435, fecha: 24, teamId: 'RAYADO', createdAt: new Date('2026-10-22').toISOString() }, // MARIO GUERRA (RAYADO)
  { id: 'g24-2', playerId: 436, fecha: 24, teamId: 'RAYADO', createdAt: new Date('2026-10-22').toISOString() }, // WALTER GOEZ (RAYADO)
  { id: 'g24-3', playerId: 446, fecha: 24, teamId: 'ROJO', createdAt: new Date('2026-10-22').toISOString() }, // GUSTAVO FERNANDEZ (ROJO)
  // NEGRO (2) vs BLANCO (1)
  { id: 'g24-4', playerId: 417, fecha: 24, teamId: 'NEGRO', createdAt: new Date('2026-10-22').toISOString() }, // RIGOBERTO LOZANO (NEGRO)
  { id: 'g24-5', playerId: 422, fecha: 24, teamId: 'NEGRO', createdAt: new Date('2026-10-22').toISOString() }, // MANUEL PEÑA (NEGRO)
  { id: 'g24-6', playerId: 461, fecha: 24, teamId: 'BLANCO', createdAt: new Date('2026-10-22').toISOString() }, // EVER VILLALBA (BLANCO)
  // VERDE (1) vs NARANJA (2)
  { id: 'g24-7', playerId: 409, fecha: 24, teamId: 'VERDE', createdAt: new Date('2026-10-22').toISOString() }, // ANDY ACEVEDO (VERDE)
  { id: 'g24-8', playerId: 428, fecha: 24, teamId: 'NARANJA', createdAt: new Date('2026-10-22').toISOString() }, // CESAR MIZGER (NARANJA)
  { id: 'g24-9', playerId: 429, fecha: 24, teamId: 'NARANJA', createdAt: new Date('2026-10-22').toISOString() }, // JORGE ORREGO (NARANJA)
  // AZUL (1) vs AMARILLO (1)
  { id: 'g24-10', playerId: 401, fecha: 24, teamId: 'AZUL', createdAt: new Date('2026-10-22').toISOString() }, // ALBERTO OSORIO (AZUL)
  { id: 'g24-11', playerId: 452, fecha: 24, teamId: 'AMARILLO', createdAt: new Date('2026-10-22').toISOString() }, // PEDRO DE LEON (AMARILLO)

  // Fecha 25 (27 de Octubre)
  // ROJO (0) vs NEGRO (2)
  { id: 'g25-1', playerId: 417, fecha: 25, teamId: 'NEGRO', createdAt: new Date('2026-10-27').toISOString() }, // RIGOBERTO LOZANO (NEGRO)
  { id: 'g25-2', playerId: 418, fecha: 25, teamId: 'NEGRO', createdAt: new Date('2026-10-27').toISOString() }, // JORGE ACEVEDO (NEGRO)
  // NARANJA (1) vs AZUL (3)
  { id: 'g25-3', playerId: 427, fecha: 25, teamId: 'NARANJA', createdAt: new Date('2026-10-27').toISOString() }, // JORGE LOZANO (NARANJA)
  { id: 'g25-4', playerId: 401, fecha: 25, teamId: 'AZUL', createdAt: new Date('2026-10-27').toISOString() }, // ALBERTO OSORIO (AZUL)
  { id: 'g25-5', playerId: 403, fecha: 25, teamId: 'AZUL', createdAt: new Date('2026-10-27').toISOString() }, // OSCAR PACHECO (AZUL)
  { id: 'g25-6', playerId: 404, fecha: 25, teamId: 'AZUL', createdAt: new Date('2026-10-27').toISOString() }, // ALBERT MONTERROZA (AZUL)
  // RAYADO (1) vs BLANCO (0)
  { id: 'g25-7', playerId: 433, fecha: 25, teamId: 'RAYADO', createdAt: new Date('2026-10-27').toISOString() }, // DAMIAN MORENO (RAYADO)

  // Fecha 26 (28 y 29 de Octubre)
  // AZUL (10) vs ROJO (0)
  { id: 'g26-1', playerId: 401, fecha: 26, teamId: 'AZUL', createdAt: new Date('2026-10-28').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 1)
  { id: 'g26-2', playerId: 401, fecha: 26, teamId: 'AZUL', createdAt: new Date('2026-10-28').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 2)
  { id: 'g26-3', playerId: 401, fecha: 26, teamId: 'AZUL', createdAt: new Date('2026-10-28').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 3)
  { id: 'g26-4', playerId: 401, fecha: 26, teamId: 'AZUL', createdAt: new Date('2026-10-28').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 4)
  { id: 'g26-5', playerId: 402, fecha: 26, teamId: 'AZUL', createdAt: new Date('2026-10-28').toISOString() }, // ANIBAL ROMERO (AZUL - Gol 1)
  { id: 'g26-6', playerId: 402, fecha: 26, teamId: 'AZUL', createdAt: new Date('2026-10-28').toISOString() }, // ANIBAL ROMERO (AZUL - Gol 2)
  { id: 'g26-7', playerId: 403, fecha: 26, teamId: 'AZUL', createdAt: new Date('2026-10-28').toISOString() }, // OSCAR PACHECO (AZUL - Gol 1)
  { id: 'g26-8', playerId: 403, fecha: 26, teamId: 'AZUL', createdAt: new Date('2026-10-28').toISOString() }, // OSCAR PACHECO (AZUL - Gol 2)
  { id: 'g26-9', playerId: 403, fecha: 26, teamId: 'AZUL', createdAt: new Date('2026-10-28').toISOString() }, // OSCAR PACHECO (AZUL - Gol 3)
  { id: 'g26-10', playerId: 404, fecha: 26, teamId: 'AZUL', createdAt: new Date('2026-10-28').toISOString() }, // ALBERT MONTERROZA (AZUL)
  // BLANCO (1) vs VERDE (1)
  { id: 'g26-11', playerId: 462, fecha: 26, teamId: 'BLANCO', createdAt: new Date('2026-10-29').toISOString() }, // DAIRO MERCADO (BLANCO)
  { id: 'g26-12', playerId: 411, fecha: 26, teamId: 'VERDE', createdAt: new Date('2026-10-29').toISOString() }, // LUIS PACHECO (VERDE)
  // AMARILLO (2) vs NARANJA (4)
  { id: 'g26-13', playerId: 449, fecha: 26, teamId: 'AMARILLO', createdAt: new Date('2026-10-29').toISOString() }, // ALEJANDRO ESCAMILLA (AMARILLO - Gol 1)
  { id: 'g26-14', playerId: 449, fecha: 26, teamId: 'AMARILLO', createdAt: new Date('2026-10-29').toISOString() }, // ALEJANDRO ESCAMILLA (AMARILLO - Gol 2)
  { id: 'g26-15', playerId: 428, fecha: 26, teamId: 'NARANJA', createdAt: new Date('2026-10-29').toISOString() }, // CESAR MIZGER (NARANJA - Gol 1)
  { id: 'g26-16', playerId: 428, fecha: 26, teamId: 'NARANJA', createdAt: new Date('2026-10-29').toISOString() }, // CESAR MIZGER (NARANJA - Gol 2)
  { id: 'g26-17', playerId: 430, fecha: 26, teamId: 'NARANJA', createdAt: new Date('2026-10-29').toISOString() }, // ALBEIRO OJEDA (NARANJA - Gol 1)
  { id: 'g26-18', playerId: 430, fecha: 26, teamId: 'NARANJA', createdAt: new Date('2026-10-29').toISOString() }, // ALBEIRO OJEDA (NARANJA - Gol 2)

  // Fecha 27 (3 de Noviembre)
  // NARANJA (1) vs NEGRO (2)
  { id: 'g27-1', playerId: 428, fecha: 27, teamId: 'NARANJA', createdAt: new Date('2026-11-03').toISOString() }, // CESAR MIZGER (NARANJA)
  { id: 'g27-2', playerId: 417, fecha: 27, teamId: 'NEGRO', createdAt: new Date('2026-11-03').toISOString() }, // RIGOBERTO LOZANO (NEGRO)
  { id: 'g27-3', playerId: 467, fecha: 27, teamId: 'NEGRO', createdAt: new Date('2026-11-03').toISOString() }, // JHON ARROYO (NEGRO)
  // ROJO (6) vs VERDE (5)
  { id: 'g27-4', playerId: 441, fecha: 27, teamId: 'ROJO', createdAt: new Date('2026-11-03').toISOString() }, // JOSE HOYOS (ROJO)
  { id: 'g27-5', playerId: 442, fecha: 27, teamId: 'ROJO', createdAt: new Date('2026-11-03').toISOString() }, // MAURICIO DIAZ (ROJO - Gol 1)
  { id: 'g27-6', playerId: 442, fecha: 27, teamId: 'ROJO', createdAt: new Date('2026-11-03').toISOString() }, // MAURICIO DIAZ (ROJO - Gol 2)
  { id: 'g27-7', playerId: 443, fecha: 27, teamId: 'ROJO', createdAt: new Date('2026-11-03').toISOString() }, // URIEL ZAMBRANO (ROJO - Gol 1)
  { id: 'g27-8', playerId: 443, fecha: 27, teamId: 'ROJO', createdAt: new Date('2026-11-03').toISOString() }, // URIEL ZAMBRANO (ROJO - Gol 2)
  { id: 'g27-9', playerId: 443, fecha: 27, teamId: 'ROJO', createdAt: new Date('2026-11-03').toISOString() }, // URIEL ZAMBRANO (ROJO - Gol 3)
  { id: 'g27-10', playerId: 409, fecha: 27, teamId: 'VERDE', createdAt: new Date('2026-11-03').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 1)
  { id: 'g27-11', playerId: 409, fecha: 27, teamId: 'VERDE', createdAt: new Date('2026-11-03').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 2)
  { id: 'g27-12', playerId: 411, fecha: 27, teamId: 'VERDE', createdAt: new Date('2026-11-03').toISOString() }, // LUIS PACHECO (VERDE)
  { id: 'g27-13', playerId: 416, fecha: 27, teamId: 'VERDE', createdAt: new Date('2026-11-03').toISOString() }, // JACIT ARABIA (VERDE - Gol 1)
  { id: 'g27-14', playerId: 416, fecha: 27, teamId: 'VERDE', createdAt: new Date('2026-11-03').toISOString() }, // JACIT ARABIA (VERDE - Gol 2)
  // AMARILLO (1) vs RAYADO (5)
  { id: 'g27-15', playerId: 450, fecha: 27, teamId: 'AMARILLO', createdAt: new Date('2026-11-03').toISOString() }, // EDWIN TEJADA (AMARILLO)
  { id: 'g27-16', playerId: 434, fecha: 27, teamId: 'RAYADO', createdAt: new Date('2026-11-03').toISOString() }, // ALVARO BETIN (RAYADO)
  { id: 'g27-17', playerId: 435, fecha: 27, teamId: 'RAYADO', createdAt: new Date('2026-11-03').toISOString() }, // MARIO GUERRA (RAYADO - Gol 1)
  { id: 'g27-18', playerId: 435, fecha: 27, teamId: 'RAYADO', createdAt: new Date('2026-11-03').toISOString() }, // MARIO GUERRA (RAYADO - Gol 2)
  { id: 'g27-19', playerId: 435, fecha: 27, teamId: 'RAYADO', createdAt: new Date('2026-11-03').toISOString() }, // MARIO GUERRA (RAYADO - Gol 3)
  { id: 'g27-20', playerId: 435, fecha: 27, teamId: 'RAYADO', createdAt: new Date('2026-11-03').toISOString() }, // MARIO GUERRA (RAYADO - Gol 4)
  // AZUL (1) vs BLANCO (2)
  { id: 'g27-21', playerId: 404, fecha: 27, teamId: 'AZUL', createdAt: new Date('2026-11-03').toISOString() }, // ALBERT MONTERROZA (AZUL)
  { id: 'g27-22', playerId: 458, fecha: 27, teamId: 'BLANCO', createdAt: new Date('2026-11-03').toISOString() }, // CAMILO PACHECO (BLANCO)
  { id: 'g27-23', playerId: 461, fecha: 27, teamId: 'BLANCO', createdAt: new Date('2026-11-03').toISOString() }, // EVER VILLALBA (BLANCO)

  // Fecha 28 (5 de Noviembre)
  // BLANCO (1) vs AMARILLO (1)
  { id: 'g28-1', playerId: 460, fecha: 28, teamId: 'BLANCO', createdAt: new Date('2026-11-05').toISOString() }, // JUAN ALVAREZ (BLANCO)
  { id: 'g28-2', playerId: 449, fecha: 28, teamId: 'AMARILLO', createdAt: new Date('2026-11-05').toISOString() }, // ALEJANDRO ESCAMILLA (AMARILLO)
  // ROJO (2) vs NARANJA (0)
  { id: 'g28-3', playerId: 441, fecha: 28, teamId: 'ROJO', createdAt: new Date('2026-11-05').toISOString() }, // JOSE HOYOS (ROJO - Gol 1)
  { id: 'g28-4', playerId: 441, fecha: 28, teamId: 'ROJO', createdAt: new Date('2026-11-05').toISOString() }, // JOSE HOYOS (ROJO - Gol 2)
  // AZUL (3) vs NEGRO (2)
  { id: 'g28-5', playerId: 401, fecha: 28, teamId: 'AZUL', createdAt: new Date('2026-11-05').toISOString() }, // ALBERTO OSORIO (AZUL)
  { id: 'g28-6', playerId: 406, fecha: 28, teamId: 'AZUL', createdAt: new Date('2026-11-05').toISOString() }, // LEONARDO CASTILLO (AZUL - Gol 1)
  { id: 'g28-7', playerId: 406, fecha: 28, teamId: 'AZUL', createdAt: new Date('2026-11-05').toISOString() }, // LEONARDO CASTILLO (AZUL - Gol 2)
  { id: 'g28-8', playerId: 417, fecha: 28, teamId: 'NEGRO', createdAt: new Date('2026-11-05').toISOString() }, // RIGOBERTO LOZANO (NEGRO)
  { id: 'g28-9', playerId: 418, fecha: 28, teamId: 'NEGRO', createdAt: new Date('2026-11-05').toISOString() }, // JORGE ACEVEDO (NEGRO)
  // VERDE (2) vs RAYADO (0)
  { id: 'g28-10', playerId: 409, fecha: 28, teamId: 'VERDE', createdAt: new Date('2026-11-05').toISOString() }, // ANDY ACEVEDO (VERDE)
  { id: 'g28-11', playerId: 413, fecha: 28, teamId: 'VERDE', createdAt: new Date('2026-11-05').toISOString() }, // JAVIER FADUL (VERDE)

  // Fecha 29 (10 de Noviembre)
  // AMARILLO (3) vs NARANJA (0)
  { id: 'g29-1', playerId: 449, fecha: 29, teamId: 'AMARILLO', createdAt: new Date('2026-11-10').toISOString() }, // ALEJANDRO ESCAMILLA (AMARILLO)
  { id: 'g29-2', playerId: 451, fecha: 29, teamId: 'AMARILLO', createdAt: new Date('2026-11-10').toISOString() }, // YAMIR PINEDA (AMARILLO)
  { id: 'g29-3', playerId: 468, fecha: 29, teamId: 'AMARILLO', createdAt: new Date('2026-11-10').toISOString() }, // ROBERT VILLALBA (AMARILLO)
  // ROJO (3) vs VERDE (0)
  { id: 'g29-4', playerId: 442, fecha: 29, teamId: 'ROJO', createdAt: new Date('2026-11-10').toISOString() }, // MAURICIO DIAZ (ROJO - Gol 1)
  { id: 'g29-5', playerId: 442, fecha: 29, teamId: 'ROJO', createdAt: new Date('2026-11-10').toISOString() }, // MAURICIO DIAZ (ROJO - Gol 2)
  { id: 'g29-6', playerId: 446, fecha: 29, teamId: 'ROJO', createdAt: new Date('2026-11-10').toISOString() }, // GUSTAVO FERNANDEZ (ROJO)
  // RAYADO (2) vs NEGRO (2)
  { id: 'g29-7', playerId: 435, fecha: 29, teamId: 'RAYADO', createdAt: new Date('2026-11-10').toISOString() }, // MARIO GUERRA (RAYADO - Gol 1)
  { id: 'g29-8', playerId: 435, fecha: 29, teamId: 'RAYADO', createdAt: new Date('2026-11-10').toISOString() }, // MARIO GUERRA (RAYADO - Gol 2)
  { id: 'g29-9', playerId: 418, fecha: 29, teamId: 'NEGRO', createdAt: new Date('2026-11-10').toISOString() }, // JORGE ACEVEDO (NEGRO)
  { id: 'g29-10', playerId: 467, fecha: 29, teamId: 'NEGRO', createdAt: new Date('2026-11-10').toISOString() }, // JHON ARROYO (NEGRO)
  // BLANCO (3) vs AZUL (7)
  { id: 'g29-11', playerId: 458, fecha: 29, teamId: 'BLANCO', createdAt: new Date('2026-11-10').toISOString() }, // CAMILO PACHECO (BLANCO - Gol 1)
  { id: 'g29-12', playerId: 458, fecha: 29, teamId: 'BLANCO', createdAt: new Date('2026-11-10').toISOString() }, // CAMILO PACHECO (BLANCO - Gol 2)
  { id: 'g29-13', playerId: 459, fecha: 29, teamId: 'BLANCO', createdAt: new Date('2026-11-10').toISOString() }, // JOSE FIGUEROA (BLANCO)
  { id: 'g29-14', playerId: 401, fecha: 29, teamId: 'AZUL', createdAt: new Date('2026-11-10').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 1)
  { id: 'g29-15', playerId: 401, fecha: 29, teamId: 'AZUL', createdAt: new Date('2026-11-10').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 2)
  { id: 'g29-16', playerId: 401, fecha: 29, teamId: 'AZUL', createdAt: new Date('2026-11-10').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 3)
  { id: 'g29-17', playerId: 403, fecha: 29, teamId: 'AZUL', createdAt: new Date('2026-11-10').toISOString() }, // OSCAR PACHECO (AZUL - Gol 1)
  { id: 'g29-18', playerId: 403, fecha: 29, teamId: 'AZUL', createdAt: new Date('2026-11-10').toISOString() }, // OSCAR PACHECO (AZUL - Gol 2)
  { id: 'g29-19', playerId: 403, fecha: 29, teamId: 'AZUL', createdAt: new Date('2026-11-10').toISOString() }, // OSCAR PACHECO (AZUL - Gol 3)
  { id: 'g29-20', playerId: 403, fecha: 29, teamId: 'AZUL', createdAt: new Date('2026-11-10').toISOString() }, // OSCAR PACHECO (AZUL - Gol 4)

  // Fecha 30 (17 de Noviembre)
  // BLANCO (2) vs ROJO (0)
  { id: 'g30-1', playerId: 460, fecha: 30, teamId: 'BLANCO', createdAt: new Date('2026-11-17').toISOString() }, // JUAN ALVAREZ (BLANCO)
  { id: 'g30-2', playerId: 461, fecha: 30, teamId: 'BLANCO', createdAt: new Date('2026-11-17').toISOString() }, // EVER VILLALBA (BLANCO)
  // AMARILLO (4) vs NEGRO (0)
  { id: 'g30-3', playerId: 449, fecha: 30, teamId: 'AMARILLO', createdAt: new Date('2026-11-17').toISOString() }, // ALEJANDRO ESCAMILLA (AMARILLO)
  { id: 'g30-4', playerId: 451, fecha: 30, teamId: 'AMARILLO', createdAt: new Date('2026-11-17').toISOString() }, // YAMIR PINEDA (AMARILLO - Gol 1)
  { id: 'g30-5', playerId: 451, fecha: 30, teamId: 'AMARILLO', createdAt: new Date('2026-11-17').toISOString() }, // YAMIR PINEDA (AMARILLO - Gol 2)
  { id: 'g30-6', playerId: 451, fecha: 30, teamId: 'AMARILLO', createdAt: new Date('2026-11-17').toISOString() }, // YAMIR PINEDA (AMARILLO - Gol 3)
  // RAYADO (3) vs NARANJA (0)
  { id: 'g30-7', playerId: 436, fecha: 30, teamId: 'RAYADO', createdAt: new Date('2026-11-17').toISOString() }, // WALTER GOEZ (RAYADO - Gol 1)
  { id: 'g30-8', playerId: 436, fecha: 30, teamId: 'RAYADO', createdAt: new Date('2026-11-17').toISOString() }, // WALTER GOEZ (RAYADO - Gol 2)
  { id: 'g30-9', playerId: 436, fecha: 30, teamId: 'RAYADO', createdAt: new Date('2026-11-17').toISOString() }, // WALTER GOEZ (RAYADO - Gol 3)
  // VERDE (1) vs AZUL (1)
  { id: 'g30-10', playerId: 415, fecha: 30, teamId: 'VERDE', createdAt: new Date('2026-11-17').toISOString() }, // IVAN ORREGO (VERDE)
  { id: 'g30-11', playerId: 401, fecha: 30, teamId: 'AZUL', createdAt: new Date('2026-11-17').toISOString() }, // ALBERTO OSORIO (AZUL)

  // Fecha 31 (19 de Noviembre)
  // ROJO (0) vs AZUL (1)
  { id: 'g31-1', playerId: 404, fecha: 31, teamId: 'AZUL', createdAt: new Date('2026-11-19').toISOString() }, // ALBERT MONTERROZA (AZUL)
  // NEGRO (4) vs NARANJA (0)
  { id: 'g31-2', playerId: 417, fecha: 31, teamId: 'NEGRO', createdAt: new Date('2026-11-19').toISOString() }, // RIGOBERTO LOZANO (NEGRO - Gol 1)
  { id: 'g31-3', playerId: 417, fecha: 31, teamId: 'NEGRO', createdAt: new Date('2026-11-19').toISOString() }, // RIGOBERTO LOZANO (NEGRO - Gol 2)
  { id: 'g31-4', playerId: 418, fecha: 31, teamId: 'NEGRO', createdAt: new Date('2026-11-19').toISOString() }, // JORGE ACEVEDO (NEGRO)
  { id: 'g31-5', playerId: 421, fecha: 31, teamId: 'NEGRO', createdAt: new Date('2026-11-19').toISOString() }, // JHON CUARTAS (NEGRO)
  // BLANCO (1) vs VERDE (4)
  { id: 'g31-6', playerId: 462, fecha: 31, teamId: 'BLANCO', createdAt: new Date('2026-11-19').toISOString() }, // DAIRO MERCADO (BLANCO)
  { id: 'g31-7', playerId: 409, fecha: 31, teamId: 'VERDE', createdAt: new Date('2026-11-19').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 1)
  { id: 'g31-8', playerId: 409, fecha: 31, teamId: 'VERDE', createdAt: new Date('2026-11-19').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 2)
  { id: 'g31-9', playerId: 409, fecha: 31, teamId: 'VERDE', createdAt: new Date('2026-11-19').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 3)
  { id: 'g31-10', playerId: 409, fecha: 31, teamId: 'VERDE', createdAt: new Date('2026-11-19').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 4)
  // RAYADO (3) vs AMARILLO (0)
  { id: 'g31-11', playerId: 433, fecha: 31, teamId: 'RAYADO', createdAt: new Date('2026-11-19').toISOString() }, // DAMIAN MORENO (RAYADO)
  { id: 'g31-12', playerId: 434, fecha: 31, teamId: 'RAYADO', createdAt: new Date('2026-11-19').toISOString() }, // ALVARO BETIN (RAYADO)
  { id: 'g31-13', playerId: 435, fecha: 31, teamId: 'RAYADO', createdAt: new Date('2026-11-19').toISOString() }, // MARIO GUERRA (RAYADO)

  // Fecha 32 (24 de Noviembre)
  // ROJO (0) vs RAYADO (3)
  { id: 'g32-1', playerId: 435, fecha: 32, teamId: 'RAYADO', createdAt: new Date('2026-11-24').toISOString() }, // MARIO GUERRA (RAYADO - Gol 1)
  { id: 'g32-2', playerId: 435, fecha: 32, teamId: 'RAYADO', createdAt: new Date('2026-11-24').toISOString() }, // MARIO GUERRA (RAYADO - Gol 2)
  { id: 'g32-3', playerId: 435, fecha: 32, teamId: 'RAYADO', createdAt: new Date('2026-11-24').toISOString() }, // MARIO GUERRA (RAYADO - Gol 3)
  // AMARILLO (1) vs VERDE (3)
  { id: 'g32-4', playerId: 451, fecha: 32, teamId: 'AMARILLO', createdAt: new Date('2026-11-24').toISOString() }, // YAMIR PINEDA (AMARILLO)
  { id: 'g32-5', playerId: 411, fecha: 32, teamId: 'VERDE', createdAt: new Date('2026-11-24').toISOString() }, // LUIS PACHECO (VERDE - Gol 1)
  { id: 'g32-6', playerId: 411, fecha: 32, teamId: 'VERDE', createdAt: new Date('2026-11-24').toISOString() }, // LUIS PACHECO (VERDE - Gol 2)
  { id: 'g32-7', playerId: 414, fecha: 32, teamId: 'VERDE', createdAt: new Date('2026-11-24').toISOString() }, // LUIS SOLANO (VERDE)
  // AZUL (6) vs NARANJA (0)
  { id: 'g32-8', playerId: 401, fecha: 32, teamId: 'AZUL', createdAt: new Date('2026-11-24').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 1)
  { id: 'g32-9', playerId: 401, fecha: 32, teamId: 'AZUL', createdAt: new Date('2026-11-24').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 2)
  { id: 'g32-10', playerId: 401, fecha: 32, teamId: 'AZUL', createdAt: new Date('2026-11-24').toISOString() }, // ALBERTO OSORIO (AZUL - Gol 3)
  { id: 'g32-11', playerId: 403, fecha: 32, teamId: 'AZUL', createdAt: new Date('2026-11-24').toISOString() }, // OSCAR PACHECO (AZUL - Gol 1)
  { id: 'g32-12', playerId: 403, fecha: 32, teamId: 'AZUL', createdAt: new Date('2026-11-24').toISOString() }, // OSCAR PACHECO (AZUL - Gol 2)
  { id: 'g32-13', playerId: 403, fecha: 32, teamId: 'AZUL', createdAt: new Date('2026-11-24').toISOString() }, // OSCAR PACHECO (AZUL - Gol 3)

  // Fecha 33 (26 de Noviembre)
  // ROJO (1) vs NEGRO (1)
  { id: 'g33-1', playerId: 441, fecha: 33, teamId: 'ROJO', createdAt: new Date('2026-11-26').toISOString() }, // JOSE HOYOS (ROJO)
  { id: 'g33-2', playerId: 419, fecha: 33, teamId: 'NEGRO', createdAt: new Date('2026-11-26').toISOString() }, // NEL MARTINEZ (NEGRO)
  // AMARILLO (2) vs AZUL (6)
  { id: 'g33-3', playerId: 449, fecha: 33, teamId: 'AMARILLO', createdAt: new Date('2026-11-26').toISOString() }, // ALEJANDRO ESCAMILLA (AMARILLO)
  { id: 'g33-4', playerId: 468, fecha: 33, teamId: 'AMARILLO', createdAt: new Date('2026-11-26').toISOString() }, // ROBERT VILLALBA (AMARILLO)
  { id: 'g33-5', playerId: 402, fecha: 33, teamId: 'AZUL', createdAt: new Date('2026-11-26').toISOString() }, // ANIBAL ROMERO (AZUL)
  { id: 'g33-6', playerId: 403, fecha: 33, teamId: 'AZUL', createdAt: new Date('2026-11-26').toISOString() }, // OSCAR PACHECO (AZUL)
  { id: 'g33-7', playerId: 404, fecha: 33, teamId: 'AZUL', createdAt: new Date('2026-11-26').toISOString() }, // ALBERT MONTERROZA (AZUL - Gol 1)
  { id: 'g33-8', playerId: 404, fecha: 33, teamId: 'AZUL', createdAt: new Date('2026-11-26').toISOString() }, // ALBERT MONTERROZA (AZUL - Gol 2)
  { id: 'g33-9', playerId: 405, fecha: 33, teamId: 'AZUL', createdAt: new Date('2026-11-26').toISOString() }, // ALBEIRO BUELVAS (AZUL - Gol 1)
  { id: 'g33-10', playerId: 405, fecha: 33, teamId: 'AZUL', createdAt: new Date('2026-11-26').toISOString() }, // ALBEIRO BUELVAS (AZUL - Gol 2)
  // BLANCO (1) vs RAYADO (0)
  { id: 'g33-11', playerId: 459, fecha: 33, teamId: 'BLANCO', createdAt: new Date('2026-11-26').toISOString() }, // JOSE FIGUEROA (BLANCO)
  // NARANJA (2) vs VERDE (4)
  { id: 'g33-12', playerId: 425, fecha: 33, teamId: 'NARANJA', createdAt: new Date('2026-11-26').toISOString() }, // DIEGO LOPEZ (NARANJA)
  { id: 'g33-13', playerId: 466, fecha: 33, teamId: 'NARANJA', createdAt: new Date('2026-11-26').toISOString() }, // CARLOS RIVERO (NARANJA)
  { id: 'g33-14', playerId: 409, fecha: 33, teamId: 'VERDE', createdAt: new Date('2026-11-26').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 1)
  { id: 'g33-15', playerId: 409, fecha: 33, teamId: 'VERDE', createdAt: new Date('2026-11-26').toISOString() }, // ANDY ACEVEDO (VERDE - Gol 2)
  { id: 'g33-16', playerId: 411, fecha: 33, teamId: 'VERDE', createdAt: new Date('2026-11-26').toISOString() }, // LUIS PACHECO (VERDE - Gol 1)
  { id: 'g33-17', playerId: 411, fecha: 33, teamId: 'VERDE', createdAt: new Date('2026-11-26').toISOString() }, // LUIS PACHECO (VERDE - Gol 2)
];

// Official Fechas for II Semestre 2026 (Vuelta 1: Fechas 1 a 7, Vuelta 2: Fechas 8 a 14)
const INITIAL_FECHAS_2026_2: Match[] = [
  // FECHA 1 (4 de Agosto)
  { id: 'P1-1', fecha: 1, homeTeamId: 'RAYADO', awayTeamId: 'ROJO', homeGoals: 2, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '4 de Agosto' },
  {
    id: 'P1-2',
    fecha: 1,
    homeTeamId: 'NEGRO',
    awayTeamId: 'BLANCO',
    homeGoals: 0,
    awayGoals: 0,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '4 de Agosto',
    attendance: {
      homePlayerIds: [417, 419, 420, 421, 423, 424], // Excludes 418 (Jorge Acevedo) & 422 (Manuel Peña)
      awayPlayerIds: [457, 458, 459, 460, 461, 462, 463, 464],
    },
  },
  { id: 'P1-3', fecha: 1, homeTeamId: 'VERDE', awayTeamId: 'NARANJA', homeGoals: 1, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '4 de Agosto' },
  {
    id: 'P1-4',
    fecha: 1,
    homeTeamId: 'AZUL',
    awayTeamId: 'AMARILLO',
    homeGoals: 1,
    awayGoals: 1,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '4 de Agosto',
    attendance: {
      homePlayerIds: [401, 402, 403, 404, 405, 406, 407, 408],
      awayPlayerIds: [449, 450, 451, 452, 454, 455, 456], // Excludes 453 (Jose Sierra)
    },
  },

  // FECHA 2 (6 de Agosto)
  {
    id: 'P2-1',
    fecha: 2,
    homeTeamId: 'AMARILLO',
    awayTeamId: 'BLANCO',
    homeGoals: 3,
    awayGoals: 1,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '6 de Agosto',
    attendance: {
      homePlayerIds: [449, 450, 451, 452, 453, 454, 455, 456],
      awayPlayerIds: [458, 459, 461, 462, 463, 464], // Excludes 457 (Donaldo Morales) & 460 (Juan Alvarez)
    },
  },
  {
    id: 'P2-2',
    fecha: 2,
    homeTeamId: 'NARANJA',
    awayTeamId: 'ROJO',
    homeGoals: 5,
    awayGoals: 2,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '6 de Agosto',
    attendance: {
      homePlayerIds: [425, 426, 427, 428, 429, 430, 431, 432],
      awayPlayerIds: [441, 442, 443, 444, 445, 446, 447, 448],
    },
  },
  {
    id: 'P2-3',
    fecha: 2,
    homeTeamId: 'AZUL',
    awayTeamId: 'NEGRO',
    homeGoals: 4,
    awayGoals: 1,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '6 de Agosto',
    attendance: {
      homePlayerIds: [401, 402, 403, 404, 405, 406, 407, 408],
      awayPlayerIds: [417, 419, 420, 421, 422, 423, 424], // Excludes 418 (Jorge Acevedo)
    },
  },
  {
    id: 'P2-4',
    fecha: 2,
    homeTeamId: 'VERDE',
    awayTeamId: 'RAYADO',
    homeGoals: 1,
    awayGoals: 2,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '6 de Agosto',
    attendance: {
      homePlayerIds: [409, 410, 411, 412, 413, 414, 415, 416],
      awayPlayerIds: [433, 434, 435, 436, 437, 439, 440], // Excludes 438 (Anuar Ojeda)
    },
  },

  // FECHA 3 (11 de Agosto)
  {
    id: 'P3-1',
    fecha: 3,
    homeTeamId: 'NARANJA',
    awayTeamId: 'RAYADO',
    homeGoals: 3,
    awayGoals: 1,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '11 de Agosto',
    attendance: {
      homePlayerIds: [425, 426, 427, 428, 429, 430, 432], // Excludes 431 (Eduar Montiel)
      awayPlayerIds: [433, 435, 436, 437, 438, 439, 440], // Excludes 434 (Alvaro Betin)
    },
  },
  {
    id: 'P3-2',
    fecha: 3,
    homeTeamId: 'AZUL',
    awayTeamId: 'BLANCO',
    homeGoals: 2,
    awayGoals: 2,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '11 de Agosto',
    attendance: {
      homePlayerIds: [401, 402, 403, 404, 405, 407, 408], // Excludes 406 (Leonardo Castillo)
      awayPlayerIds: [457, 458, 459, 460, 461, 462, 463], // Excludes 464 (Daniel Borja)
    },
  },
  {
    id: 'P3-3',
    fecha: 3,
    homeTeamId: 'ROJO',
    awayTeamId: 'VERDE',
    homeGoals: 1,
    awayGoals: 3,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '11 de Agosto',
    attendance: {
      homePlayerIds: [441, 442, 443, 444, 445, 446, 447, 448],
      awayPlayerIds: [409, 410, 411, 412, 413, 414, 415], // Excludes 416 (Jacit Arabia)
    },
  },
  {
    id: 'P3-4',
    fecha: 3,
    homeTeamId: 'NEGRO',
    awayTeamId: 'AMARILLO',
    homeGoals: 0,
    awayGoals: 0,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '11 de Agosto',
    attendance: {
      homePlayerIds: [417, 418, 419, 420, 421, 423, 424], // Excludes 422 (Manuel Peña)
      awayPlayerIds: [449, 450, 451, 452, 454, 455, 456], // Excludes 453 (Jose Sierra)
    },
  },

  // FECHA 4 (13 de Agosto)
  {
    id: 'P4-1',
    fecha: 4,
    homeTeamId: 'ROJO',
    awayTeamId: 'BLANCO',
    homeGoals: 1,
    awayGoals: 1,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '13 de Agosto',
    attendance: {
      homePlayerIds: [441, 442, 443, 445, 446, 447, 448], // Excludes 444 (Nilson Castellanos - Excusa)
      awayPlayerIds: [457, 458, 459, 460, 461, 462, 463, 464],
    },
  },
  {
    id: 'P4-2',
    fecha: 4,
    homeTeamId: 'VERDE',
    awayTeamId: 'NEGRO',
    homeGoals: 2,
    awayGoals: 1,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '13 de Agosto',
    attendance: {
      homePlayerIds: [409, 410, 411, 412, 413, 414, 415], // Excludes 416 (Jacit Arabia - Excusa)
      awayPlayerIds: [417, 418, 419, 420, 423, 424], // Excludes 421 (Jhon Cuartas/Peña) and 422 (Manuel Peña) - No asisten
    },
  },
  {
    id: 'P4-3',
    fecha: 4,
    homeTeamId: 'AMARILLO',
    awayTeamId: 'RAYADO',
    homeGoals: 1,
    awayGoals: 6,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '13 de Agosto',
    attendance: {
      homePlayerIds: [449, 450, 451, 452, 453, 454, 455, 456],
      awayPlayerIds: [433, 434, 435, 436, 438, 439, 440], // Excludes 437 (Mario Velazco - Excusa)
    },
  },
  {
    id: 'P4-4',
    fecha: 4,
    homeTeamId: 'AZUL',
    awayTeamId: 'NARANJA',
    homeGoals: 4,
    awayGoals: 1,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '13 de Agosto',
    attendance: {
      homePlayerIds: [401, 402, 403, 404, 405, 406, 407, 408],
      awayPlayerIds: [425, 426, 427, 428, 429, 430, 431, 432],
    },
  },

  // FECHA 5 (18 de Agosto)
  {
    id: 'P5-1',
    fecha: 5,
    homeTeamId: 'AZUL',
    awayTeamId: 'VERDE',
    homeGoals: 3,
    awayGoals: 2,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '18 de Agosto',
    attendance: {
      homePlayerIds: [401, 402, 403, 404, 405, 406, 408], // Excluye 407 (Moises Gomez - No asiste hoy)
      awayPlayerIds: [409, 410, 411, 412, 413, 414, 415], // Excluye 416 (Jacit Arabia - No asiste hoy)
    },
  },
  {
    id: 'P5-2',
    fecha: 5,
    homeTeamId: 'ROJO',
    awayTeamId: 'AMARILLO',
    homeGoals: 2,
    awayGoals: 1,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '18 de Agosto',
    attendance: {
      homePlayerIds: [441, 442, 443, 444, 445, 446, 447, 448],
      awayPlayerIds: [449, 450, 451, 452, 453, 454, 455, 456],
    },
  },
  {
    id: 'P5-3',
    fecha: 5,
    homeTeamId: 'NEGRO',
    awayTeamId: 'NARANJA',
    homeGoals: 5,
    awayGoals: 4,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '18 de Agosto',
    attendance: {
      homePlayerIds: [417, 419, 420, 421, 423, 424], // Excluye 418 (Jorge Acevedo - No asiste) y 422 (Manuel Peña - No asiste). Rusbell Villalba (420) presente.
      awayPlayerIds: [426, 427, 428, 429, 430, 431, 432], // Excluye 425 (Diego Lopez - No asiste)
    },
  },
  {
    id: 'P5-4',
    fecha: 5,
    homeTeamId: 'RAYADO',
    awayTeamId: 'BLANCO',
    homeGoals: 3,
    awayGoals: 0,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '18 de Agosto',
    attendance: {
      homePlayerIds: [433, 434, 435, 436, 437, 438, 439, 440],
      awayPlayerIds: [457, 458, 459, 461, 463, 464], // Excluye 460 (Juan Alvarez - No asiste) y 462 (Dairo Mercado - No asiste)
    },
  },

  // FECHA 6 (20 de Agosto)
  {
    id: 'P6-1',
    fecha: 6,
    homeTeamId: 'NARANJA',
    awayTeamId: 'AMARILLO',
    homeGoals: 1,
    awayGoals: 1,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '20 de Agosto',
    attendance: {
      homePlayerIds: [425, 426, 427, 428, 429, 430, 431, 432],
      awayPlayerIds: [449, 450, 451, 452, 454, 455, 456], // Excluye 453 (Jose Sierra - No asiste)
    },
  },
  {
    id: 'P6-2',
    fecha: 6,
    homeTeamId: 'AZUL',
    awayTeamId: 'RAYADO',
    homeGoals: 4,
    awayGoals: 1,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '20 de Agosto',
    attendance: {
      homePlayerIds: [401, 402, 403, 404, 405, 406, 407, 408],
      awayPlayerIds: [433, 434, 435, 436, 438, 439, 440], // Excluye 437 (Mario Velasco - No asiste)
    },
  },
  {
    id: 'P6-3',
    fecha: 6,
    homeTeamId: 'VERDE',
    awayTeamId: 'BLANCO',
    homeGoals: 1,
    awayGoals: 2,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '20 de Agosto',
    attendance: {
      homePlayerIds: [409, 410, 411, 412, 413, 414, 415, 416],
      awayPlayerIds: [457, 458, 459, 460, 461, 463, 464], // Excluye 462 (Dairo Mercado - No asiste)
    },
  },
  {
    id: 'P6-4',
    fecha: 6,
    homeTeamId: 'NEGRO',
    awayTeamId: 'ROJO',
    homeGoals: 1,
    awayGoals: 3,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '20 de Agosto',
    attendance: {
      homePlayerIds: [417, 418, 419, 420, 422, 423, 424], // Excluye 421 (Jhon Cuartas - No asiste)
      awayPlayerIds: [441, 442, 443, 444, 445, 446, 447, 448],
    },
  },

  // FECHA 7 (25 de Agosto)
  {
    id: 'P7-1',
    fecha: 7,
    homeTeamId: 'NEGRO',
    awayTeamId: 'RAYADO',
    homeGoals: 1,
    awayGoals: 3,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '25 de Agosto',
    attendance: {
      homePlayerIds: [417, 418, 419, 420, 421, 422, 423, 424],
      awayPlayerIds: [433, 434, 435, 436, 437, 438, 439, 440, 465],
    },
  },
  {
    id: 'P7-2',
    fecha: 7,
    homeTeamId: 'VERDE',
    awayTeamId: 'AMARILLO',
    homeGoals: 1,
    awayGoals: 1,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '25 de Agosto',
    attendance: {
      homePlayerIds: [409, 410, 411, 412, 413, 414, 416], // Sin asistencia: Ivan / Juan Orrego (415)
      awayPlayerIds: [449, 450, 451, 452, 453, 454, 455, 456],
    },
  },
  {
    id: 'P7-3',
    fecha: 7,
    homeTeamId: 'AZUL',
    awayTeamId: 'ROJO',
    homeGoals: 3,
    awayGoals: 2,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '26 de Agosto',
    attendance: {
      homePlayerIds: [401, 402, 403, 404, 406, 407, 408], // Sin asistencia: Albeiro Buelvas (405)
      awayPlayerIds: [441, 442, 443, 444, 445, 446, 447, 448],
    },
  },
  {
    id: 'P7-4',
    fecha: 7,
    homeTeamId: 'NARANJA',
    awayTeamId: 'BLANCO',
    homeGoals: 0,
    awayGoals: 1,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '26 de Agosto',
  },

  // ==========================================
  // II RONDA (FECHAS 8 a 14) - CALENDARIO OFICIAL
  // ==========================================

  // FECHA 8 (1. FECHA II Ronda: 1 Vs 3, 7 Vs 8, 4 Vs 6, 2 Vs 5)
  { id: 'P8-1', fecha: 8, homeTeamId: 'BLANCO', awayTeamId: 'NARANJA', homeGoals: 0, awayGoals: 2, isPlayed: true, status: 'FINALIZADO', dateStr: 'II Ronda - F1' },
  {
    id: 'P8-2',
    fecha: 8,
    homeTeamId: 'NEGRO',
    awayTeamId: 'RAYADO',
    homeGoals: 1,
    awayGoals: 0,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: 'II Ronda - F1',
    attendance: {
      homePlayerIds: [417, 418, 419, 420, 421, 422, 423], // Excluye 424 (Alberto Bustos - No asiste)
      awayPlayerIds: [433, 434, 435, 436, 437, 438, 439, 440, 465],
    },
  },
  { id: 'P8-3', fecha: 8, homeTeamId: 'AZUL', awayTeamId: 'AMARILLO', homeGoals: 2, awayGoals: 3, isPlayed: true, status: 'FINALIZADO', dateStr: 'II Ronda - F1' },
  { id: 'P8-4', fecha: 8, homeTeamId: 'ROJO', awayTeamId: 'VERDE', homeGoals: 0, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: 'II Ronda - F1' },

  // FECHA 9 (2. FECHA II Ronda: 6 Vs 7, 1 Vs 2, 5 Vs 8, 4 Vs 3)
  {
    id: 'P9-1',
    fecha: 9,
    homeTeamId: 'AMARILLO',
    awayTeamId: 'NEGRO',
    homeGoals: 4,
    awayGoals: 2,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '1 de Septiembre',
    attendance: {
      homePlayerIds: [449, 450, 451, 452, 453, 454, 455, 456], // AMARILLO: 8/8
      awayPlayerIds: [417, 418, 419, 420, 422, 423, 424], // Excluye 421 (Jhon Cuartas - No asiste)
    },
  },
  {
    id: 'P9-2',
    fecha: 9,
    homeTeamId: 'BLANCO',
    awayTeamId: 'ROJO',
    homeGoals: 1,
    awayGoals: 1,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '1 de Septiembre',
    attendance: {
      homePlayerIds: [457, 458, 459, 460, 461, 462, 463, 464],
      awayPlayerIds: [441, 442, 443, 444, 445, 446, 447], // Excluye 448 (Robert Ortega - No asiste)
    },
  },
  {
    id: 'P9-3',
    fecha: 9,
    homeTeamId: 'VERDE',
    awayTeamId: 'RAYADO',
    homeGoals: 2,
    awayGoals: 2,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '1 de Septiembre',
    attendance: {
      homePlayerIds: [409, 410, 411, 412, 414, 416], // Excluye 413 (Javier Fadul) y 415 (Juan/Ivan Orrego)
      awayPlayerIds: [433, 434, 435, 436, 439, 440, 465], // Excluye 437 (Mario Velasco) y 438 (Anuar Ojeda)
    },
  },
  {
    id: 'P9-4',
    fecha: 9,
    homeTeamId: 'AZUL',
    awayTeamId: 'NARANJA',
    homeGoals: 1,
    awayGoals: 1,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '1 de Septiembre',
    attendance: {
      homePlayerIds: [401, 402, 403, 404, 405, 406, 408], // Excluye 407 (Moises Gomez - No asiste)
      awayPlayerIds: [425, 426, 427, 428, 429, 430, 431], // Excluye 432 (Jose Arroyo - No asiste)
    },
  },

  // FECHA 10 (3. FECHA II Ronda: 3 Vs 5, 4 Vs 8, 1 Vs 6, 2 Vs 7)
  { id: 'P10-1', fecha: 10, homeTeamId: 'NARANJA', awayTeamId: 'VERDE', homeGoals: 0, awayGoals: 7, isPlayed: true, status: 'FINALIZADO', dateStr: '3 de Septiembre' },
  {
    id: 'P10-2',
    fecha: 10,
    homeTeamId: 'AZUL',
    awayTeamId: 'RAYADO',
    homeGoals: 0,
    awayGoals: 0,
    isPlayed: false,
    dateStr: '3 de Septiembre',
    attendance: {
      homePlayerIds: [401, 402, 403, 404, 405, 406, 407, 408],
      awayPlayerIds: [433, 434, 435, 436, 439, 440, 465], // Excluye 437 (Mario Velasco) y 438 (Anuar Ojeda - No asisten)
    },
  },
  { id: 'P10-3', fecha: 10, homeTeamId: 'BLANCO', awayTeamId: 'AMARILLO', homeGoals: 1, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '3 de Septiembre' },
  {
    id: 'P10-4',
    fecha: 10,
    homeTeamId: 'ROJO',
    awayTeamId: 'NEGRO',
    homeGoals: 5,
    awayGoals: 1,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '3 de Septiembre',
    attendance: {
      homePlayerIds: [441, 442, 443, 444, 445, 447], // Excluye 446 (Gustavo Fernandez - No asiste) y 448 (Robert Ortega - No asiste)
      awayPlayerIds: [417, 418, 419, 420, 421, 422, 423, 424],
    },
  },

  // FECHA 11 (8 de Septiembre - 4. FECHA II Ronda: 1 Vs 4, 2 Vs 3, 7 Vs 5, 6 Vs 8)
  {
    id: 'P11-1',
    fecha: 11,
    homeTeamId: 'BLANCO',
    awayTeamId: 'AZUL',
    homeGoals: 1,
    awayGoals: 6,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '8 de Septiembre',
    attendance: {
      homePlayerIds: [458, 459, 460, 461, 462, 463, 464], // Excluye 457 (Donaldo Morales - No asiste)
      awayPlayerIds: [401, 402, 403, 404, 405, 406, 408], // Excluye 407 (Moises Gomez - No asiste)
    },
  },
  {
    id: 'P11-2',
    fecha: 11,
    homeTeamId: 'ROJO',
    awayTeamId: 'NARANJA',
    homeGoals: 1,
    awayGoals: 0,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '8 de Septiembre',
  },
  {
    id: 'P11-3',
    fecha: 11,
    homeTeamId: 'NEGRO',
    awayTeamId: 'VERDE',
    homeGoals: 2,
    awayGoals: 6,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '8 de Septiembre',
    attendance: {
      homePlayerIds: [417, 418, 419, 421, 422, 423, 424], // Excluye 420 (Rusbell Villalba - No asiste)
      awayPlayerIds: [409, 410, 411, 412, 413, 414, 415, 416],
    },
  },
  {
    id: 'P11-4',
    fecha: 11,
    homeTeamId: 'AMARILLO',
    awayTeamId: 'RAYADO',
    homeGoals: 1,
    awayGoals: 2,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '8 de Septiembre',
  },

  // FECHA 12 (10 de Septiembre - 5. FECHA II Ronda: 3 Vs 7, 1 Vs 8, 2 Vs 6, 4 Vs 5)
  { id: 'P12-1', fecha: 12, homeTeamId: 'NARANJA', awayTeamId: 'NEGRO', homeGoals: 3, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '10 de Septiembre' },
  { id: 'P12-2', fecha: 12, homeTeamId: 'BLANCO', awayTeamId: 'RAYADO', homeGoals: 0, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '10 de Septiembre' },
  { id: 'P12-3', fecha: 12, homeTeamId: 'ROJO', awayTeamId: 'AMARILLO', homeGoals: 2, awayGoals: 2, isPlayed: true, status: 'FINALIZADO', dateStr: '10 de Septiembre' },
  { id: 'P12-4', fecha: 12, homeTeamId: 'AZUL', awayTeamId: 'VERDE', homeGoals: 0, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '10 de Septiembre' },

  // FECHA 13 (15 de Septiembre - 6. FECHA II Ronda: 5 Vs 6, 2 Vs 4, 3 Vs 8, 1 Vs 7)
  { id: 'P13-1', fecha: 13, homeTeamId: 'VERDE', awayTeamId: 'AMARILLO', homeGoals: 2, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '15 de Septiembre' },
  { id: 'P13-2', fecha: 13, homeTeamId: 'ROJO', awayTeamId: 'AZUL', homeGoals: 1, awayGoals: 2, isPlayed: true, status: 'FINALIZADO', dateStr: '15 de Septiembre' },
  { id: 'P13-3', fecha: 13, homeTeamId: 'NARANJA', awayTeamId: 'RAYADO', homeGoals: 0, awayGoals: 3, isPlayed: true, status: 'FINALIZADO', dateStr: '19 de Septiembre' },
  { id: 'P13-4', fecha: 13, homeTeamId: 'BLANCO', awayTeamId: 'NEGRO', homeGoals: 2, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '15 de Septiembre' },

  // FECHA 14 (17 de Septiembre - 7. FECHA II Ronda: 2 Vs 8, 1 Vs 5, 4 Vs 7, 3 Vs 6)
  { id: 'P14-1', fecha: 14, homeTeamId: 'ROJO', awayTeamId: 'RAYADO', homeGoals: 1, awayGoals: 5, isPlayed: true, status: 'FINALIZADO', dateStr: '17 de Septiembre' },
  { id: 'P14-2', fecha: 14, homeTeamId: 'BLANCO', awayTeamId: 'VERDE', homeGoals: 1, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '17 de Septiembre' },
  { id: 'P14-3', fecha: 14, homeTeamId: 'AZUL', awayTeamId: 'NEGRO', homeGoals: 4, awayGoals: 2, isPlayed: true, status: 'FINALIZADO', dateStr: '17 de Septiembre' },
  { id: 'P14-4', fecha: 14, homeTeamId: 'NARANJA', awayTeamId: 'AMARILLO', homeGoals: 1, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '17 de Septiembre' },

  // ==========================================
  // III RONDA (FECHAS 15 a 21) - CALENDARIO OFICIAL
  // ==========================================

  // FECHA 15 (22 de Septiembre - 1. FECHA III Ronda)
  { id: 'P15-1', fecha: 15, homeTeamId: 'RAYADO', awayTeamId: 'AMARILLO', homeGoals: 0, awayGoals: 2, isPlayed: true, status: 'FINALIZADO', dateStr: '22 de Septiembre' },
  { id: 'P15-2', fecha: 15, homeTeamId: 'BLANCO', awayTeamId: 'VERDE', homeGoals: 1, awayGoals: 3, isPlayed: true, status: 'FINALIZADO', dateStr: '22 de Septiembre' },
  { id: 'P15-3', fecha: 15, homeTeamId: 'ROJO', awayTeamId: 'AZUL', homeGoals: 1, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '22 de Septiembre' },
  { id: 'P15-4', fecha: 15, homeTeamId: 'NEGRO', awayTeamId: 'NARANJA', homeGoals: 1, awayGoals: 2, isPlayed: true, status: 'FINALIZADO', dateStr: '22 de Septiembre' },

  // FECHA 16 (24 de Septiembre - 2. FECHA III Ronda)
  {
    id: 'P16-1',
    fecha: 16,
    homeTeamId: 'BLANCO',
    awayTeamId: 'NARANJA',
    homeGoals: 1,
    awayGoals: 4,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '24 de Septiembre',
    attendance: {
      homePlayerIds: [458, 459, 460, 461, 462, 463, 464], // Excluye 457 (Donaldo Morales - No asiste)
      awayPlayerIds: [425, 427, 428, 429, 430, 431, 432, 469], // Incluye 469 (Leder Ruiz #56); excluye 426 (Carlos Figueroa)
    },
  },
  { id: 'P16-2', fecha: 16, homeTeamId: 'AMARILLO', awayTeamId: 'AZUL', homeGoals: 2, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '24 de Septiembre' },
  {
    id: 'P16-3',
    fecha: 16,
    homeTeamId: 'RAYADO',
    awayTeamId: 'ROJO',
    homeGoals: 5,
    awayGoals: 2,
    isPlayed: true,
    status: 'FINALIZADO',
    dateStr: '24 de Septiembre',
    attendance: {
      homePlayerIds: [434, 435, 436, 437, 438, 439, 465], // Excluye 433 (Damian Moreno - EXC) y 440 (Fernando Humanez)
      awayPlayerIds: [441, 442, 443, 444, 445, 446, 447, 448],
    },
  },
  { id: 'P16-4', fecha: 16, homeTeamId: 'VERDE', awayTeamId: 'NEGRO', homeGoals: 0, awayGoals: 3, isPlayed: true, status: 'FINALIZADO', dateStr: '24 de Septiembre' },

  // FECHA 17 (29 de Septiembre - 3. FECHA III Ronda)
  { id: 'P17-1', fecha: 17, homeTeamId: 'BLANCO', awayTeamId: 'NEGRO', homeGoals: 1, awayGoals: 2, isPlayed: true, status: 'FINALIZADO', dateStr: '29 de Septiembre' },
  { id: 'P17-2', fecha: 17, homeTeamId: 'RAYADO', awayTeamId: 'AZUL', homeGoals: 6, awayGoals: 3, isPlayed: true, status: 'FINALIZADO', dateStr: '29 de Septiembre' },
  { id: 'P17-3', fecha: 17, homeTeamId: 'AMARILLO', awayTeamId: 'ROJO', homeGoals: 1, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '29 de Septiembre' },
  { id: 'P17-4', fecha: 17, homeTeamId: 'VERDE', awayTeamId: 'NARANJA', homeGoals: 2, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '29 de Septiembre' },

  // FECHA 18 (1 de Octubre - 4. FECHA III Ronda)
  { id: 'P18-1', fecha: 18, homeTeamId: 'RAYADO', awayTeamId: 'BLANCO', homeGoals: 2, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '1 de Octubre' },
  { id: 'P18-2', fecha: 18, homeTeamId: 'VERDE', awayTeamId: 'AZUL', homeGoals: 1, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '1 de Octubre' },
  { id: 'P18-3', fecha: 18, homeTeamId: 'AMARILLO', awayTeamId: 'NARANJA', homeGoals: 0, awayGoals: 2, isPlayed: true, status: 'FINALIZADO', dateStr: '1 de Octubre' },
  { id: 'P18-4', fecha: 18, homeTeamId: 'ROJO', awayTeamId: 'NEGRO', homeGoals: 3, awayGoals: 2, isPlayed: true, status: 'FINALIZADO', dateStr: '1 de Octubre' },

  // FECHA 19 (6 de Octubre - 5. FECHA III Ronda)
  { id: 'P19-1', fecha: 19, homeTeamId: 'AZUL', awayTeamId: 'NEGRO', homeGoals: 5, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '6 de Octubre' },
  { id: 'P19-2', fecha: 19, homeTeamId: 'AMARILLO', awayTeamId: 'BLANCO', homeGoals: 4, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '6 de Octubre' },
  { id: 'P19-3', fecha: 19, homeTeamId: 'VERDE', awayTeamId: 'ROJO', homeGoals: 5, awayGoals: 2, isPlayed: true, status: 'FINALIZADO', dateStr: '6 de Octubre' },
  { id: 'P19-4', fecha: 19, homeTeamId: 'RAYADO', awayTeamId: 'NARANJA', homeGoals: 2, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '6 de Octubre' },

  // FECHA 20 (8 de Octubre - 6. FECHA III Ronda)
  { id: 'P20-1', fecha: 20, homeTeamId: 'RAYADO', awayTeamId: 'VERDE', homeGoals: 0, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '8 de Octubre' },
  { id: 'P20-2', fecha: 20, homeTeamId: 'ROJO', awayTeamId: 'NARANJA', homeGoals: 1, awayGoals: 4, isPlayed: true, status: 'FINALIZADO', dateStr: '8 de Octubre' },
  { id: 'P20-3', fecha: 20, homeTeamId: 'NEGRO', awayTeamId: 'AMARILLO', homeGoals: 0, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '8 de Octubre' },
  { id: 'P20-4', fecha: 20, homeTeamId: 'BLANCO', awayTeamId: 'AZUL', homeGoals: 0, awayGoals: 5, isPlayed: true, status: 'FINALIZADO', dateStr: '8 de Octubre' },

  // FECHA 21 (13 de Octubre - 7. FECHA III Ronda)
  { id: 'P21-1', fecha: 21, homeTeamId: 'VERDE', awayTeamId: 'AMARILLO', homeGoals: 7, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '13 de Octubre' },
  { id: 'P21-2', fecha: 21, homeTeamId: 'NEGRO', awayTeamId: 'RAYADO', homeGoals: 1, awayGoals: 4, isPlayed: true, status: 'FINALIZADO', dateStr: '13 de Octubre' },
  { id: 'P21-3', fecha: 21, homeTeamId: 'ROJO', awayTeamId: 'BLANCO', homeGoals: 1, awayGoals: 3, isPlayed: true, status: 'FINALIZADO', dateStr: '13 de Octubre' },
  { id: 'P21-4', fecha: 21, homeTeamId: 'AZUL', awayTeamId: 'NARANJA', homeGoals: 3, awayGoals: 4, isPlayed: true, status: 'FINALIZADO', dateStr: '13 de Octubre' },

  // IV RONDA (FECHAS 22 a 28)
  // FECHA 22 (15 de Octubre - 1. FECHA IV Ronda)
  { id: 'P22-1', fecha: 22, homeTeamId: 'VERDE', awayTeamId: 'AZUL', homeGoals: 1, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '15 de Octubre' },
  { id: 'P22-2', fecha: 22, homeTeamId: 'RAYADO', awayTeamId: 'NARANJA', homeGoals: 0, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '15 de Octubre' },
  { id: 'P22-3', fecha: 22, homeTeamId: 'AMARILLO', awayTeamId: 'NEGRO', homeGoals: 2, awayGoals: 2, isPlayed: true, status: 'FINALIZADO', dateStr: '15 de Octubre' },
  { id: 'P22-4', fecha: 22, homeTeamId: 'BLANCO', awayTeamId: 'ROJO', homeGoals: 4, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '15 de Octubre' },

  // FECHA 23 (20 de Octubre - 2. FECHA IV Ronda)
  { id: 'P23-1', fecha: 23, homeTeamId: 'NEGRO', awayTeamId: 'VERDE', homeGoals: 1, awayGoals: 3, isPlayed: true, status: 'FINALIZADO', dateStr: '20 de Octubre' },
  { id: 'P23-2', fecha: 23, homeTeamId: 'BLANCO', awayTeamId: 'NARANJA', homeGoals: 2, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '20 de Octubre' },
  { id: 'P23-3', fecha: 23, homeTeamId: 'RAYADO', awayTeamId: 'AZUL', homeGoals: 2, awayGoals: 4, isPlayed: true, status: 'FINALIZADO', dateStr: '20 de Octubre' },
  { id: 'P23-4', fecha: 23, homeTeamId: 'AMARILLO', awayTeamId: 'ROJO', homeGoals: 1, awayGoals: 2, isPlayed: true, status: 'FINALIZADO', dateStr: '20 de Octubre' },

  // FECHA 24 (22 de Octubre - 3. FECHA IV Ronda)
  { id: 'P24-1', fecha: 24, homeTeamId: 'RAYADO', awayTeamId: 'ROJO', homeGoals: 2, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '22 de Octubre' },
  { id: 'P24-2', fecha: 24, homeTeamId: 'NEGRO', awayTeamId: 'BLANCO', homeGoals: 2, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '22 de Octubre' },
  { id: 'P24-3', fecha: 24, homeTeamId: 'VERDE', awayTeamId: 'NARANJA', homeGoals: 1, awayGoals: 2, isPlayed: true, status: 'FINALIZADO', dateStr: '22 de Octubre' },
  { id: 'P24-4', fecha: 24, homeTeamId: 'AZUL', awayTeamId: 'AMARILLO', homeGoals: 1, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '22 de Octubre' },

  // FECHA 25 (27 de Octubre - 4. FECHA IV Ronda)
  { id: 'P25-1', fecha: 25, homeTeamId: 'VERDE', awayTeamId: 'AMARILLO', homeGoals: 0, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '27 de Octubre' },
  { id: 'P25-2', fecha: 25, homeTeamId: 'ROJO', awayTeamId: 'NEGRO', homeGoals: 0, awayGoals: 2, isPlayed: true, status: 'FINALIZADO', dateStr: '27 de Octubre' },
  { id: 'P25-3', fecha: 25, homeTeamId: 'NARANJA', awayTeamId: 'AZUL', homeGoals: 1, awayGoals: 3, isPlayed: true, status: 'FINALIZADO', dateStr: '27 de Octubre' },
  { id: 'P25-4', fecha: 25, homeTeamId: 'RAYADO', awayTeamId: 'BLANCO', homeGoals: 1, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '27 de Octubre' },

  // FECHA 26 (28 y 29 de Octubre - 5. FECHA IV Ronda)
  { id: 'P26-1', fecha: 26, homeTeamId: 'AZUL', awayTeamId: 'ROJO', homeGoals: 10, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '28 de Octubre' },
  { id: 'P26-2', fecha: 26, homeTeamId: 'RAYADO', awayTeamId: 'NEGRO', homeGoals: 0, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '29 de Octubre' },
  { id: 'P26-3', fecha: 26, homeTeamId: 'BLANCO', awayTeamId: 'VERDE', homeGoals: 1, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '29 de Octubre' },
  { id: 'P26-4', fecha: 26, homeTeamId: 'AMARILLO', awayTeamId: 'NARANJA', homeGoals: 2, awayGoals: 4, isPlayed: true, status: 'FINALIZADO', dateStr: '29 de Octubre' },

  // FECHA 27 (3 de Noviembre - 6. FECHA IV Ronda)
  { id: 'P27-1', fecha: 27, homeTeamId: 'NARANJA', awayTeamId: 'NEGRO', homeGoals: 1, awayGoals: 2, isPlayed: true, status: 'FINALIZADO', dateStr: '3 de Noviembre' },
  { id: 'P27-2', fecha: 27, homeTeamId: 'ROJO', awayTeamId: 'VERDE', homeGoals: 6, awayGoals: 5, isPlayed: true, status: 'FINALIZADO', dateStr: '3 de Noviembre' },
  { id: 'P27-3', fecha: 27, homeTeamId: 'AMARILLO', awayTeamId: 'RAYADO', homeGoals: 1, awayGoals: 5, isPlayed: true, status: 'FINALIZADO', dateStr: '3 de Noviembre' },
  { id: 'P27-4', fecha: 27, homeTeamId: 'AZUL', awayTeamId: 'BLANCO', homeGoals: 1, awayGoals: 2, isPlayed: true, status: 'FINALIZADO', dateStr: '3 de Noviembre' },

  // FECHA 28 (5 de Noviembre - 7. FECHA IV Ronda)
  { id: 'P28-1', fecha: 28, homeTeamId: 'BLANCO', awayTeamId: 'AMARILLO', homeGoals: 1, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '5 de Noviembre' },
  { id: 'P28-2', fecha: 28, homeTeamId: 'ROJO', awayTeamId: 'NARANJA', homeGoals: 2, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '5 de Noviembre' },
  { id: 'P28-3', fecha: 28, homeTeamId: 'AZUL', awayTeamId: 'NEGRO', homeGoals: 3, awayGoals: 2, isPlayed: true, status: 'FINALIZADO', dateStr: '5 de Noviembre' },
  { id: 'P28-4', fecha: 28, homeTeamId: 'VERDE', awayTeamId: 'RAYADO', homeGoals: 2, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '5 de Noviembre' },

  // V RONDA (FECHAS 29 a 35)
  // FECHA 29 (10 de Noviembre - 1. FECHA V Ronda)
  { id: 'P29-1', fecha: 29, homeTeamId: 'AMARILLO', awayTeamId: 'NARANJA', homeGoals: 3, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '10 de Noviembre' },
  { id: 'P29-2', fecha: 29, homeTeamId: 'ROJO', awayTeamId: 'VERDE', homeGoals: 3, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '10 de Noviembre' },
  { id: 'P29-3', fecha: 29, homeTeamId: 'RAYADO', awayTeamId: 'NEGRO', homeGoals: 2, awayGoals: 2, isPlayed: true, status: 'FINALIZADO', dateStr: '10 de Noviembre' },
  { id: 'P29-4', fecha: 29, homeTeamId: 'BLANCO', awayTeamId: 'AZUL', homeGoals: 3, awayGoals: 7, isPlayed: true, status: 'FINALIZADO', dateStr: '10 de Noviembre' },

  // FECHA 30 (17 de Noviembre - 2. FECHA V Ronda)
  { id: 'P30-1', fecha: 30, homeTeamId: 'VERDE', awayTeamId: 'AZUL', homeGoals: 1, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '17 de Noviembre' },
  { id: 'P30-2', fecha: 30, homeTeamId: 'AMARILLO', awayTeamId: 'NEGRO', homeGoals: 4, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '17 de Noviembre' },
  { id: 'P30-3', fecha: 30, homeTeamId: 'BLANCO', awayTeamId: 'ROJO', homeGoals: 2, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '17 de Noviembre' },
  { id: 'P30-4', fecha: 30, homeTeamId: 'RAYADO', awayTeamId: 'NARANJA', homeGoals: 3, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '17 de Noviembre' },

  // FECHA 31 (19 de Noviembre - 3. FECHA V Ronda)
  { id: 'P31-1', fecha: 31, homeTeamId: 'NEGRO', awayTeamId: 'NARANJA', homeGoals: 4, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '19 de Noviembre' },
  { id: 'P31-2', fecha: 31, homeTeamId: 'BLANCO', awayTeamId: 'VERDE', homeGoals: 1, awayGoals: 4, isPlayed: true, status: 'FINALIZADO', dateStr: '19 de Noviembre' },
  { id: 'P31-3', fecha: 31, homeTeamId: 'RAYADO', awayTeamId: 'AMARILLO', homeGoals: 3, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '19 de Noviembre' },
  { id: 'P31-4', fecha: 31, homeTeamId: 'ROJO', awayTeamId: 'AZUL', homeGoals: 0, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '19 de Noviembre' },

  // FECHA 32 (24 de Noviembre - 4. FECHA V Ronda)
  { id: 'P32-1', fecha: 32, homeTeamId: 'AMARILLO', awayTeamId: 'VERDE', homeGoals: 1, awayGoals: 3, isPlayed: true, status: 'FINALIZADO', dateStr: '24 de Noviembre' },
  { id: 'P32-2', fecha: 32, homeTeamId: 'ROJO', awayTeamId: 'RAYADO', homeGoals: 0, awayGoals: 3, isPlayed: true, status: 'FINALIZADO', dateStr: '24 de Noviembre' },
  { id: 'P32-3', fecha: 32, homeTeamId: 'AZUL', awayTeamId: 'NARANJA', homeGoals: 6, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '24 de Noviembre' },
  { id: 'P32-4', fecha: 32, homeTeamId: 'BLANCO', awayTeamId: 'NEGRO', homeGoals: 0, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '24 de Noviembre' },

  // FECHA 33 (26 de Noviembre - 5. FECHA V Ronda)
  { id: 'P33-1', fecha: 33, homeTeamId: 'BLANCO', awayTeamId: 'RAYADO', homeGoals: 1, awayGoals: 0, isPlayed: true, status: 'FINALIZADO', dateStr: '26 de Noviembre' },
  { id: 'P33-2', fecha: 33, homeTeamId: 'AMARILLO', awayTeamId: 'AZUL', homeGoals: 2, awayGoals: 6, isPlayed: true, status: 'FINALIZADO', dateStr: '26 de Noviembre' },
  { id: 'P33-3', fecha: 33, homeTeamId: 'ROJO', awayTeamId: 'NEGRO', homeGoals: 1, awayGoals: 1, isPlayed: true, status: 'FINALIZADO', dateStr: '26 de Noviembre' },
  { id: 'P33-4', fecha: 33, homeTeamId: 'NARANJA', awayTeamId: 'VERDE', homeGoals: 2, awayGoals: 4, isPlayed: true, status: 'FINALIZADO', dateStr: '26 de Noviembre' },
];

export const MATCHES_2026_2: Match[] = generateAllTournamentMatches(INITIAL_FECHAS_2026_2);
