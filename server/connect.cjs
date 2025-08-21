const {mongoclient, MongoClient} = require('mongodb');
require('dotenv').config({path:"./config.env"})

async function main() {
    const Db=process.env.DB_URI;
    const client= new MongoClient(Db)
    try{
    await client.connect();
   const collections= await client.db("gofood").collection()
   collections.forEach((collection)=>console.log(collection.s.namespace.collection))
    } catch(err){
        console.error("Error connecting to the database:", err);
    }finally {
        await client.close();
    }
}
main()