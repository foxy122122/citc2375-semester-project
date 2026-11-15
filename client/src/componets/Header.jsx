import { Link } from 'react-router';
import '../App.css';
export default function Header() {
  return (
    <header>
      <hr />
      <h1>Cool Game Collection</h1>

      <nav aria-label="Main navigation" style={{
        display: 'flex',
        gap: '1rem',
        width: '100%',
      }}>
        <Link className="nav-link" to="/">Home</Link>
        <Link className="nav-link" to="/about">About</Link>
        <Link className="nav-link" to="/add">Add Game</Link>
      </nav>
    </header>
  );
}