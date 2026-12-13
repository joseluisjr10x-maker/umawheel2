import './styles.css';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('No se encontró el contenedor principal.');
}

app.innerHTML = `
  <main class="shell">
    <section class="welcome" aria-labelledby="app-title">
      <p class="eyebrow">PROJECT ALPHA · 2.0.0</p>
      <h1 id="app-title">UmaWheel <span>2.0</span></h1>
      <p class="intro">Una nueva generación está en preparación.</p>
      <div class="status" role="status">
        <span class="status-dot"></span>
        Entorno de desarrollo inicializado
      </div>
      <p class="note">La ruleta original y sus datos se integrarán después de auditar el proyecto legado.</p>
    </section>
  </main>
`;
