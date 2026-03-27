/**
 * RESTORE SCRIPT — FuFu Shopping App
 * ====================================
 * Khôi phục dữ liệu từ file backup JSON vào MongoDB.
 *
 * Sử dụng:
 *   node restore.js ./backup/backup_2024-01-01T00-00-00/
 *
 * ⚠️  CẢNH BÁO: Script này sẽ XÓA toàn bộ dữ liệu hiện tại trước khi khôi phục!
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

// ── Validate args ─────────────────────────────────────────────────────────────
const backupDir = process.argv[2];
if (!backupDir) {
  console.error('\n❌  Thiếu đường dẫn backup!');
  console.error('   Cách dùng: node restore.js ./backup/backup_<timestamp>/\n');
  process.exit(1);
}

const resolvedDir = path.resolve(backupDir);
if (!fs.existsSync(resolvedDir)) {
  console.error(`\n❌  Thư mục không tồn tại: ${resolvedDir}\n`);
  process.exit(1);
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function readJson(filename) {
  const filePath = path.join(resolvedDir, filename);
  if (!fs.existsSync(filePath)) {
    console.log(`  ⚠  ${filename} không tồn tại — bỏ qua.`);
    return [];
  }
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

async function restoreCollection(Model, filename) {
  const docs = readJson(filename);
  if (docs.length === 0) return 0;
  await Model.deleteMany({});
  await Model.insertMany(docs);
  console.log(`  ✓  ${filename.padEnd(22)} — khôi phục ${docs.length} bản ghi`);
  return docs.length;
}

// ── Main ──────────────────────────────────────────────────────────────────────
async function main() {
  console.log('\n♻️   FuFu Shopping — Restore Script');
  console.log('=====================================');
  console.log(`  📁  Nguồn: ${resolvedDir}\n`);

  // Show metadata if exists
  const metaPath = path.join(resolvedDir, 'meta.json');
  if (fs.existsSync(metaPath)) {
    const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
    console.log(`  ℹ   Backup tạo lúc: ${meta.createdAt}`);
    console.log(`  ℹ   Tổng bản ghi  : ${meta.totalDocs}\n`);
  }

  console.log('  ⚡  Đang khôi phục dữ liệu...\n');

  try {
    await mongoose.connect(MONGO_URI);
    console.log('  ✓  Đã kết nối MongoDB\n');

    let total = 0;
    total += await restoreCollection(User,    'users.json');
    total += await restoreCollection(Product, 'products.json');
    total += await restoreCollection(Order,   'orders.json');
    total += await restoreCollection(Cart,    'carts.json');
    total += await restoreCollection(Review,  'reviews.json');
    total += await restoreCollection(Counter, 'counters.json');

    console.log(`\n✅  Khôi phục hoàn tất! Tổng ${total} bản ghi.\n`);
  } catch (err) {
    console.error('\n❌  Lỗi:', err.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

main();
