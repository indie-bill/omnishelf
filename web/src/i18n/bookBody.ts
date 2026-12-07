/**
 * Portuguese book-body translation lookup. The translation lives in a separate
 * collection so it never appears in the English library. Astro's glob loader
 * strips dots from ids, so `adventures-of-huckleberry-finn.pt.md` becomes
 * `adventures-of-huckleberry-finnpt`; both forms are accepted here.
 */
import { getCollection, render } from 'astro:content';

export async function getBookBodyPt(id: string) {
  const all = await getCollection('bookTranslationsPt');
  const match =
    all.find((candidate) => candidate.id === `${id}pt`) ??
    all.find((candidate) => candidate.id === `${id}.pt`);
  if (!match) return null;
  const { Content } = await render(match);
  return Content;
}
