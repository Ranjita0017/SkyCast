# 🌤️ SkyCast – Weather Application

SkyCast is a weather application built using **React.js, JavaScript, and Material UI (MUI)**. It allows users to search for a city and retrieve its current weather information using the OpenWeatherMap API.

The application displays important weather details in a clean and user-friendly interface.

## ✨ Features

- **City Search:** Search for weather information by entering a city name.
- **Current Temperature:** Displays the current temperature in Celsius.
- **Weather Information Card:** Displays weather details using Material UI components.
- **Maximum Temperature:** Shows the maximum temperature of the searched city.
- **Minimum Temperature:** Shows the minimum temperature of the searched city.
- **Feels Like:** Displays the perceived temperature.
- **Humidity:** Provides information about the current humidity level.
- **City Name:** Displays the name of the searched city.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| Material UI (MUI) | UI components |
| CSS | Styling |
| OpenWeatherMap API | Weather data |
| Vite | Development environment |

## 📂 Project Structure

```text
SkyCast/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   │
│   ├── InfoBox.css
│   ├── InfoBox.jsx
│   │
│   ├── main.jsx
│   │
│   ├── SearchBox.css
│   ├── SearchBox.jsx
│   │
│   ├── WeatherApp.css
│   └── WeatherApp.jsx
│
├── .env
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

## ⚙️ Installation and Setup

Follow these steps to run SkyCast locally.

### 1. Clone the repository

```bash
git clone https://github.com/Ranjita0017/SkyCast.git
```

### 2. Navigate to the project directory

```bash
cd SkyCast
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add your OpenWeatherMap API credentials.

```env
VITE_API_URL=https://api.openweathermap.org/data/2.5/weather
VITE_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with your own API key.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL provided in your terminal to access the application.

## 🌐 API Integration

SkyCast uses the **OpenWeatherMap API** to retrieve real-time weather information for the searched city.

API Endpoint:

```text
https://api.openweathermap.org/data/2.5/weather
```

The application retrieves weather information such as:

- Temperature
- Maximum Temperature
- Minimum Temperature
- Feels Like Temperature
- Humidity
- City Name

API Documentation: [OpenWeatherMap](https://openweathermap.org/api)

## 📸 Application Preview

<!-- Add screenshots of your application here -->

## 🚀 Future Improvements

- Add a 5-day weather forecast.
- Display dynamic weather icons based on weather conditions.
- Improve the responsive design for mobile devices.
- Add loading indicators and improved error handling.
- Display additional weather details such as wind speed and atmospheric pressure.

## 👩‍💻 Author

**Ranjita Das**

GitHub: [Ranjita0017](https://github.com/Ranjita0017)

---

If you like this project, feel free to ⭐ the repository!