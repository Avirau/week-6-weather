const stack = [
  ["React 18", "Component-based UI, hooks (useState, useEffect, useMemo, useContext)."],
  ["React Router v6", "Client-side routing for /, /about and /contact without page reloads."],
  ["Vite", "Fast development server and production bundler."],
  ["Open-Meteo REST API", "Free, keyless source of live temperature, humidity and conditions."],
  ["Fetch API + AbortController", "Asynchronous requests with cancellation of stale calls."],
  ["Web Storage (localStorage)", "Persists the unit, theme and last selected city."],
  ["Plain CSS with variables", "Responsive layout and light/dark theming."],
];

export default function About() {
  return (
    <section className="prose">
      <h1>About Skycast</h1>
      <p>
        Skycast is a client-side, multi-page weather application built as a university project. It shows how
        routing, asynchronous data fetching and persistent settings fit together in a modern React app.
      </p>

      <h2>Build stack</h2>
      <ul className="stack">
        {stack.map(([name, desc]) => (
          <li key={name}>
            <strong>{name}</strong>
            <span>{desc}</span>
          </li>
        ))}
      </ul>

      <h2>How it works</h2>
      <p>
        When the home page mounts, a custom hook requests the weather for your saved city (Kathmandu on first
        visit). Choosing another city updates shared state, which triggers a new request. Your temperature unit,
        theme and city are written to localStorage, so they survive refreshes and restarts.
      </p>
    </section>
  );
}
