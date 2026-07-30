# WorldWise

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6-CA4245?logo=reactrouter&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-199900?logo=leaflet&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-4B32C3?logo=eslint&logoColor=white)

## Short description

WorldWise is a small travel-logging app that lets you keep track of the cities and countries you've visited. You click a spot on the map, it reverse-geocodes the location, and the city gets added to your list along with a date and a note.

## Technologies

React 18, React Router v6, Vite, React Leaflet / Leaflet, react-datepicker, json-server (mock API), ESLint

## Features

- Interactive map built with Leaflet/React Leaflet that shows every city you've added, with click-to-add support
- Separate city list and country list views, each showing flags, dates, and notes
- Adding a city reverse-geocodes the position you clicked on the map to fill in the city and country automatically
- Geolocation support to center the map on your current location
- A fake authentication flow that protects the `/app` routes from being viewed without logging in
- Lazy-loaded routes with a full-page spinner shown while a page chunk is loading
- A small marketing side to the app too, with a homepage, product page, and pricing page

## The process

This was built to practice React Router alongside a more real-world-shaped app than a single-page project, so it needed public marketing pages, a login flow, and a protected app area all in the same codebase. The map was the main challenge: getting Leaflet to play nicely with React's rendering (rather than fighting it) and turning a map click into an actual place name via reverse geocoding took some iteration. Cities are served from a local json-server mock API rather than a real database, which kept the focus on the frontend rather than backend setup.

## What I learned

- Wiring up nested and protected routes with React Router v6, including lazy loading with `Suspense`
- Using context (CitiesContext, FakeAuthContext) to share city data and auth state across the component tree without prop drilling
- Integrating a non-React library (Leaflet) inside a React app via React Leaflet
- Writing custom hooks (`useGeolocation`, `useUrlPosition`) to keep map/location logic reusable
- Running a mock REST API locally with json-server to develop against realistic data without a real backend

## How it can be improved

- Replace the fake auth context with real authentication and a real backend for storing cities
- Add the ability to edit or delete a city after it's been added
- Add loading and error states around the reverse-geocoding call
- Add tests around the context providers and the map interactions

## How to run the project

1. Clone the repo and run `npm install`
2. In one terminal, run `npm run server` to start the mock API on `http://localhost:9000`
3. In another terminal, run `npm run dev` to start the Vite dev server
4. Log in at `/login` with email `jack@example.com` and password `qwerty`
