const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3000;

app.get('/', async (req, res) => {
    try {
        // Static for now, or use a query param like /?city=London
        const city = req.query.city || 'London';
        const apiKey = process.env.WEATHER_API_KEY || 'your_temporary_key';
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const response = await axios.get(url);
        const data = response.data;

        res.send(`<h1>Weather in ${data.name}</h1><p>Temperature: ${data.main.temp}°C</p>`);
    } catch (error) {
        res.status(500).send("Error fetching weather. Did you set the API Key?");
    }
});

app.listen(PORT, () => console.log(`App running on port ${PORT}`));
