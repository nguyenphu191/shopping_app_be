/**
 * SEED SCRIPT — FuFu Shopping App
 * ================================
 * Tạo dữ liệu mặc định cho database MongoDB.
 *
 * Sử dụng:
 *   node seed.js          → seed toàn bộ (bỏ qua nếu đã tồn tại)
 *   node seed.js --fresh  → XÓA toàn bộ data cũ rồi seed lại
 *
 * Tài khoản mặc định sau khi seed:
 *   Admin   : admin@fufu.com    / Admin@123
 *   Seller  : seller@fufu.com   / Seller@123
 *   Customer: customer@fufu.com / Customer@123
 */

const mongoose = require('mongoose');
const bcrypt   = require('bcrypt');

// ── Models ──────────────────────────────────────────────────────────────────
const User    = require('./models/UserModel');
const Product = require('./models/ProductModel');
const Counter = require('./models/Counter');

const MONGO_URI = 'mongodb://localhost:27017/shopping_app';
const FRESH     = process.argv.includes('--fresh');

// ── Helpers ──────────────────────────────────────────────────────────────────
async function hash(plain) {
  return bcrypt.hash(plain, 10);
}

async function setCounter(name, seq) {
  await Counter.findOneAndUpdate(
    { name },
    { seq },
    { upsert: true, new: true }
  );
}

// ── Data ─────────────────────────────────────────────────────────────────────
async function seedUsers() {
  const existing = await User.countDocuments();
  if (existing > 0 && !FRESH) {
    console.log(`  ⚠  Users: ${existing} bản ghi đã tồn tại — bỏ qua.`);
    return;
  }

  const users = [
    {
      id: 'adm_001',
      username: 'Admin',
      email: 'admin@fufu.com',
      phone: '0900000001',
      password: await hash('Admin@123'),
      address: { number: '1', street: 'Nguyễn Huệ', city: 'TP.HCM', country: 'Việt Nam' },
      avatar: '',
      balance: 0,
    },
    {
      id: 'sel_001',
      username: 'FuFu Store',
      email: 'seller@fufu.com',
      phone: '0900000002',
      password: await hash('Seller@123'),
      address: { number: '12', street: 'Lê Lợi', city: 'TP.HCM', country: 'Việt Nam' },
      avatar: '',
      balance: 0,
    },
    {
      id: 'cus_001',
      username: 'Khách Hàng Demo',
      email: 'customer@fufu.com',
      phone: '0900000003',
      password: await hash('Customer@123'),
      address: { number: '45', street: 'Trần Hưng Đạo', city: 'Hà Nội', country: 'Việt Nam' },
      avatar: '',
      balance: 5000000,
    },
  ];

  await User.deleteMany({});
  await User.insertMany(users);
  await setCounter('Admin',    1);
  await setCounter('Seller',   1);
  await setCounter('Customer', 1);
  console.log(`  ✓  Users: đã tạo ${users.length} tài khoản.`);
}

async function seedProducts() {
  const existing = await Product.countDocuments();
  if (existing > 0 && !FRESH) {
    console.log(`  ⚠  Products: ${existing} bản ghi đã tồn tại — bỏ qua.`);
    return;
  }

  const products = [
    {
      id: 'pro_0001',
      SellerID: 'sel_001',
      name: 'Bánh Mì Sài Gòn',
      description: 'Bánh mì giòn rụm với nhân thịt nướng thơm ngon, đặc sản Sài Gòn.',
      sold: 120,
      address: { number: '12', street: 'Lê Lợi', city: 'TP.HCM', country: 'Việt Nam' },
      imgs: ['https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Fresh_made_bread_05.jpg/1200px-Fresh_made_bread_05.jpg'],
      colors: ['Mặc định'],
      sizes: ['Nhỏ', 'Vừa', 'Lớn'],
      category: 'Food',
      rating: 4.5,
      numberrate: 38,
      variants: [
        { color: 'Mặc định', size: 'Nhỏ',  price: 15000, stock: 50, discount: 0  },
        { color: 'Mặc định', size: 'Vừa',  price: 25000, stock: 40, discount: 5  },
        { color: 'Mặc định', size: 'Lớn',  price: 35000, stock: 30, discount: 10 },
      ],
    },
    {
      id: 'pro_0002',
      SellerID: 'sel_001',
      name: 'Cà Phê Sữa Đá',
      description: 'Cà phê phin truyền thống pha với sữa đặc, đậm đà hương vị Việt.',
      sold: 200,
      address: { number: '12', street: 'Lê Lợi', city: 'TP.HCM', country: 'Việt Nam' },
      imgs: ['https://upload.wikimedia.org/wikipedia/commons/4/45/A_small_cup_of_coffee.JPG'],
      colors: ['Mặc định'],
      sizes: ['Vừa', 'Lớn'],
      category: 'Drink',
      rating: 4.8,
      numberrate: 64,
      variants: [
        { color: 'Mặc định', size: 'Vừa', price: 25000, stock: 100, discount: 0 },
        { color: 'Mặc định', size: 'Lớn', price: 35000, stock: 80,  discount: 0 },
      ],
    },
    {
      id: 'pro_0003',
      SellerID: 'sel_001',
      name: 'Áo Thun Nam Basic',
      description: 'Áo thun cotton 100%, thoáng mát, phù hợp mặc hàng ngày.',
      sold: 85,
      address: { number: '12', street: 'Lê Lợi', city: 'TP.HCM', country: 'Việt Nam' },
      imgs: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400'],
      colors: ['Trắng', 'Đen', 'Xám'],
      sizes: ['S', 'M', 'L', 'XL'],
      category: 'Fashion',
      rating: 4.2,
      numberrate: 25,
      variants: [
        { color: 'Trắng', size: 'S',  price: 150000, stock: 20, discount: 0  },
        { color: 'Trắng', size: 'M',  price: 150000, stock: 25, discount: 0  },
        { color: 'Trắng', size: 'L',  price: 150000, stock: 20, discount: 0  },
        { color: 'Trắng', size: 'XL', price: 150000, stock: 15, discount: 0  },
        { color: 'Đen',   size: 'M',  price: 150000, stock: 30, discount: 10 },
        { color: 'Đen',   size: 'L',  price: 150000, stock: 25, discount: 10 },
        { color: 'Xám',   size: 'M',  price: 150000, stock: 20, discount: 5  },
      ],
    },
    {
      id: 'pro_0004',
      SellerID: 'sel_001',
      name: 'Tai Nghe Bluetooth',
      description: 'Tai nghe không dây chống ồn, pin 30 giờ, kết nối Bluetooth 5.0.',
      sold: 42,
      address: { number: '12', street: 'Lê Lợi', city: 'TP.HCM', country: 'Việt Nam' },
      imgs: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'],
      colors: ['Đen', 'Trắng'],
      sizes: ['One Size'],
      category: 'Electronic',
      rating: 4.6,
      numberrate: 18,
      variants: [
        { color: 'Đen',   size: 'One Size', price: 850000, stock: 15, discount: 15 },
        { color: 'Trắng', size: 'One Size', price: 850000, stock: 10, discount: 15 },
      ],
    },
    {
      id: 'pro_0005',
      SellerID: 'sel_001',
      name: 'Bình Giữ Nhiệt 500ml',
      description: 'Bình inox 304 giữ nóng 12h, lạnh 24h, không BPA.',
      sold: 67,
      address: { number: '12', street: 'Lê Lợi', city: 'TP.HCM', country: 'Việt Nam' },
      imgs: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400'],
      colors: ['Bạc', 'Xanh Navy', 'Hồng'],
      sizes: ['500ml'],
      category: 'Houseware',
      rating: 4.4,
      numberrate: 22,
      variants: [
        { color: 'Bạc',      size: '500ml', price: 220000, stock: 30, discount: 0  },
        { color: 'Xanh Navy',size: '500ml', price: 220000, stock: 25, discount: 0  },
        { color: 'Hồng',     size: '500ml', price: 220000, stock: 20, discount: 5  },
      ],
    },
    {
      id: 'pro_0006',
      SellerID: 'sel_001',
      name: 'Ốp Lưng iPhone',
      description: 'Ốp lưng silicon dẻo chống sốc, vân tay, nhiều màu sắc.',
      sold: 150,
      address: { number: '12', street: 'Lê Lợi', city: 'TP.HCM', country: 'Việt Nam' },
      imgs: ['https://images.unsplash.com/photo-1574920162043-b872873f19bc?w=400'],
      colors: ['Trong suốt', 'Đen', 'Xanh'],
      sizes: ['iPhone 13', 'iPhone 14', 'iPhone 15'],
      category: 'Accessory',
      rating: 4.0,
      numberrate: 45,
      variants: [
        { color: 'Trong suốt', size: 'iPhone 13', price: 85000, stock: 30, discount: 0  },
        { color: 'Trong suốt', size: 'iPhone 14', price: 85000, stock: 30, discount: 0  },
        { color: 'Trong suốt', size: 'iPhone 15', price: 95000, stock: 25, discount: 0  },
        { color: 'Đen',        size: 'iPhone 14', price: 85000, stock: 20, discount: 10 },
        { color: 'Xanh',       size: 'iPhone 15', price: 95000, stock: 15, discount: 5  },
      ],
    },
  ];

  await Product.deleteMany({});
  await Product.insertMany(products);
  await setCounter('Product', products.length);
  console.log(`  ✓  Products: đã tạo ${products.length} sản phẩm.`);
}

// ── Main ─────────────────────────────────────────────────────────────────────
async function main() {
  console.log('\n🚀  FuFu Shopping — Seed Script');
  console.log('================================');
  if (FRESH) console.log('  ⚡  Chế độ --fresh: sẽ xóa và tạo lại toàn bộ data.\n');

  try {
    await mongoose.connect(MONGO_URI);
    console.log('  ✓  Đã kết nối MongoDB\n');

    await seedUsers();
    await seedProducts();

    console.log('\n✅  Seed hoàn tất!\n');
    console.log('┌──────────┬──────────────────────┬───────────────┬─────────────┐');
    console.log('│ Vai trò  │ Email                │ Mật khẩu      │ Balance     │');
    console.log('├──────────┼──────────────────────┼───────────────┼─────────────┤');
    console.log('│ Admin    │ admin@fufu.com        │ Admin@123     │ 0 VND       │');
    console.log('│ Seller   │ seller@fufu.com       │ Seller@123    │ 0 VND       │');
    console.log('│ Customer │ customer@fufu.com     │ Customer@123  │ 5,000,000   │');
    console.log('└──────────┴──────────────────────┴───────────────┴─────────────┘\n');
  } catch (err) {
    console.error('\n❌  Lỗi:', err.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

main();
