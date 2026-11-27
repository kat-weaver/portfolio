/**
 * ==============================================================================
 * KATHERINE WEAVER — REPORTING CLIPS DATA
 * ==============================================================================
 * 
 * HOW TO ADD A NEW STORY:
 * Copy this template and paste it at the top of the ARTICLES array:
 * 
 * {
 *   title: "Article Headline Here",
 *   publication: "The Chicago Tribune",
 *   date: "Month Day, Year",
 *   url: "https://direct-link-to-article.com",
 *   tags: ["environment", "investigation"] // Allowed: environment, health, science, politics, investigation, data, features
 * },
 * ==============================================================================
 */

const ARTICLES = [
  {
    title: "How Shell\u2019s cracker has polluted more than permitted with no new fines for three years",
    publication: "Pittsburgh's Public Source",
    date: "March 19, 2026",
    url: "https://www.publicsource.org/beaver-county-shell-cracker-pollution-exceeds-permits-no-new-fines/",
    tags: ["environment", "investigation", "data"]
  },
  {
    title: "The NFL Draft is juicing Pittsburgh\u2019s short-term rental market \u2014 but for how long?",
    publication: "Pittsburgh's Public Source",
    date: "February 5, 2026",
    url: "https://www.publicsource.org/pittsburgh-short-term-rental-bookings-spike-nfl-draft-approaches/",
    tags: ["data"]
  },
  {
    title: "500 show for training in rapid response to ICE in Pittsburgh",
    publication: "Pittsburgh's Public Source",
    date: "January 21, 2026",
    url: "https://www.publicsource.org/frontline-dignity-pittsburgh-immigration-enforcement-response-training/",
    tags: ["politics"]
  },
  {
    title: "Hearing on Shell\u2019s Beaver County cracker plant brings out economic benefits and health concerns",
    publication: "Pittsburgh's Public Source",
    date: "January 9, 2026",
    url: "https://www.publicsource.org/shell-polymers-cracker-permit-hearing/",
    tags: ["environment", "politics"]
  },
  {
    title: "Researchers at Endeavor Health, Northwestern create AI tool to help identify dangerous respiratory syndrome",
    publication: "The Chicago Tribune",
    date: "August 28, 2025",
    url: "https://www.chicagotribune.com/2025/08/28/ai-respiratory-syndrome-northwestern-endeavor/",
    tags: ["health"]
  },
  {
    title: "New database catalogs plant species in latest effort to restore prairies",
    publication: "The Chicago Tribune",
    date: "August 23, 2025",
    url: "https://www.chicagotribune.com/2025/08/23/prairie-plant-species-database/",
    tags: ["features", "environment"]
  },
  {
    title: "Weiss hospital, set to lose Medicare funding this weekend, appears closed. Supporters to rally this afternoon.",
    publication: "The Chicago Tribune",
    date: "August 8, 2025",
    url: "https://www.chicagotribune.com/2025/08/08/weiss-hospital-closure-medicare/",
    tags: ["health"]
  },
  {
    title: "Air quality alerts issued across Illinois as Chicago ranks worst in the world. But how safe are you inside your home?",
    publication: "The Chicago Tribune",
    date: "August 2, 2025",
    url: "https://www.chicagotribune.com/2025/07/31/air-quality-alert-chicago/",
    tags: ["health", "environment", "science"]
  },
  {
    title: "New Fisher House to serve families of veterans and active military members who are receiving medical care",
    publication: "The Chicago Tribune",
    date: "July 30, 2025",
    url: "https://www.chicagotribune.com/2025/07/29/fisher-house-north-chicago/",
    tags: ["health"]
  },
  {
    title: "Rush temporarily loses air conditioning, forcing ER to go on bypass and appointments to be canceled",
    publication: "The Chicago Tribune",
    date: "July 28, 2025",
    url: "https://www.chicagotribune.com/2025/07/28/rush-air-conditioning/",
    tags: ["health"]
  },
  {
    title: "Hundreds march in Chicago Disability Pride Parade that celebrates diversity, demands accessibility",
    publication: "The Chicago Tribune",
    date: "July 26, 2025",
    url: "https://www.chicagotribune.com/2025/07/26/hundreds-march-in-chicago-disability-pride-parade-that-celebrates-diversity-demands-accessibility/",
    tags: ["politics", "features"]
  },
  {
    title: "Groups that support LGBTQ+ individuals brace for funding cuts that could affect HIV care, prevention",
    publication: "The Chicago Tribune",
    date: "July 23, 2025",
    url: "https://www.chicagotribune.com/2025/07/23/hiv-funding-cuts/",
    tags: ["politics", "features"]
  },
  {
    title: "Little Village buildings spray-painted with swastikas, pro-ICE statement",
    publication: "The Chicago Tribune",
    date: "July 21, 2025",
    url: "https://www.chicagotribune.com/2025/07/20/little-village-buildings-swastikas-vandalism/",
    tags: ["politics"]
  },
  {
    title: "Northwestern Medicine research finding opens the door to a viral link to Parkinson\u2019s disease",
    publication: "The Chicago Tribune",
    date: "July 17, 2025",
    url: "https://www.chicagotribune.com/2025/07/16/northwestern-lab-parkinsons/",
    tags: ["health", "science"]
  },
  {
    title: "Rains hold off until after NASCAR race but outcome is the same as Shane van Gisbergen wins again",
    publication: "The Chicago Tribune",
    date: "July 7, 2025",
    url: "https://www.chicagotribune.com/2025/07/06/nascar-chicago-street-race-sunday/",
    tags: ["features"]
  },
  {
    title: "Amid celebration, Pride Parade calls for resistance to federal incursions on LGBTQ+ rights",
    publication: "The Chicago Tribune",
    date: "June 29, 2025",
    url: "https://www.chicagotribune.com/2025/06/29/chicago-pride-parade-2025/",
    tags: ["politics", "features"]
  },
  {
    title: "Public health officials confirm state\u2019s first human West Nile case of the year",
    publication: "The Chicago Tribune",
    date: "June 24, 2025",
    url: "https://www.chicagotribune.com/2025/06/24/public-health-officials-confirm-states-first-human-west-nile-case-of-the-year/",
    tags: ["health"]
  },
  {
    title: "Life of the Unsound Mind",
    publication: "The Chicago Maroon",
    date: "May 18, 2025",
    url: "https://chicagomaroon.com/47659/viewpoints/column/life-of-the-unsound-mind/",
    tags: ["features"]
  },
  {
    title: "SEC Drops Charges Against UChicago Trustee\u2019s Crypto Trading Firm",
    publication: "The Chicago Maroon",
    date: "April 10, 2025",
    url: "https://chicagomaroon.com/46949/news/sec-drops-charges-against-uchicago-trustees-crypto-trading-firm/",
    tags: ["politics"]
  },
  {
    title: "Protesters and Police Clash as Protesters Lock Cobb Gate, Police Arrest Three",
    publication: "The Chicago Maroon",
    date: "October 11, 2024",
    url: "https://chicagomaroon.com/44211/news/protesters-and-police-clash-as-protesters-lock-cobb-gate-police-arrest-three/",
    tags: ["politics"]
  },
  {
    title: "UChicago United for Palestine Retrospective",
    publication: "The Chicago Maroon",
    date: "September 23, 2024",
    url: "https://chicagomaroon.com/43956/news/uchicago-united-for-palestine-2023-24/",
    tags: ["politics", "features"]
  },
  {
    title: "On Patience and Accessibility: An Elevator Pitch",
    publication: "The Chicago Maroon",
    date: "November 1, 2022",
    url: "https://chicagomaroon.com/37112/viewpoints/column/on-patience-and-accessibility-an-elevator-pitch/",
    tags: ["features"]
  },
];
