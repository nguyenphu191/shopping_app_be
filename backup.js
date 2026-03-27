/**
 * BACKUP SCRIPT — FuFu Shopping App
 * ==================================
 * Xuất toàn bộ dữ liệu MongoDB ra file JSON.
 *
 * Sử dụng:
 *   node backup.js            → lưu vào backup/backup_<timestamp>/
 *   node backup.js --out ./my_backup  → chỉ định thư mục đầu ra
 *
 * Khôi phục:
 *   node restore.js ./backup/backup_2024-01-01T00-00-00/
 */

const mongoose = require('mongoose');
const fs       = require('fs');
const path     = require('path');

const User     = require('./models/UserModel');
const Product  = require('./models/ProductModel');
const Order    = require('./models/OrderModel');
const Cart     = require('./models/CartModel');
const Review   = require('./models/ReviewModel');
const Counter  = require('./models/Counter');

const MONGO_URI = 'mongodb://localhost:27017/shopping_app';

// ── Resolve output dir ────────────────────────────────────────────────────────
const outArgIdx = process.argv.indexOf('--out');
let outDir;
if (outArgIdx !== -1 && process.argv[outArgIdx + 1]) {
  outDir = path.resolve(process.argv[outArgIdx + 1]);
} else {
  const ts = new Date().toISOString().replace(/:/g, '-').replace(/\..+/, '');
  outDir = path.resolve(__dirname, 'backup', `backup_${ts}`);
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

async function exportCollection(Model, filename) {
  const docs = await Model.find({}).lean();
  const filePath = path.join(outDir, filename);
  fs.writeFileSync(filePath, JSON.stringify(docs, null, 2), 'utf8');
  console.log(`  ✓  ${filename.padEnd(22)} — ${docs.length} bản ghi`);
  return docs.length;
}

// ── Main ──────────────────────────────────────────────────────────────────────
async function main() {
  console.log('\n📦  FuFu Shopping — Backup Script');
  console.log('===================================');
  console.log(`  📁  Thư mục: ${outDir}\n`);

  try {
    await mongoose.connect(MONGO_URI);
    console.log('  ✓  Đã kết nối MongoDB\n');

    ensureDir(outDir);

    let total = 0;
    total += await exportCollection(User,    'users.json');
    total += await exportCollection(Product, 'products.json');
    total += await exportCollection(Order,   'orders.json');
    total += await exportCollection(Cart,    'carts.json');
    total += await exportCollection(Review,  'reviews.json');
    total += await exportCollection(Counter, 'counters.json');

    // Write metadata
    const meta = {
      createdAt: new Date().toISOString(),
      mongoUri:  MONGO_URI,
      totalDocs: total,
      collections: ['users', 'products', 'orders', 'carts', 'reviews', 'counters'],
    };
    fs.writeFileSync(path.join(outDir, 'meta.json'), JSON.stringify(meta, null, 2));

    console.log(`\n✅  Backup hoàn tất! Tổng ${total} bản ghi → ${outDir}\n`);
  } catch (err) {
    console.error('\n❌  Lỗi:', err.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

main();
