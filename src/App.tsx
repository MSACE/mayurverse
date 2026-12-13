import { Profile } from "./components/Profile";
export default function App() {
  return (
    <main>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <Profile />
    </main>
  );
}
