import logo from './logo1.webp';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Go Through the  <code>LaadliBhog's </code> Page.
        </p>
        <a
          className="App-link"
          href="https://laadlibhog.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
         Open LaadliBhog's Portfolio
        </a>
      </header>
    </div>
  );
}

export default App;
