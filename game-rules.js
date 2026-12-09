export const DEFAULT_NAMES = Object.freeze({ runner: 'Rakir', mother: 'Mummy', father: 'Papa' });
export const DIFFICULTIES = Object.freeze({
  easy: Object.freeze({ id: 'easy', label: 'Easy', speed: 0.72, spawnEvery: 1.65, targetMeters: 1000, lives: 5 }),
  hard: Object.freeze({ id: 'hard', label: 'Hard', speed: 1.12, spawnEvery: 1.02, targetMeters: 1000, lives: 3 })
});
export function normalizeNames(input = {}) {
  const clean = value => typeof value === 'string' ? value.trim().slice(0, 18) : '';
  return {
    runner: clean(input.runner) || DEFAULT_NAMES.runner,
    mother: clean(input.mother) || DEFAULT_NAMES.mother,
    father: clean(input.father) || DEFAULT_NAMES.father
  };
}
export function pickDifficulty(id) { return DIFFICULTIES[id] || DIFFICULTIES.easy; }
