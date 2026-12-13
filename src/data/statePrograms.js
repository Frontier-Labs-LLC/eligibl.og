/**
 * State program loader.
 * Returns state-specific programs for the given 2-letter state code.
 *
 * North Carolina has a hand-written catalog (nc-programs.js). Every other
 * state and DC gets its six headline programs built from stateFacts.js.
 * A file in state-catalogs/ is appended after those programs when it is
 * imported from stateCatalog.js. A missing file leaves the headlines in
 * place. City programs are included for the whole state.
 */

import NC_PROGRAMS from './nc-programs';
import STATE_FACTS from './stateFacts';
import { buildStatePrograms } from './stateProgramBuilder';
import { presentCatalogs, screeningProgramsFromCatalogs } from './stateCatalog';

const cache = new Map();

function headlinePrograms(stateCode) {
  switch (stateCode) {
    case 'NC': return NC_PROGRAMS;
    default: {
      if (!STATE_FACTS[stateCode]) return [];
      if (!cache.has(stateCode)) cache.set(stateCode, buildStatePrograms(stateCode));
      return cache.get(stateCode);
    }
  }
}

/**
 * @param {string} stateCode
 * @param {{ catalogs?: object[] }} [options] Pass `catalogs` in tests. Omit it
 *   to use the catalogs imported in this worktree.
 */
export function getStatePrograms(stateCode, options = {}) {
  const headlines = headlinePrograms(stateCode);
  const catalogs = options.catalogs === undefined ? presentCatalogs : options.catalogs;
  const extras = screeningProgramsFromCatalogs(stateCode, catalogs, headlines);
  if (extras.length === 0) return headlines;
  return [...headlines, ...extras];
}

/** Every state program in the catalog, across all states. */
export function getAllStatePrograms() {
  return Object.keys(STATE_FACTS).flatMap((code) => getStatePrograms(code));
}

/** Number of states (plus DC) with programs in the catalog. */
export const STATE_COUNT = Object.keys(STATE_FACTS).length;
