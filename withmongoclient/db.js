// db.js
import { MongoClient } from 'mongodb';

const uri  = process.env.MONGO_URI
const client = new MongoClient(uri);

try {
  // Connect to MongoDB
  await client.connect();
  console.log("Connected to MongoDB!");

  // Select database
  const db = client.db("transaction");

  // Select collection
  const transactionsCollection = db.collection("transactions");

  // Insert a document
  await transactionsCollection.insertOne({
  "txnId": "T1005",
  "accountId": "A5002",
  "type": "Debit",
  "amount": 1330,
  "date": "2025-09-24T18:00:00Z",
  "status": "SUCCESS",  
  "channel": "UPI",
  "remarks": "Grocery Payment",
  "tags": [
    "food",
    "shopping"
  ],
  "address": {
    "city": "Pune",
    "country": "India"
  }
});

  // Query documents
  const transactions = await transactionsCollection.find({accountId:"A5002"}).toArray();
  console.log(transactions);

} catch (err) {
  console.error("Error connecting:", err);
} finally {
  // Close connection when done
  await client.close();
}
