
// ===============================
// EmergencyConnect JavaScript
// ===============================

// GET HTML ELEMENTS

const searchLocation = document.getElementById("searchLocation");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const locationStatus = document.getElementById("locationStatus");
const facilityResults = document.getElementById("facilityResults");


// ===============================
// SEARCH BUTTON
// ===============================

searchBtn.addEventListener("click", function () {

    const place = searchLocation.value.trim();

    if (place === "") {
        locationStatus.textContent =
            "❌ Please enter a city or area.";

        searchLocation.focus();
        return;
    }

    searchPlace(place);
});


// PRESS ENTER TO SEARCH

searchLocation.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        searchBtn.click();
    }

});


// ===============================
// SEARCH PLACE
// ===============================

async function searchPlace(place) {

    locationStatus.textContent =
        "🔍 Searching for location...";

    searchBtn.disabled = true;
    searchBtn.textContent = "Searching...";

    try {

        const url =
            `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(place)}`;

        const response = await fetch(url, {
            headers: {
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error(
                `Location search failed: ${response.status}`
            );
        }

        const data = await response.json();

        if (!data || data.length === 0) {

            locationStatus.textContent =
                "❌ Location not found. Please try another place.";

            return;
        }

        const latitude = parseFloat(data[0].lat);
        const longitude = parseFloat(data[0].lon);

        locationStatus.textContent =
            `✅ Location found: ${data[0].display_name}`;

        await displayFacilities(latitude, longitude);

    }

    catch (error) {

        console.error("Location Search Error:", error);

        locationStatus.textContent =
            "❌ Unable to search this location. Please try again.";

    }

    finally {

        searchBtn.disabled = false;
        searchBtn.textContent = "🔍 Search Facilities";

    }

}


// ===============================
// USE MY LOCATION
// ===============================

locationBtn.addEventListener("click", function () {

    if (!navigator.geolocation) {

        locationStatus.textContent =
            "❌ Geolocation is not supported by your browser.";

        return;
    }

    locationStatus.textContent =
        "📍 Getting your location...";

    locationBtn.disabled = true;
    locationBtn.textContent = "Getting Location...";

    navigator.geolocation.getCurrentPosition(

        async function (position) {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            locationStatus.textContent =
                "✅ Location detected successfully.";

            locationBtn.disabled = false;
            locationBtn.textContent = "📍 Use My Location";

            await displayFacilities(latitude, longitude);

        },

        function (error) {

            locationBtn.disabled = false;
            locationBtn.textContent = "📍 Use My Location";

            if (error.code === 1) {
                locationStatus.textContent =
                    "❌ Location permission was denied.";
            }

            else if (error.code === 2) {
                locationStatus.textContent =
                    "❌ Unable to determine your location.";
            }

            else if (error.code === 3) {
                locationStatus.textContent =
                    "❌ Location request timed out.";
            }

            else {
                locationStatus.textContent =
                    "❌ Unable to get your location.";
            }

        },

        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
        }

    );

});


// ===============================
// FETCH FACILITIES FROM BACKEND
// ===============================

async function displayFacilities(latitude, longitude) {

    facilityResults.innerHTML = `
        <p class="initial-message">
            🔄 Finding nearby healthcare facilities...
        </p>
    `;

    try {

        const apiURL =
            `http://localhost:5000/api/facilities?lat=${latitude}&lon=${longitude}`;

        const response = await fetch(apiURL);

        if (!response.ok) {

            const errorText = await response.text();

            throw new Error(
                `Backend error ${response.status}: ${errorText}`
            );
        }

        const data = await response.json();

        facilityResults.innerHTML = "";

        if (!data.elements || data.elements.length === 0) {

            facilityResults.innerHTML = `
                <p class="initial-message">
                    ❌ No nearby healthcare facilities found.
                </p>
            `;

            return;
        }


        // DISPLAY MAXIMUM 10 FACILITIES

        data.elements.slice(0, 10).forEach(function (facility) {

            // SUPPORT BOTH NODE AND WAY COORDINATES

            const latitude =
                facility.lat ?? facility.center?.lat;

            const longitude =
                facility.lon ?? facility.center?.lon;


            // FACILITY NAME

            const name =
                facility.tags?.name ||
                facility.tags?.["name:en"] ||
                "Unnamed Healthcare Facility";


            // FACILITY TYPE

            const type =
                facility.tags?.amenity ||
                facility.tags?.healthcare ||
                "Healthcare Facility";


            // ADDRESS

            const address =
                facility.tags?.["addr:full"] ||
                [
                    facility.tags?.["addr:street"],
                    facility.tags?.["addr:city"]
                ].filter(Boolean).join(", ") ||
                "Address not available";


            // PHONE

            const phone =
                facility.tags?.phone ||
                facility.tags?.["contact:phone"] ||
                "";


            // CREATE FACILITY CARD

            const card = document.createElement("div");

            card.className = "facility-card";


            // CREATE NAME

            const heading = document.createElement("h3");
            heading.textContent = `🏥 ${name}`;
            card.appendChild(heading);


            // CREATE TYPE

            const typePara = document.createElement("p");
            typePara.textContent = `Type: ${type}`;
            card.appendChild(typePara);


            // CREATE ADDRESS

            const addressPara = document.createElement("p");
            addressPara.textContent = `Address: ${address}`;
            card.appendChild(addressPara);


            // CREATE PHONE

            if (phone) {

                const phonePara = document.createElement("p");

                const phoneLink = document.createElement("a");

                phoneLink.href = `tel:${phone}`;
                phoneLink.textContent = phone;

                phonePara.append("Phone: ", phoneLink);

                card.appendChild(phonePara);
            }


            // DISPLAY COORDINATES IF AVAILABLE

            if (latitude !== undefined && longitude !== undefined) {

                const locationPara = document.createElement("p");

                locationPara.className = "facility-distance";

                locationPara.textContent =
                    `📍 Coordinates: ${Number(latitude).toFixed(5)}, ${Number(longitude).toFixed(5)}`;

                card.appendChild(locationPara);
            }


            // ADD CARD TO PAGE

            facilityResults.appendChild(card);

        });


        // DISPLAY SEARCH COORDINATES

        const coordinates = document.createElement("p");

        coordinates.style.textAlign = "center";
        coordinates.style.marginTop = "20px";
        coordinates.style.color = "#666";

        coordinates.textContent =
            `Search location: ${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;

        facilityResults.appendChild(coordinates);

    }

    catch (error) {

        console.error("Facility API Error:", error);

        facilityResults.innerHTML = `
            <p class="initial-message">
                ❌ Unable to retrieve nearby facilities.
                Please try again.
            </p>
        `;

    }

}
