import type { Lesson } from "../types";
import { lesson as c1_01_whatIsStock } from "./ch1-01-what-is-stock";
import { lesson as c1_02_companyAndListing } from "./ch1-02-company-and-listing";
import { lesson as c1_03_exchangeAndBroker } from "./ch1-03-exchange-and-broker";
import { lesson as c1_04_priceAndMarketCap } from "./ch1-04-price-and-market-cap";
import { lesson as c1_05_dividendsAndPerks } from "./ch1-05-dividends-and-perks";
import { lesson as c1_06_priceMovesAndRisk } from "./ch1-06-price-moves-and-risk";
import { lesson as c2_01_brokerageAccount } from "./ch2-01-brokerage-account";
import { lesson as c2_02_nisaAndTax } from "./ch2-02-nisa-and-tax";
import { lesson as c2_03_howToBuy } from "./ch2-03-how-to-buy";
import { lesson as c2_04_ordersAndBook } from "./ch2-04-orders-and-book";
import { lesson as c3_01_financialStatements } from "./ch3-01-financial-statements";
import { lesson as c3_02_per } from "./ch3-02-per";
import { lesson as c3_03_pbr } from "./ch3-03-pbr";
import { lesson as c3_04_roeAndYield } from "./ch3-04-roe-and-yield";
import { lesson as c4_01_candlesticks } from "./ch4-01-candlesticks";
import { lesson as c4_02_movingAverage } from "./ch4-02-moving-average";
import { lesson as c4_03_volume } from "./ch4-03-volume";
import { lesson as c5_01_diversification } from "./ch5-01-diversification";
import { lesson as c5_02_longTermAndDca } from "./ch5-02-long-term-and-dca";
import { lesson as c5_03_fundsAndEtf } from "./ch5-03-funds-and-etf";
import { lesson as c5_04_investorPsychology } from "./ch5-04-investor-psychology";
import { lesson as c6_01_ratesAndFx } from "./ch6-01-rates-and-fx";
import { lesson as c6_02_usStocks } from "./ch6-02-us-stocks";
import { lesson as c6_03_marginTrading } from "./ch6-03-margin-trading";

/** 講座の順番どおりに並べた全記事。新しい記事はここに追加する。 */
export const lessons: Lesson[] = [
  c1_01_whatIsStock,
  c1_02_companyAndListing,
  c1_03_exchangeAndBroker,
  c1_04_priceAndMarketCap,
  c1_05_dividendsAndPerks,
  c1_06_priceMovesAndRisk,
  c2_01_brokerageAccount,
  c2_02_nisaAndTax,
  c2_03_howToBuy,
  c2_04_ordersAndBook,
  c3_01_financialStatements,
  c3_02_per,
  c3_03_pbr,
  c3_04_roeAndYield,
  c4_01_candlesticks,
  c4_02_movingAverage,
  c4_03_volume,
  c5_01_diversification,
  c5_02_longTermAndDca,
  c5_03_fundsAndEtf,
  c5_04_investorPsychology,
  c6_01_ratesAndFx,
  c6_02_usStocks,
  c6_03_marginTrading,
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
