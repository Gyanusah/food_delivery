const express = require("express");
const cors = require("cors");
const mongoDB = require("./db");

const app = express();
const PORT = 5000;

app.use((res, req, next) => {
    res.header("Access-Control-Allow-Origin", "http://localhost:3000");
    res.header(
        "Access-Control-Allow-Headers",
        "Origin, X-Requested-With, Content-Type, Accept, Authorization"
    );
    next();
    
})
// Connect to DB
mongoDB();
app.use(cors());
app.use(express.json());
// Routes

app.get("/", (req, res) => {
    res.send("Backend running with MongoDB 🚀");
});
app.use("/api", require("./Routes/createUser"));
app.use("/api", require("./Routes/DisplayFood"));
app.use("/api", require("./Routes/OrderData"));
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
