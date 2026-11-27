# Skycast – React Multi-Page Weather App

A responsive, client-side weather application built with **React 18**, **React Router v6** and **Vite**.
It fetches live weather from the **Open-Meteo** REST API and saves user preferences in **localStorage**.

> Repository: `https://github.com/<your-username>/react-weather-app` *(replace with your link)*

## Features

- **Three routes** (no full-page reloads): `/` Home dashboard, `/about` build stack, `/contact` accessible form
- **Shared `<Navbar>`** using `NavLink`, with active-link styling
- **Live weather** (temperature, humidity, conditions, plus feels-like and wind) fetched on mount with `useEffect`
- **Controlled `<select>`** with 7 global cities; changing it triggers a new API request
- **Persistent settings** in localStorage: temperature unit (°C / °F), theme (dark / light) and last selected city
- Loading, error and retry states; stale requests cancelled with `AbortController`
- Accessible: paired `<label>`s, skip link, ARIA states, visible focus, reduced-motion support

## API choice

**[Open-Meteo](https://open-meteo.com/)** – a free weather API for non-commercial use that needs **no API key**,
so the project runs immediately after cloning. It returns current temperature, relative humidity and a WMO weather code
that the app translates into a text label and icon.

Endpoint used:

```
GET https://api.open-meteo.com/v1/forecast
    ?latitude=27.7172&longitude=85.324
    &current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,is_day
    &timezone=auto
```

## Environment variables

**None required.** There is no `.env` file to configure. (If you later switch to OpenWeatherMap, create a `.env` file
with `VITE_OWM_API_KEY=your_key` and read it via `import.meta.env.VITE_OWM_API_KEY`. `.env` is already git-ignored.)

## Local setup

Requirements: Node.js 18+ and npm.

```bash
git clone https://github.com/<your-username>/react-weather-app.git
cd react-weather-app
npm install
npm run dev        # http://localhost:5173
```

Other commands:

```bash
npm run build      # production build into /dist
npm run preview    # serve the production build locally
```

## Folder structure

```
react-weather-app/
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── .gitignore
└── src/
    ├── main.jsx                  # entry: BrowserRouter + SettingsProvider
    ├── App.jsx                   # Navbar + <Routes>
    ├── index.css                 # theme variables & responsive styles
    ├── components/
    │   ├── Navbar.jsx
    │   ├── CitySelect.jsx        # controlled <select>
    │   ├── UnitToggle.jsx
    │   └── WeatherCard.jsx
    ├── pages/
    │   ├── Home.jsx
    │   ├── About.jsx
    │   ├── Contact.jsx
    │   └── NotFound.jsx
    ├── hooks/
    │   ├── useLocalStorage.js    # state synced to localStorage
    │   └── useWeather.js         # fetch-on-city-change hook
    ├── context/
    │   └── SettingsContext.jsx   # unit, theme, city (shared state)
    ├── services/
    │   └── weatherApi.js         # Open-Meteo wrapper
    ├── data/
    │   └── cities.js
    └── utils/
        ├── temperature.js
        └── weatherCodes.js
```

## How infinite render loops are avoided

- `useWeather` depends on `city.id` (a string) rather than the `city` object, so it only re-runs when the city really changes.
- `useLocalStorage` reads storage once through a lazy `useState` initialiser and writes only when `[key, value]` changes.
- The context value is memoised with `useMemo`.
- Temperature units are converted client-side, so toggling °C/°F never refetches.

## Testing persistence

1. Pick a city, switch to °F and the light theme.
2. Refresh the page or close and reopen the browser – all three choices remain.
3. Inspect them in DevTools → Application → Local Storage (`weather:unit`, `weather:theme`, `weather:city`).

## Deploying to GitHub

```bash
git init
git add .
git commit -m "Initial commit: React multi-page weather app"
git branch -M main
git remote add origin https://github.com/<your-username>/react-weather-app.git
git push -u origin main
```

Make the repository **Public** (Settings → General → Danger Zone → Change visibility) before submitting.

## Credits

Weather data: [Open-Meteo.com](https://open-meteo.com/) (CC BY 4.0).
