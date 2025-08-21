
const mongoose = require("mongoose");

const MONGO_URI = "mongodb+srv://shahgyanendra555:Gyanendra11@gofood.ukuxpcr.mongodb.net/gofood?retryWrites=true&w=majority&appName=gofood".trim();

async function connectDB() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("✅ Connected to MongoDB");
     // Fetch data from "simple" collection (uncomment if needed)
        const fetchedData = await mongoose.connection.db.collection("simple").find({}).toArray();//write the collection name here
        // Uncomment the line below to log the fetched data
        //

        const food=await mongoose.connection.db.collection("food").find({}).toArray();
         // Store fetched data in a global variable
     
        // food is already an array, so no need to call find or toArray
        global.simple = fetchedData;
        global.food = food;
        
        console.log("Fetched data:", fetchedData);
        

          
    } catch (err) {
        console.error("❌ MongoDB connection error:", err.message);
        process.exit(1);
    }
}

module.exports = connectDB;


