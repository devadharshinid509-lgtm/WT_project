# 🚑 EmergencyConnect

## Emergency Assistance and Nearby Healthcare Facility Finder

EmergencyConnect is a web application designed to provide quick access to emergency services, basic first-aid guidance, and nearby healthcare facilities.

The main purpose of this project is to help users quickly access important emergency information and find nearby healthcare facilities during urgent situations.

---

## 🎯 Project Objective

The main objectives of EmergencyConnect are:

- Provide important emergency contact numbers.
- Provide basic first-aid guidance.
- Allow users to find nearby healthcare facilities.
- Provide one-click calling for emergency services.
- Retrieve nearby facility information using a REST API.
- Display API data dynamically using JavaScript.
- Demonstrate important Web Technologies concepts.

---

## 🏥 Industrial Application

**Application Area:** Healthcare / Emergency Services / Public Safety

EmergencyConnect can be used as a simple emergency assistance platform that provides emergency contact information, basic first-aid guidance, and nearby healthcare facility information.

---

# ✨ Main Features

## 1. 🚨 Emergency Contacts

EmergencyConnect provides quick access to important emergency services.

The application includes:

- Ambulance
- Police
- Fire & Rescue
- Women Helpline
- Child Helpline

Users can click the **Call Now** button to initiate a phone call on a supported device.

Example:

```html
<a href="tel:108">📞 Call Now</a>
```

---

## 2. 🩹 First Aid

The application provides basic first-aid information for common emergency situations.

Topics include:

- Cuts & Bleeding
- Burns
- Fainting
- Nose Bleeding
- Heat Exhaustion
- Minor Injuries

This information is stored locally in the frontend and does not require an external API.

---

## 3. 📍 Nearby Healthcare Facilities

The Nearby Facilities feature is the only API-based feature of the application.

The user allows location access through the browser.

The application obtains:

- Latitude
- Longitude

These coordinates are sent to the backend.

The backend then requests nearby healthcare facility data from the OpenStreetMap Overpass API.

The returned JSON data is sent back to the frontend and displayed dynamically.

---

# 🏗️ Project Structure

```text
EmergencyConnect/
│
├── backend/
│   ├── .env
│   ├── package.json
│   ├── server.js
│   │
│   └── routes/
│       └── facilityRoutes.js
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md
```

---

# 💻 Technologies Used

## Frontend

- HTML5
- CSS3
- JavaScript

## Backend

- Node.js
- Express.js
- CORS

## APIs and Browser Technologies

- Browser Geolocation API
- Fetch API
- OpenStreetMap Overpass API
- REST API
- JSON
- DOM Manipulation

---

# 🔄 Application Flow

```text
                    EMERGENCYCONNECT
                           |
          +----------------+----------------+
          |                |                |
          v                v                v
 Emergency Contacts    First Aid      Nearby Facilities
          |                |                |
          v                v                v
   Fixed Numbers       Local Data       Geolocation
          |                                 |
          v                                 v
    One-click Call                    Latitude + Longitude
                                            |
                                            v
                                        fetch()
                                            |
                                            v
                                  Node.js + Express
                                            |
                                            v
                                   REST API Route
                                            |
                                            v
                               OpenStreetMap Overpass
                                            |
                                            v
                                       JSON Data
                                            |
                                            v
                                  Backend Response
                                            |
                                            v
                                     Frontend JS
                                            |
                                            v
                                  DOM Manipulation
                                            |
                                            v
                              Nearby Facility Cards
```

---

# 🌐 Backend API

The backend provides the following endpoint:

```text
GET /api/facilities
```

It accepts latitude and longitude as query parameters.

Example:

```text
http://localhost:5000/api/facilities?lat=11.0168&lon=76.9558
```

Here:

```text
lat = latitude
lon = longitude
```

---

# 📡 HTTP Request

When the user searches for nearby facilities, the frontend sends a request to the backend.

Example:

```text
GET /api/facilities?lat=11.0168&lon=76.9558
```

The backend receives the coordinates and processes the request.

---

# 📦 HTTP Response

The backend returns facility information in JSON format.

Example:

```json
{
  "version": 0.6,
  "elements": [
    {
      "type": "node",
      "id": 123456,
      "lat": 11.017,
      "lon": 76.956,
      "tags": {
        "amenity": "hospital",
        "name": "Example Hospital"
      }
    }
  ]
}
```

The actual facilities depend on the OpenStreetMap data available for the selected location.

---

# 🔌 REST API Flow

The Nearby Facilities feature works as follows:

```text
User Location
     ↓
Latitude + Longitude
     ↓
Frontend fetch()
     ↓
Node.js Backend
     ↓
/api/facilities
     ↓
Overpass API
     ↓
JSON Response
     ↓
Backend
     ↓
Frontend
     ↓
DOM Manipulation
     ↓
Nearby Facilities
```

---

# 📍 Geolocation

The browser's Geolocation API is used to obtain the user's location.

JavaScript uses:

```javascript
navigator.geolocation.getCurrentPosition()
```

The browser provides:

```text
Latitude
Longitude
```

These values are then sent to the backend.

---

# 🔄 Fetch API

The frontend communicates with the backend using JavaScript `fetch()`.

Example:

```javascript
const response = await fetch(
    `http://localhost:5000/api/facilities?lat=${latitude}&lon=${longitude}`
);

const data = await response.json();
```

The response is converted into JavaScript JSON data using:

```javascript
response.json()
```

---

# 🧩 DOM Manipulation

After receiving the JSON response, JavaScript processes the facility information and dynamically creates facility cards.

The project uses DOM methods such as:

```javascript
document.createElement()
```

and:

```javascript
appendChild()
```

This allows the webpage to display the API results without manually writing each facility in HTML.

---

# 📞 One-click Calling

Emergency contact numbers use the HTML telephone link:

```html
<a href="tel:108">
    📞 Call Now
</a>
```

On a supported mobile device, this can open the phone dialer.

---

# ▶️ How to Run the Project

## Step 1 — Open the Project

Open the `EmergencyConnect` folder in Visual Studio Code.

---

## Step 2 — Open Backend Terminal

Open the VS Code terminal and move into the backend folder:

```bash
cd backend
```

---

## Step 3 — Install Dependencies

Run:

```bash
npm install
```

This installs the required backend packages.

---

## Step 4 — Start the Backend

Run:

```bash
npm start
```

The backend should start at:

```text
http://localhost:5000
```

You should see:

```text
EmergencyConnect Backend running at http://localhost:5000
```

---

## Step 5 — Test the Backend

Open the following URL in your browser:

```text
http://localhost:5000
```

Expected response:

```json
{
  "message": "EmergencyConnect Backend is running",
  "status": "success"
}
```

---

## Step 6 — Test the Facility API

Open:

```text
http://localhost:5000/api/facilities?lat=11.0168&lon=76.9558
```

The backend should return JSON containing nearby healthcare facility information.

---

## Step 7 — Run the Frontend

Open the `frontend` folder.

Open `index.html` using VS Code Live Server or another local web server.

Then:

1. Open EmergencyConnect.
2. Go to **Nearby Facilities**.
3. Click **Use My Location**.
4. Allow location access.
5. The frontend gets the latitude and longitude.
6. The frontend sends them to the backend.
7. The backend requests facility data.
8. The results are displayed on the webpage.

---

# 🔐 Privacy

The Nearby Facilities feature uses browser location permission.

Location access is requested when the user chooses the location-based facility search.

The application does not require the user to manually enter their exact address.

---

# ⚠️ Important Note

EmergencyConnect is an educational Web Technologies project.

The first-aid information provided by the application is basic guidance and should not replace professional medical advice.

Nearby facility information depends on data available in OpenStreetMap.

The facility API provides mapped facility information. It does **not** represent live hospital bed availability, ambulance availability, or emergency-room capacity.

---

# 📚 Web Technologies Concepts Demonstrated

This project demonstrates the following concepts:

- HTML5
- CSS3
- JavaScript
- URL Structure
- URL Parsing
- DNS
- HTTP Request
- HTTP Response
- REST API
- JSON
- Fetch API
- Geolocation API
- DOM Manipulation
- Node.js
- Express.js
- CORS
- Chrome DevTools
- Network Tab
- Lighthouse

---

# 🧪 Testing

The project can be tested using:

### Browser

- Google Chrome

### Developer Tools

- Network Tab
- Console
- Lighthouse
- Application/Permissions

The Network tab can be used to observe:

```text
Frontend
    ↓
HTTP Request
    ↓
Backend
    ↓
External API
    ↓
JSON Response
```

---

# 🚀 Future Improvements

Possible future improvements include:

- Display facilities on an interactive map.
- Calculate distance from the user's location.
- Add facility search by category.
- Add route/navigation support.
- Add configurable search radius.
- Add more healthcare facility categories.
- Add database support.
- Add user accounts.
- Improve accessibility and mobile support.

---

# 👩‍💻 Project Information

**Project Name:** EmergencyConnect

**Project Type:** Web Technologies Lab Project

**Application Area:** Healthcare / Emergency Services / Public Safety

**Frontend:** HTML, CSS, JavaScript

**Backend:** Node.js, Express.js

**API:** OpenStreetMap Overpass API