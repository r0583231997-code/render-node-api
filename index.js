require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();
const port = process.env.PORT || 3000;

// המפתח שלך יישמר במשתנה סביבה
const RENDER_API_KEY = process.env.RENDER_API_KEY;

app.get('/services', async (req, res) => {
    try {
        const response = await axios.get('https://api.render.com/v1/services', {
            headers: {
                'Authorization': `Bearer ${RENDER_API_KEY}`,
                'Accept': 'application/json'
            }
        });
        res.json(response.data);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to fetch services from Render' });
    }
});

app.listen(port, () => {
    console.log(`Node app listening at http://localhost:${port}`);
});