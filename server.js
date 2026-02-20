const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware (Frontend eken ena requests accept karanna)
app.use(cors());
app.use(express.json());

// Cloud Database Connection setup (Aiven details)
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT, // Aiven port eka (e.g., 25060)
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: {
        rejectUnauthorized: false // Cloud database ekata connect weddi meka godak welawata aniwaryai
    }
});

// MySQL Database ekata connect weema
db.connect((err) => {
    if (err) {
        console.error('Database connection fail wela: ' + err.message);
        return;
    }
    console.log('Cloud MySQL Database ekata successfully connect wuna! 🚀');
});

// API Endpoint - Lamainge viva result eka ganna
app.get('/api/result/:index_number', (req, res) => {
    // URL eken ena index number eka gannawa
    const indexNumber = req.params.index_number; 
    
    // Database eken data hoyana SQL query eka
    const query = 'SELECT * FROM viva_results WHERE index_number = ?';
    
    db.query(query, [indexNumber], (err, result) => {
        if (err) {
            console.error('Query Error:', err);
            return res.status(500).json({ error: 'Database error ekak awa' });
        }
        if (result.length === 0) {
            return res.status(404).json({ message: 'Result ekak hambune na. Index number eka weradida balanna.' });
        }
        
        // Result eka thiyanawanm, eka frontend ekata yawenawa
        res.json(result[0]); 
    });
});

// Server eka start kirima
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server eka run wenawa: http://localhost:${PORT}`);
});