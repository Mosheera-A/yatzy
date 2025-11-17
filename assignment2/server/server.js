// ---------------------------------------------------------
// YATZY ASSIGNMENT 2 BACKEND (API SKELETON)
// ---------------------------------------------------------

// 1) IMPORT EXPRESS
const express = require('express');
const app = express();

// 2) ENABLE JSON BODY PARSING FOR POST/PUT REQUESTS
app.use(express.json());

// 3) SIMPLE TEST ENDPOINT
app.get('/', (req, res) => {
    res.send("Yatzy API is running...");
});

// 4) START SERVER
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`✅ Yatzy API server running at http://localhost:${PORT}`);
});
