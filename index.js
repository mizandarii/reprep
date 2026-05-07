const express = require('express');
const axios = require('axios');
const app = express();

const PORT = process.env.PORT || 3000;
const THRESHOLD = parseFloat(process.env.THRESHOLD_EUR) || 0.10;

async function getEleringData() {
    try {
        const response = await axios.get(
            'https://dashboard.elering.ee/api/nps/price/ee/current',
            {
                timeout: 10000
            }
        );

        const priceData = response.data?.data?.[0];

        if (!priceData || priceData.price === undefined) {
            console.log(
                "Unexpected API structure:",
                JSON.stringify(response.data)
            );

            throw new Error("Price missing in data array");
        }

        const priceEurMwh = priceData.price;

        // EUR/MWh -> EUR/kWh + 22% KM
        const currentPriceEur =
            (priceEurMwh / 1000) * 1.22;

        const deviceStatus =
            currentPriceEur <= THRESHOLD
                ? "ON"
                : "OFF";

        return {
            price: currentPriceEur,
            status: deviceStatus,
            timestamp: new Date().toISOString()
        };

    } catch (err) {
        throw new Error(
            `Elering request failed: ${err.message}`
        );
    }
}

app.get('/health', (req, res) => res.send('OK'));

app.get('/api/boiler/status', async (req, res) => {
    try {
        const data = await getEleringData();
        console.log(`[INFO] ts=${data.timestamp} service=power-bot price_eur=${data.price.toFixed(6)} status=${data.status} threshold_eur=${THRESHOLD}`);
        res.json({
            status: data.status,
            current_price_eur: parseFloat(data.price.toFixed(6)),
            threshold: THRESHOLD
        });
    } catch (error) {
        console.error(`[ERROR] ts=${new Date().toISOString()} service=power-bot event=api_failure message="${error.message}"`);
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    
    const runLogging = async () => {
        try {
            const data = await getEleringData();
            // ЭТА СТРОКА НУЖНА ГРАФАНЕ:
            console.log(`[INFO] ts=${data.timestamp} service=power-bot price_eur=${data.price.toFixed(6)} status=${data.status} threshold_eur=${THRESHOLD}`);
        } catch (error) {
            console.error(`[ERROR] ts=${new Date().toISOString()} service=power-bot event=api_failure message="${error.message}"`);
        }
    };

    runLogging();
    setInterval(runLogging, 5 * 1000);
});