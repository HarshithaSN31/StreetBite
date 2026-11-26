const Database = require('better-sqlite3');
const assert = require('assert');

console.log('🔍 Testing All StreetBite Features as User & Tester...\n');

const db = new Database('streetbite.db');

// 1. Database Store Count
const placeCount = db.prepare('SELECT count(*) as count FROM places').get().count;
console.log(`[Feature 1: Store Inventory] Total places in database: ${placeCount}`);
assert(placeCount >= 20, `Expected at least 20 stores, found ${placeCount}`);

// 2. Search All Places (No query)
const allPlaces = db.prepare(`
  SELECT p.*, AVG(r.rating) as rating_avg, COUNT(r.id) as review_count
  FROM places p
  LEFT JOIN reviews r ON p.id = r.place_id
  GROUP BY p.id
`).all();
console.log(`[Feature 2: Browse All] Retrieved ${allPlaces.length} places with ratings.`);
assert(allPlaces.length === placeCount, 'All places should be retrievable');

// 3. Search Specific Dishes (Indian Specialties)
const searchDishes = ['vada pav', 'pani puri', 'kathi roll', 'dosa', 'chai', 'girmit'];
searchDishes.forEach((dish) => {
  const matches = db.prepare(`
    SELECT DISTINCT p.name, p.locality
    FROM places p
    JOIN place_food_items pf ON p.id = pf.place_id
    JOIN food_items f ON pf.food_item_id = f.id
    WHERE LOWER(f.name) LIKE ? OR LOWER(p.name) LIKE ? OR LOWER(p.description) LIKE ?
  `).all(`%${dish}%`, `%${dish}%`, `%${dish}%`);
  console.log(`[Feature 3: Dish Search] Query "${dish}": Found ${matches.length} matching stalls (${matches.map(m => m.name).join(', ')})`);
  assert(matches.length > 0, `Search for "${dish}" should return at least 1 stall`);
});

// 4. Place Details Page Integrity
const samplePlaceIds = ['place-1', 'place-14', 'place-19', 'place-21', 'place-23', 'place-25', 'place-27'];
samplePlaceIds.forEach((pid) => {
  const place = db.prepare('SELECT * FROM places WHERE id = ?').get(pid);
  assert(place, `Place ${pid} must exist`);
  const foods = db.prepare(`
    SELECT pf.*, f.name as food_name
    FROM place_food_items pf
    JOIN food_items f ON pf.food_item_id = f.id
    WHERE pf.place_id = ?
  `).all(pid);
  const reviews = db.prepare('SELECT * FROM reviews WHERE place_id = ?').all(pid);
  console.log(`[Feature 4: Place Details] "${place.name}" (${place.locality}) -> ${foods.length} menu items, ${reviews.length} reviews`);
  assert(foods.length > 0, `Place ${pid} must have food items`);
});

// 5. Aspect Sentiment Analysis Integrity
const aspects = db.prepare(`
  SELECT ra.aspect, ra.sentiment, COUNT(*) as count
  FROM review_aspects ra
  GROUP BY ra.aspect, ra.sentiment
`).all();
console.log(`[Feature 5: Aspect Sentiment Mining] Mined ${aspects.length} aspect-sentiment associations.`);
assert(aspects.length > 0, 'Aspect sentiment records must exist');

// 6. Market Baskets for Apriori Mining
const baskets = db.prepare('SELECT count(*) as count FROM meal_baskets').get().count;
console.log(`[Feature 6: Apriori Baskets] Found ${baskets} customer meal transactions.`);
assert(baskets > 5, 'Meal baskets must exist for Apriori association mining');

// 7. FSSAI Food Safety Records
const fssai = db.prepare('SELECT count(*) as count FROM fssai_verifications').get().count;
console.log(`[Feature 7: Food Safety / FSSAI] Found ${fssai} verified food safety inspection records.`);
assert(fssai > 0, 'FSSAI records must exist');

console.log('\n🎉 ALL END-TO-END FEATURE INTEGRITY TESTS PASSED SUCCESSFULLY!');
