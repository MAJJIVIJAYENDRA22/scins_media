const http = require('http');

function get(path) {
  return new Promise((resolve) => {
    http.get('http://localhost:3000' + path, (res) => {
      let raw = ''; res.on('data', c => raw += c);
      res.on('end', () => {
        try { resolve(JSON.parse(raw)); } catch { resolve(null); }
      });
    });
  });
}

(async () => {
  for (const confId of [1, 2, 3]) {
    const res = await get('/api/v1/registration-categories?conference_id=' + confId);
    console.log('=== Conference ' + confId + ' Categories (' + (res?.data?.length || 0) + ') ===');
    (res?.data || []).forEach(cat => {
      console.log('[' + cat.id + '] ' + cat.name + ' - Price: ' + cat.price + ' ' + (cat.currency || 'USD') + ', EarlyBird: ' + cat.early_bird_price + ', Tiers: T1=' + cat.tier1_price + ', T2=' + cat.tier2_price + ', T3=' + cat.tier3_price);
      if (cat.currency_prices && cat.currency_prices.length > 0) {
        console.log('   Multi-currency: ' + cat.currency_prices.map(cp => cp.currency + ': std=' + cp.price + ', early=' + cp.early_bird_price).join(' | '));
      }
    });
  }
})();
