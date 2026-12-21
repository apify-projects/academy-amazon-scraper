import { CheerioCrawler } from '@crawlee/cheerio';
import { Actor, log } from 'apify';

import { BASE_URL, labels } from './constants.js';
import { router } from './routes.js';

await Actor.init();

// `apify run` fills in the input from the defaults in the input schema
const { keyword } = await Actor.getInput();

const proxyConfiguration = await Actor.createProxyConfiguration({
    groups: ['RESIDENTIAL'],
    // Without this, Amazon shows prices in the currency of the proxy's country
    countryCode: 'US',
});

const crawler = new CheerioCrawler({
    proxyConfiguration,
    maxRequestRetries: 10,
    requestHandler: router,
});

log.info('Starting the crawl.');
await crawler.run([
    {
        url: `${BASE_URL}/s/ref=nb_sb_noss?url=search-alias%3Daps&field-keywords=${encodeURIComponent(keyword)}`,
        label: labels.START,
        userData: { keyword },
    },
]);
log.info('Crawl finished.');

await Actor.exit();
