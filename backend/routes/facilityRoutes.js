const express = require("express");

const router = express.Router();

// GET nearby healthcare facilities
router.get("/", async (req, res) => {
    try {
        const { lat, lon } = req.query;

        if (!lat || !lon) {
            return res.status(400).json({
                error: "Latitude and longitude are required"
            });
        }

        const latitude = parseFloat(lat);
        const longitude = parseFloat(lon);

        if (
            Number.isNaN(latitude) ||
            Number.isNaN(longitude) ||
            latitude < -90 ||
            latitude > 90 ||
            longitude < -180 ||
            longitude > 180
        ) {
            return res.status(400).json({
                error: "Invalid latitude or longitude"
            });
        }
        const radius = 1000;

const query = `
[out:json][timeout:60];

(
  node["amenity"="hospital"]
  (around:${radius},${latitude},${longitude});

  way["amenity"="hospital"]
  (around:${radius},${latitude},${longitude});

  node["amenity"="clinic"]
  (around:${radius},${latitude},${longitude});

  node["amenity"="doctors"]
  (around:${radius},${latitude},${longitude});
);

out center;
`;
        const response = await fetch(
    "https://overpass-api.de/api/interpreter",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            "Accept": "application/json",
            "User-Agent": "EmergencyConnect/1.0"
        },
        body: "data=" + encodeURIComponent(query),
        signal: AbortSignal.timeout(90000)
    }
);

        if (!response.ok) {
            const errorText = await response.text();

            throw new Error(
                `Overpass API request failed: ${response.status} ${errorText}`
            );
        }

        const data = await response.json();

        res.json(data);

    } catch (error) {
        console.error("Facility API Error:", error);

        res.status(500).json({
            error: "Unable to retrieve nearby facilities"
        });
    }
});

module.exports = router;