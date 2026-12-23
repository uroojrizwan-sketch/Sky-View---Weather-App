# 🌤️ SkyView — Modern Weather Forecast App

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
</p>

<p align="center">
  <strong>A modern, responsive, and interactive weather application for exploring weather conditions and forecasts around the world.</strong>
</p>

<p align="center">
  Built with React, Tailwind CSS, and the Open-Meteo Weather API.
</p>

---

## 🌍 About SkyView

**SkyView** is a modern weather forecasting web application designed to provide useful weather information through a clean, interactive, and user-friendly interface.

Users can search for cities around the world, explore current weather conditions, view hourly and 7-day forecasts, save their favourite cities, and customize their weather experience.

SkyView combines real-time weather data, interactive visualizations, responsive layouts, and helpful features in one application.

---

## ✨ Features

### 🌡️ Real-Time Weather Information
- Search for cities around the world.
- View current weather conditions.
- Display temperature and weather descriptions.
- Check feels-like temperature.
- View minimum and maximum temperatures.
- Get detailed weather information.

### 📊 Detailed Weather Statistics

Explore important weather information, including:

- Humidity
- Wind Speed
- Atmospheric Pressure
- Visibility
- UV Index

### ⏰ Hourly Weather Forecast
- Explore upcoming hourly weather conditions.
- View temperature changes throughout the day.
- Check weather conditions for upcoming hours.
- Understand how weather changes over time.

### 📅 7-Day Weather Forecast
- View forecasts for the upcoming seven days.
- Check daily temperatures.
- Explore expected weather conditions.
- Plan activities according to upcoming forecasts.

### ❤️ Favourite Cities
- Add cities to favourites.
- Remove saved cities.
- Quickly access favourite locations.
- Manage saved locations from the favourites section.

### 💾 Local Storage
- Save favourite cities in the browser.
- Remember user preferences.
- Preserve theme settings.
- Maintain temperature unit preferences.
- Keep saved information after refreshing the page.

### 🌗 Dark & Light Mode
- Switch between dark and light themes.
- Enjoy a comfortable viewing experience.
- Save theme preferences locally.

### 📍 Current Location
- Use device location to find local weather.
- Request location permission from the user.
- Convert geographical coordinates into a town name using BigDataCloud.

### 🔔 Notifications & Background Features
- Weather notifications on supported browsers.
- Service worker support.
- Background forecast updates where browser capabilities allow.
- Notification functionality while the application is open or running in a background tab.

**Note:** Notifications and location access require HTTPS or localhost. Background updates when the app is closed depend on browser support for periodic background sync. Guaranteed push notification delivery requires a push server.

### 📱 Progressive Web App (PWA)
- Installable application on supported browsers and devices.
- Service worker integration.
- App manifest and application icons.
- Improved app-like experience.

### 🎨 Modern User Interface
- Weather-related icons and visuals.
- Interactive weather cards.
- Clean dashboard layout.
- Modern gradients and styling.
- Organized weather information.

### 📱 Responsive Design
- Desktop-friendly interface.
- Tablet responsiveness.
- Mobile-friendly layouts.
- Responsive navigation and weather cards.

### ⚡ Additional Features
- Loading states while fetching weather data.
- Error handling for unsuccessful requests.
- Celsius and Fahrenheit conversion.
- Interactive navigation.
- Dynamic weather data rendering.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React 19 | Building reusable UI components |
| JavaScript ES6+ | Application logic |
| Vite 6 | Development server and production build |
| Tailwind CSS 4 | Responsive styling |
| React Router DOM | Page navigation |
| Open-Meteo API | Weather data and city search |
| Fetch API | API requests |
| React Hooks | State and component lifecycle |
| Context API | Shared application state |
| Local Storage | Saving preferences and favourites |
| Lucide React | Icons |
| Recharts | Weather data visualization |
| Leaflet | Interactive maps |
| Service Worker | Background and PWA-related features |

---

## 🌐 Weather API Integration

SkyView uses the **Open-Meteo API** to retrieve weather information.

Open-Meteo provides weather forecasting and geocoding services, allowing the application to search for locations and retrieve weather data using geographical coordinates.

### APIs Used

**1. Geocoding API**

Used to search for cities and retrieve their geographical coordinates.

https://geocoding-api.open-meteo.com/v1/search

**2. Weather Forecast API**

Used to retrieve current weather conditions, hourly forecasts, and daily forecasts.

https://api.open-meteo.com/v1/forecast

### How API Integration Works

1. The user enters a city name.
2. The Geocoding API searches for the requested location.
3. Latitude and longitude are retrieved.
4. The Forecast API uses these coordinates to fetch weather information.
5. React updates the application with the retrieved data.
6. Weather information is displayed through interactive components.

**Note:** Open-Meteo does not require an API key for its free non-commercial access.

### Location Services

SkyView can also use the device's location when the user grants permission.

BigDataCloud is used for reverse geocoding to convert geographical coordinates into a town name.

---

## 📂 Project Structure

The project follows a component-based React architecture to keep the application organized and maintainable.

```text
Sky-View---Weather-App/
│
├── public/
│   ├── icons/
│   ├── manifest.json
│   └── ...
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   └── sw.js
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

*Note: This is a representative project structure. Individual files and folders may vary depending on the implementation.*

---

## 🚀 Getting Started

Follow these steps to run SkyView on your local machine.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/uroojrizwan-sketch/Sky-View---Weather-App.git
```

### 2. Navigate to the Project Folder

```bash
cd Sky-View---Weather-App
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open the Application

Open the local URL displayed in your terminal.

Usually:

```text
http://localhost:5173
```

Now you can explore SkyView on your local machine!

---

## 📦 Production Build

To generate an optimized production build, run:

```bash
npm run build
```

Vite generates the production-ready files inside the `dist` directory.

To preview the production build locally:

```bash
npm run preview
```

---

## ☁️ Deployment

SkyView can be deployed using **Vercel**.

### Deployment Steps

1. Push the project to GitHub.
2. Open [Vercel](https://vercel.com/).
3. Import the SkyView GitHub repository.
4. Select Vite as the framework preset.
5. Set the build command to `npm run build`.
6. Set the output directory to `dist`.
7. Deploy the application.

Vercel can automatically deploy future updates when the connected GitHub repository receives changes on the configured production branch.

---

## 🧠 Key Concepts Practiced

This project provided practical experience with important frontend development concepts.

- React component-based architecture.
- React Hooks (`useState`, `useEffect`, `useContext`).
- Context API for shared application state.
- API integration using Fetch API.
- Asynchronous JavaScript (`async/await`).
- Dynamic rendering of API data.
- Conditional rendering.
- React Router DOM.
- Reusable UI components.
- Browser Local Storage.
- Responsive web design.
- Temperature conversion logic.
- Loading and error state management.
- Service workers and PWA concepts.
- Browser location and notification permissions.
- Git and GitHub version control.
- Production builds and deployment.

---

## 🎯 Project Goals

The main goal of SkyView was to strengthen practical frontend development skills by building a complete, interactive, and responsive React application.

Through this project, I explored how to:

- Build a real-world React application.
- Work with external APIs.
- Handle dynamic weather data.
- Manage application state.
- Implement persistent user preferences.
- Create reusable UI components.
- Design responsive interfaces.
- Work with browser APIs.
- Implement PWA-related features.
- Deploy a React application for production.

---

## 🔮 Future Improvements

Some ideas for future enhancements include:

- Weather alerts and notifications.
- More advanced weather visualizations.
- Additional forecast details.
- Improved performance through code splitting.
- More location-based weather features.

---

## 👩‍💻 Developer

**Urooj Rizwan**

Frontend Developer | React Developer

This project represents my practical learning experience with React, JavaScript, API integration, responsive design, and modern frontend development.

### 🔗 Connect With Me

- **GitHub:** [uroojrizwan-sketch](https://github.com/uroojrizwan-sketch)
- **Project Repository:** [SkyView — Weather App](https://github.com/uroojrizwan-sketch/Sky-View---Weather-App)

---

## ⭐ Support

If you find this project interesting or helpful, consider giving the repository a ⭐ on GitHub.

Your support and feedback are always appreciated!

---

<p align="center">
  <strong>🌤️ SkyView — Explore the Weather, Anywhere in the World!</strong>
</p>

<p align="center">
  Made with ❤️ using React.
</p>