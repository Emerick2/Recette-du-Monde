import { describe, expect, it, vi } from 'vitest';
import { AppServiceRecipe } from './app.service.recipe.js';

const createService = (hasAlreadyVoted: boolean) => {
  const service = Object.create(AppServiceRecipe.prototype) as AppServiceRecipe;
  const query = vi.fn().mockResolvedValue([[], []]);

  Object.defineProperty(service, 'connexion', {
    value: { query },
  });
  vi.spyOn(service, 'RecipeExists').mockResolvedValue(true);
  vi.spyOn(service, 'UserExistsAndHasTheRight').mockResolvedValue(17);
  vi.spyOn(service, 'UserHasAlreadyVoted').mockResolvedValue(hasAlreadyVoted);

  return { service, query };
};

describe('AppServiceRecipe RecipeRating', () => {
  it('inserts a rating and returns a response when the user has not voted', async () => {
    const { service, query } = createService(false);

    await expect(service.RecipeRating(4, 6, 'token')).resolves.toEqual({
      message: 'Note enregistrée.',
    });
    expect(query).toHaveBeenCalledWith(
      'INSERT INTO note (id_recette, id_auteur, note) VALUES (?, ?, ?)',
      [6, 17, 4],
    );
  });

  it('updates the existing rating when the user has already voted', async () => {
    const { service, query } = createService(true);

    await expect(service.RecipeRating(2, 6, 'token')).resolves.toEqual({
      message: 'Note mise à jour.',
    });
    expect(query).toHaveBeenCalledWith(
      'UPDATE note SET note = ? WHERE id_recette = ? AND id_auteur = ?',
      [2, 6, 17],
    );
  });
});
