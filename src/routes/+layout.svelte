<svelte:head>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link
    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
    rel="stylesheet"
  />
</svelte:head>

<div class="app-shell">
  <header>
    <div class="logo">
      <span>Class Teacher</span>
      <p>Conectando escolas e professores substitutos</p>
    </div>
    <nav>
      <a href="/" data-sveltekit-preload-data="hover">Início</a>
      <a href="/register" data-sveltekit-preload-data="hover">Cadastrar professor</a>
    </nav>
  </header>
  <slot />
  <footer>
    <p>© {new Date().getFullYear()} Class Teacher. Plataforma segura para contratações relâmpago.</p>
  </footer>
</div>

<style>
  .app-shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    padding: 1.5rem;
  }

  header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  .logo span {
    font-size: 1.35rem;
    font-weight: 600;
  }

  .logo p {
    margin: 0;
    color: #6b7280;
    font-size: 0.9rem;
  }

  nav {
    display: flex;
    gap: 1rem;
  }

  nav a {
    text-decoration: none;
    font-weight: 500;
    color: #4338ca;
    padding: 0.4rem 0.8rem;
    border-radius: 999px;
    transition: background 0.2s ease;
  }

  nav a:hover {
    background: rgba(67, 56, 202, 0.08);
  }

  footer {
    margin-top: auto;
    text-align: center;
    font-size: 0.9rem;
    color: #6b7280;
  }

  @media (max-width: 640px) {
    .app-shell {
      padding: 1rem;
    }

    header {
      flex-direction: column;
      align-items: flex-start;
    }

    nav {
      width: 100%;
      justify-content: space-between;
    }
  }
</style>