# WorldWise

Keep track of the cities and countries you've visited on an interactive map.

WorldWise lets you log places you've traveled to, pins them on a Leaflet map, and organizes them by city and country. It includes a marketing homepage, pricing/product pages, a fake login flow, and a protected app area for managing your trips.

## Features

- Interactive map (Leaflet / React Leaflet) showing all visited cities, with click-to-add-city support
- City list and country list views with flags, dates, and notes
- Add a new city via a form that reverse-geocodes the clicked map position
- Geolocation support to center the map on your current position
- Fake authentication flow protecting the `/app` routes
- Lazy-loaded routes with a full-page spinner fallback

## Tech Stack

- React 18 + React Router v6
- Vite (build tool and dev server)
- React Leaflet / Leaflet (maps)
- react-datepicker
- json-server (mock REST API for cities data)
- ESLint

## Prerequisites

- Node.js and npm

## Installation

```bash
npm install
```

## Usage

The app expects a running mock API on `http://localhost:9000`, so start both the API and the dev server (in separate terminals):

```bash
npm run server
```

```bash
npm run dev
```

Other scripts:

```bash
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # run ESLint
```

### Login

The app uses a fake auth context. Log in at `/login` with:

- email: `jack@example.com`
- password: `qwerty`

## Project Structure

```
src/
  Components/     UI components (Map, CityList, CountryList, Form, Sidebar, ...)
  Contexts/       CitiesContext (city data/API) and FakeAuthContext (auth)
  hooks/          useGeolocation, useUrlPosition
  pages/          Homepage, Product, Pricing, Login, AppLayout, PageNotFound
data/
  cities.json     Mock data served by json-server
```
