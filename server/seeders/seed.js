import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import { connectDB } from "../config/db.js";
import User from "../models/User.js";
import Household from "../models/Household.js";
import Category from "../models/Category.js";
import GroceryItem from "../models/GroceryItem.js";
import ShoppingList from "../models/ShoppingList.js";
import StockHistory from "../models/StockHistory.js";
import Notification from "../models/Notification.js";
import Recipe from "../models/Recipe.js";
import Expense from "../models/Expense.js";

dotenv.config();

const CATEGORIES = ["Fruits", "Vegetables", "Dairy", "Grains", "Bakery", "Beverages", "Snacks", "Meat", "Frozen Foods", "Spices", "Household Essentials", "Other"];

const PRODUCTS = [
  { name: "Rice", category: "Grains", quantity: 2, unit: "kg", minStock: 1, targetStock: 5, purchasePrice: 2.5, expiryDate: null, barcode: "1000000001", storageLocation: "Pantry" },
  { name: "Milk", category: "Dairy", quantity: 1, unit: "l", minStock: 2, targetStock: 4, purchasePrice: 1.2, expiryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), barcode: "1000000002", storageLocation: "Refrigerator" },
  { name: "Bread", category: "Bakery", quantity: 1, unit: "pack", minStock: 2, targetStock: 4, purchasePrice: 1.5, expiryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), barcode: "1000000003", storageLocation: "Pantry" },
  { name: "Eggs", category: "Dairy", quantity: 12, unit: "pieces", minStock: 6, targetStock: 24, purchasePrice: 3.0, expiryDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), barcode: "1000000004", storageLocation: "Refrigerator" },
  { name: "Sugar", category: "Grains", quantity: 1, unit: "kg", minStock: 1, targetStock: 3, purchasePrice: 1.0, expiryDate: null, barcode: "1000000005", storageLocation: "Pantry" },
  { name: "Tomatoes", category: "Vegetables", quantity: 0, unit: "kg", minStock: 2, targetStock: 5, purchasePrice: 2.0, expiryDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), barcode: "1000000006", storageLocation: "Refrigerator" },
  { name: "Potatoes", category: "Vegetables", quantity: 3, unit: "kg", minStock: 2, targetStock: 6, purchasePrice: 1.5, expiryDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), barcode: "1000000007", storageLocation: "Pantry" },
  { name: "Cooking Oil", category: "Other", quantity: 1, unit: "l", minStock: 1, targetStock: 2, purchasePrice: 4.0, expiryDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), barcode: "1000000008", storageLocation: "Pantry" },
];

async function seed() {
  await connectDB();
  const passwordHash = await bcrypt.hash("Demo1234!", 10);

  const user = await User.create({
    name: "Demo User",
    email: "demo@example.com",
    password: passwordHash,
    role: "owner",
  });

  const household = await Household.create({
    name: "Demo Household",
    owner: user._id,
    members: [user._id],
    roles: new Map([[String(user._id), "owner"]]),
  });
  user.householdId = household._id;
  await user.save();

  const categories = await Category.insertMany(CATEGORIES.map((c) => ({ name: c, householdId: household._id, createdBy: user._id })));

  const categoryMap = {};
  categories.forEach((c) => { categoryMap[c.name] = c._id; });

  const items = [];
  for (const p of PRODUCTS) {
    const item = await GroceryItem.create({ ...p, householdId: household._id, categoryId: categoryMap[p.category], createdBy: user._id });
    items.push(item);
    await StockHistory.create({ itemId: item._id, householdId: household._id, changeType: "add", previousQuantity: 0, newQuantity: p.quantity, changeAmount: p.quantity, reason: "Initial stock", updatedBy: user._id });
  }

  await ShoppingList.create({
    name: "Weekly Shopping",
    householdId: household._id,
    createdBy: user._id,
    items: [{ name: "Milk", quantity: 2, unit: "l", purchased: false, source: "low-stock", estimatedPrice: 1.2 }],
    status: "active",
    estimatedTotal: 2.4,
  });

  await Recipe.create({
    name: "Vegetable Pulao",
    description: "A spiced rice dish with vegetables",
    ingredients: [
      { name: "Rice", quantity: 250, unit: "g", category: "Grains" },
      { name: "Tomato", quantity: 2, unit: "pieces", category: "Vegetables" },
      { name: "Onion", quantity: 2, unit: "pieces", category: "Vegetables" },
      { name: "Peas", quantity: 100, unit: "g", category: "Vegetables" },
      { name: "Spices", quantity: 10, unit: "g", category: "Spices" },
    ],
    instructions: "Cook rice and mix with sautéed vegetables and spices.",
    createdBy: user._id,
    householdId: household._id,
  });

  await Notification.create({
    userId: user._id,
    householdId: household._id,
    type: "low-stock",
    title: "Low stock alert",
    message: "Tomatoes are below minimum stock",
    isRead: false,
  });

  await Expense.create({
    householdId: household._id,
    itemId: items[0]._id,
    amount: 5.0,
    quantity: 2,
    category: "Grains",
    purchaseDate: new Date(),
    createdBy: user._id,
  });

  console.log("Seed complete. Demo user: demo@example.com / Demo1234!");
  process.exit(0);
}

export default seed;

if (import.meta.url === `file://${process.argv[1]}`) {
  seed().catch((err) => {
    console.error("Seed failed:", err.message);
    process.exit(1);
  });
}
