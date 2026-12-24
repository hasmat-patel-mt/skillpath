import { getCollection, type CollectionEntry } from 'astro:content';
import { TRACKS } from '../data/tracks';

export type TrackLesson = CollectionEntry<'trackLessons'>;

/** Every course with its lessons in order. A lesson id is "<course id>/<file name>". */
export async function getTracks() {
  const all = await getCollection('trackLessons');
  return TRACKS.map((track) => ({
    ...track,
    lessons: all.filter((l) => l.id.startsWith(`${track.id}/`)).sort((a, b) => a.data.order - b.data.order),
  }));
}
