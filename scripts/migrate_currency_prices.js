// scripts/migrate_currency_prices.js
const fs = require('fs');
const path = require('path');

const CATS_FILE = path.join(__dirname, '..', 'database', 'local_categories.json');
const CONFS_FILE = path.join(__dirname, '..', 'database', 'local_conferences.json');

function generateCurrencyPrices(cat) {
  if (Array.isArray(cat.currency_prices) && cat.currency_prices.length > 0) {
    return cat.currency_prices;
  }

  const p = Number(cat.price ?? cat.standard_fee ?? cat.industry_price ?? cat.tier3_price ?? 799) || 799;
  const eb = Number(cat.early_bird_price ?? cat.early_bird_fee ?? cat.tier1_price ?? (p > 100 ? p - 100 : p)) || (p > 100 ? p - 100 : p);
  const t2 = Number(cat.tier2_price ?? Math.round((eb + p) / 2)) || Math.round((eb + p) / 2);

  // Derive EUR and GBP based on standard exchange rates
  const eurEb = Math.round(eb * 0.92);
  const eurT2 = Math.round(t2 * 0.92);
  const eurT3 = Math.round(p * 0.92);

  const gbpEb = Math.round(eb * 0.79);
  const gbpT2 = Math.round(t2 * 0.79);
  const gbpT3 = Math.round(p * 0.79);

  return [
    {
      currency: 'USD',
      price: p,
      early_bird_price: eb,
      tier1_price: eb,
      tier2_price: t2,
      tier3_price: p
    },
    {
      currency: 'EUR',
      price: eurT3,
      early_bird_price: eurEb,
      tier1_price: eurEb,
      tier2_price: eurT2,
      tier3_price: eurT3
    },
    {
      currency: 'GBP',
      price: gbpT3,
      early_bird_price: gbpEb,
      tier1_price: gbpEb,
      tier2_price: gbpT2,
      tier3_price: gbpT3
    }
  ];
}

// 1. Migrate local_categories.json
if (fs.existsSync(CATS_FILE)) {
  const cats = JSON.parse(fs.readFileSync(CATS_FILE, 'utf8'));
  let updatedCats = 0;
  cats.forEach(c => {
    if (!c.currency_prices || c.currency_prices.length === 0) {
      c.currency_prices = generateCurrencyPrices(c);
      updatedCats++;
    }
  });
  fs.writeFileSync(CATS_FILE, JSON.stringify(cats, null, 2), 'utf8');
  console.log(`[migrate] Updated ${updatedCats} categories in ${CATS_FILE}`);
}

// 2. Migrate local_conferences.json
if (fs.existsSync(CONFS_FILE)) {
  const confs = JSON.parse(fs.readFileSync(CONFS_FILE, 'utf8'));
  let updatedConfs = 0;
  confs.forEach(conf => {
    if (Array.isArray(conf.categories)) {
      conf.categories.forEach(c => {
        if (!c.currency_prices || c.currency_prices.length === 0) {
          c.currency_prices = generateCurrencyPrices(c);
        }
      });
      updatedConfs++;
    }
  });
  fs.writeFileSync(CONFS_FILE, JSON.stringify(confs, null, 2), 'utf8');
  console.log(`[migrate] Updated categories in ${updatedConfs} conferences in ${CONFS_FILE}`);
}

console.log('[migrate] Migration complete!');
