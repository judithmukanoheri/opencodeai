const mysql = require('mysql2/promise');
const { config } = require('./db');

const products = [
  { code: 'BURG001', name: 'Classic Beef Burger', category: 'Burgers', price: 12.99, stock: 25, supplier: 'Fresh Meats Co.', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=burger' },
  { code: 'BURG002', name: 'Double Cheese Burger', category: 'Burgers', price: 15.99, stock: 20, supplier: 'Fresh Meats Co.', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=cheeseburger' },
  { code: 'BURG003', name: 'Chicken Crisp Burger', category: 'Burgers', price: 11.99, stock: 30, supplier: 'Poultry Plus', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=chickenburger' },
  { code: 'BURG004', name: 'Veggie Patty Burger', category: 'Burgers', price: 10.99, stock: 15, supplier: 'Green Garden Foods', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=veggieburger' },
  { code: 'BURG005', name: 'Bacon BBQ Burger', category: 'Burgers', price: 14.99, stock: 18, supplier: 'Fresh Meats Co.', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=bbq+burger' },
  { code: 'RICE001', name: 'Steamed Jasmine Rice', category: 'Rice', price: 4.99, stock: 50, supplier: 'Golden Grain Inc.', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=rice' },
  { code: 'RICE002', name: 'Fried Rice Special', category: 'Rice', price: 8.99, stock: 35, supplier: 'Golden Grain Inc.', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=fried+rice' },
  { code: 'RICE003', name: 'Chicken Rice Bowl', category: 'Rice', price: 10.99, stock: 28, supplier: 'Poultry Plus', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=chicken+rice' },
  { code: 'RICE004', name: 'Vegetable Rice Pilaf', category: 'Rice', price: 7.99, stock: 22, supplier: 'Green Garden Foods', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=rice+bowl' },
  { code: 'RICE005', name: 'Beef Rice Plate', category: 'Rice', price: 11.99, stock: 20, supplier: 'Fresh Meats Co.', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=beef+rice' },
  { code: 'PIZZ001', name: 'Margherita Pizza', category: 'Pizza', price: 13.99, stock: 20, supplier: 'Italiano Foods', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=margherita+pizza' },
  { code: 'PIZZ002', name: 'Pepperoni Pizza', category: 'Pizza', price: 15.99, stock: 25, supplier: 'Italiano Foods', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=pepperoni+pizza' },
  { code: 'PIZZ003', name: 'BBQ Chicken Pizza', category: 'Pizza', price: 16.99, stock: 18, supplier: 'Italiano Foods', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=bbq+chicken+pizza' },
  { code: 'PIZZ004', name: 'Hawaiian Pizza', category: 'Pizza', price: 14.99, stock: 15, supplier: 'Italiano Foods', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=hawaiian+pizza' },
  { code: 'PIZZ005', name: 'Veggie Supreme Pizza', category: 'Pizza', price: 13.99, stock: 22, supplier: 'Green Garden Foods', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=vegetable+pizza' },
  { code: 'CHKN001', name: 'Grilled Chicken Breast', category: 'Chicken', price: 9.99, stock: 40, supplier: 'Poultry Plus', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=grilled+chicken' },
  { code: 'CHKN002', name: 'Fried Chicken Bucket', category: 'Chicken', price: 18.99, stock: 15, supplier: 'Poultry Plus', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=fried+chicken' },
  { code: 'CHKN003', name: 'Chicken Wings (12 pcs)', category: 'Chicken', price: 14.99, stock: 25, supplier: 'Poultry Plus', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=chicken+wings' },
  { code: 'CHKN004', name: 'Chicken Caesar Salad', category: 'Chicken', price: 10.99, stock: 20, supplier: 'Green Garden Foods', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=caesar+salad' },
  { code: 'CHKN005', name: 'Spicy Chicken Wrap', category: 'Chicken', price: 8.99, stock: 30, supplier: 'Poultry Plus', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=chicken+wrap' },
  { code: 'DRNK001', name: 'Coca-Cola (Can)', category: 'Drinks', price: 1.99, stock: 100, supplier: 'BevCo Distributors', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=coca+cola' },
  { code: 'DRNK002', name: 'Orange Juice Fresh', category: 'Drinks', price: 3.99, stock: 45, supplier: 'BevCo Distributors', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=orange+juice' },
  { code: 'DRNK003', name: 'Iced Lemon Tea', category: 'Drinks', price: 2.99, stock: 60, supplier: 'BevCo Distributors', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=iced+tea' },
  { code: 'DRNK004', name: 'Mineral Water 500ml', category: 'Drinks', price: 1.49, stock: 80, supplier: 'BevCo Distributors', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=mineral+water' },
  { code: 'DRNK005', name: 'Chocolate Milkshake', category: 'Drinks', price: 5.99, stock: 30, supplier: 'Dairy Fresh', image: 'https://placehold.co/400x500/e2e8f0/1e293b?text=milkshake' },
];

async function seedProducts() {
  const conn = await mysql.createConnection({
    host: config.host,
    port: config.port,
    user: config.user,
    password: config.password,
  });

  await conn.query(`USE \`${config.database}\``);

  let inserted = 0;
  for (const p of products) {
    try {
      await conn.query(
        `INSERT INTO products (productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived, image)
         VALUES (?, ?, ?, ?, ?, ?, CURDATE(), ?)`,
        [p.code, p.name, p.category, p.stock, p.price, p.supplier, p.image]
      );
      inserted++;
    } catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        console.log(`  ⏭ Skipped ${p.code} (already exists)`);
      } else {
        console.error(`  ✗ ${p.code}: ${err.message}`);
      }
    }
  }

  console.log(`\n✓ ${inserted} food products seeded successfully`);
  await conn.end();
  process.exit(0);
}

seedProducts().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
