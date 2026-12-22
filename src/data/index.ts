import type { Locale } from '../i18n/config';
import * as fa from './site';
import * as en from './site.en';

export type { Product, Service, Course, Event, Post, Pair, Link } from './site';

export function getContent(lang: Locale) {
  const c = lang === 'en' ? en : fa;
  return {
    products: c.products,
    services: c.services,
    courses: c.courses,
    events: c.events,
    posts: c.posts,
    units: c.units,
    coreValues: c.coreValues,
    audiences: c.audiences,
    team: c.team,
    milestones: c.milestones,
  };
}
