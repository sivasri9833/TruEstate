import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import csv from 'csv-parser';
import { Sale } from '../models/Sale.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let salesData = [];

export const loadSalesData = async () => {
  return new Promise((resolve, reject) => {
    const results = [];
    const dataPath = path.join(__dirname, '../../data/sales_data.csv');
    
    // If CSV doesn't exist, create sample data
    if (!fs.existsSync(dataPath)) {
      console.log('CSV file not found, generating sample data...');
      salesData = generateSampleData();
      resolve(salesData);
      return;
    }

    fs.createReadStream(dataPath)
      .pipe(csv())
      .on('data', (data) => {
        const sale = new Sale({
          id: data.id || results.length + 1,
          date: data.date,
          customerName: data.customerName || data['Customer Name'],
          phone: data.phone || data.Phone,
          email: data.email || data.Email,
          region: data.region || data.Region,
          gender: data.gender || data.Gender,
          age: data.age || data.Age,
          category: data.category || data.Category,
          productName: data.productName || data['Product Name'] || data.product,
          quantity: data.quantity || data.Quantity,
          price: data.price || data.Price,
          total: data.total || data.Total,
          paymentMethod: data.paymentMethod || data['Payment Method'],
          tags: data.tags || data.Tags
        });
        results.push(sale);
      })
      .on('end', () => {
        salesData = results;
        console.log(`Loaded ${salesData.length} sales records`);
        resolve(salesData);
      })
      .on('error', (error) => {
        console.error('Error loading data:', error);
        // Fallback to sample data
        salesData = generateSampleData();
        resolve(salesData);
      });
  });
};

export const getSalesData = () => salesData;

const generateSampleData = () => {
  const regions = ['North', 'South', 'East', 'West', 'Central'];
  const genders = ['Male', 'Female', 'Other'];
  const categories = ['Electronics', 'Clothing', 'Food', 'Books', 'Home & Garden', 'Sports', 'Toys'];
  const paymentMethods = ['Credit Card', 'Debit Card', 'Cash', 'PayPal', 'Bank Transfer'];
  const firstNames = ['Ramya', 'Bhavya', 'Yatwik', 'Uma', 'Layansh', 'Mahi', 'Padma', 'Lakshmi', 'Rao', 'Raju', 'Arjun', 'Priya', 'Krishna', 'Ananya', 'Rohan', 'Sneha', 'Vikram', 'Divya', 'Aditya', 'Meera', 'Suresh', 'Kavya', 'Rahul', 'Pooja', 'Amit', 'Neha', 'Rajesh', 'Shreya', 'Vivek', 'Anjali'];
  const lastNames = ['Sri', 'Behra', 'Naidu', 'Singh', 'Khan', 'Suzan', 'Malik', 'Purushottam', 'Dubey', 'Sharma', 'Patel', 'Kumar', 'Reddy', 'Gupta', 'Verma', 'Jain', 'Shah', 'Mehta', 'Agarwal', 'Chopra', 'Nair', 'Iyer', 'Menon', 'Pillai', 'Rao', 'Desai', 'Joshi', 'Bhatt', 'Mishra', 'Yadav'];
  const tags = ['premium', 'discount', 'new', 'sale', 'bestseller', 'limited'];

  const data = [];
  const startDate = new Date('2023-01-01');
  const endDate = new Date('2024-12-31');

  for (let i = 1; i <= 500; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const customerName = `${firstName} ${lastName}`;
    // Indian phone number format: +91-XXXXXXXXXX
    const phone = `+91-${Math.floor(Math.random() * 9000000000) + 1000000000}`;
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@email.com`;
    const region = regions[Math.floor(Math.random() * regions.length)];
    const gender = genders[Math.floor(Math.random() * genders.length)];
    const age = Math.floor(Math.random() * 50) + 18;
    const category = categories[Math.floor(Math.random() * categories.length)];
    const productName = `${category} Product ${i}`;
    const quantity = Math.floor(Math.random() * 10) + 1;
    const price = parseFloat((Math.random() * 500 + 10).toFixed(2));
    const total = parseFloat((price * quantity).toFixed(2));
    const paymentMethod = paymentMethods[Math.floor(Math.random() * paymentMethods.length)];
    const saleTags = [tags[Math.floor(Math.random() * tags.length)]];
    if (Math.random() > 0.7) {
      saleTags.push(tags[Math.floor(Math.random() * tags.length)]);
    }

    const randomDate = new Date(startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime()));
    const date = randomDate.toISOString().split('T')[0];

    data.push(new Sale({
      id: i,
      date,
      customerName,
      phone,
      email,
      region,
      gender,
      age,
      category,
      productName,
      quantity,
      price,
      total,
      paymentMethod,
      tags: saleTags
    }));
  }

  return data;
};


