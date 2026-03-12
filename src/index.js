import './styles.css';

console.log('Development project initialized!');

const app = document.getElementById('app');
app.innerHTML = `
  <h1>Welcome to Development Project</h1>
  <p>This is a combined build setup with:</p>
  <ul>
    <li>Webpack bundler</li>
    <li>Babel transpilation</li>
    <li>Development server</li>
    <li>ESLint & Prettier</li>
    <li>DevContainer support</li>
  </ul>
`;
