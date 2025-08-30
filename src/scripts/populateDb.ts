import mongoose from 'mongoose';
import Product from '../models/Product';

const productsData = [
  {
    name: "Product 1",
    price: 25.99,
    description: "Description for Product 1",
    imageUrl: "https://via.placeholder.com/150",
    stock: 100,
    category: "Category 1",
  },
  {
    name: "Product 2",
    price: 15.49,
    description: "Description for Product 2",
    imageUrl: "https://http2.mlstatic.com/D_NQ_NP_965845-MLV77108236250_062024-O.webp",
    stock: 200,
    category: "Category 2",
  },
  {
    name: "Product 3",
    price: 9.99,
    description: "Description for Product 3",
    imageUrl: "https://http2.mlstatic.com/D_NQ_NP_918405-MLV70795916786_082023-O.webp",
    stock: 50,
    category: "Category 3",
  },
  {
    name: "Product 4",
    price: 30.00,
    description: "Description for Product 4",
    imageUrl: "https://http2.mlstatic.com/D_NQ_NP_870899-MLV87301325802_072025-O.webp",
    stock: 75,
    category: "Category 1",
  },
  {
    name: "Product 5",
    price: 40.00,
    description: "Description for Product 5",
    imageUrl: "hhttps://http2.mlstatic.com/D_NQ_NP_873724-MLV45262579401_032021-O.webp",
    stock: 60,
    category: "Category 2",
  },
];

const connectToMongo = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/vibes-test");
    console.log('Successfully connected to MongoDB');
  } catch (err) {
    console.error('Error connecting to MongoDB', err);
    process.exit(1);
  }
};

const populateDatabase = async () => {
  try {
    await Product.deleteMany({});

    const products = await Product.insertMany(productsData);

    console.log(`${products.length} products have been added to the database`);
  } catch (err) {
    console.error('Error populating database', err);
  } finally {
    mongoose.connection.close();
  }
};

const run = async () => {
  await connectToMongo();
  await populateDatabase();
};

run();
