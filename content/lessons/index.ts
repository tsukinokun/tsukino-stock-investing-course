import type { Lesson } from "../types";
import { lesson as whatIsStock } from "./ch1-01-what-is-stock";
import { lesson as companyAndListing } from "./ch1-02-company-and-listing";
import { lesson as exchangeAndBroker } from "./ch1-03-exchange-and-broker";
import { lesson as priceAndMarketCap } from "./ch1-04-price-and-market-cap";
import { lesson as dividendsAndPerks } from "./ch1-05-dividends-and-perks";
import { lesson as priceMovesAndRisk } from "./ch1-06-price-moves-and-risk";

/** 講座の順番どおりに並べた全記事。新しい記事はここに追加する。 */
export const lessons: Lesson[] = [
  whatIsStock,
  companyAndListing,
  exchangeAndBroker,
  priceAndMarketCap,
  dividendsAndPerks,
  priceMovesAndRisk,
];

export function getLesson(slug: string) {
  return lessons.find((lesson) => lesson.slug === slug);
}

export function lessonsInChapter(chapter: number) {
  return lessons.filter((lesson) => lesson.chapter === chapter);
}

/** 前後の記事 */
export function neighbors(slug: string) {
  const i = lessons.findIndex((lesson) => lesson.slug === slug);
  return { prev: lessons[i - 1], next: lessons[i + 1] };
}
