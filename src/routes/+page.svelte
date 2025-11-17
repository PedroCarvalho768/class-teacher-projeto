<svelte:head>
  <title>Class Teacher • Plataforma para professores substitutos</title>
</svelte:head>

<section class="hero">
  <div class="content">
    <p class="badge">Nova vaga? Resolva em minutos</p>
    <h1>
      Class Teacher conecta <span>professores substitutos</span> com escolas que precisam agir rápido.
    </h1>
    <p class="lead">
      Cadastre seu perfil, disponibilidade e áreas de atuação para ser encontrado por instituições de ensino verificadas.
    </p>
    <div class="actions">
      <a class="primary" href="/register">Quero me cadastrar</a>
      <a class="ghost" href="#como-funciona">Como funciona</a>
    </div>
    <ul class="metrics">
      <li>
        <strong>48h</strong>
        <span>Média para primeira contratação</span>
      </li>
      <li>
        <strong>+120</strong>
        <span>Escolas verificadas</span>
      </li>
      <li>
        <strong>Zero custo</strong>
        <span>para professores</span>
      </li>
    </ul>
  </div>
  <div class="card" aria-hidden="true">
    <p>Pronto para o próximo chamado?</p>
    <ul>
      <li>Atualize disponibilidade em tempo real</li>
      <li>Receba alertas segmentados</li>
      <li>Compartilhe certificados com 1 clique</li>
    </ul>
  </div>
</section>

<section id="como-funciona" class="steps">
  <h2>Cadastro em 3 passos</h2>
  <div class="grid">
    <article>
      <h3>1. Perfil profissional</h3>
      <p>Informe formação, disciplinas favoritas e experiência de sala de aula.</p>
    </article>
    <article>
      <h3>2. Disponibilidade</h3>
      <p>Agenda clara para manhã, tarde, noite e plantões de última hora.</p>
    </article>
    <article>
      <h3>3. Confirmação segura</h3>
      <p>Validamos documentos e liberamos você para receber convites da rede.</p>
    </article>
  </div>
  <a class="primary" href="/register">Começar agora</a>
</section>

<style>
  .hero {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2.5rem;
    align-items: center;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: rgba(79, 70, 229, 0.1);
    color: #4f46e5;
    padding: 0.35rem 0.9rem;
    border-radius: 999px;
    font-size: 0.85rem;
    font-weight: 600;
  }

  h1 {
    font-size: clamp(2rem, 5vw, 3.4rem);
    line-height: 1.2;
    margin: 1rem 0;
    color: #0f172a;
  }

  h1 span {
    color: #4c1d95;
  }

  .lead {
    color: #475569;
    font-size: 1.05rem;
    max-width: 46ch;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    margin: 2rem 0;
  }

  .primary,
  .ghost {
    text-decoration: none;
    font-weight: 600;
    border-radius: 999px;
    padding: 0.85rem 1.6rem;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .primary {
    background: linear-gradient(120deg, #4f46e5, #7c3aed);
    color: white;
    box-shadow: 0 12px 30px rgba(79, 70, 229, 0.35);
  }

  .primary:hover {
    transform: translateY(-1px);
  }

  .ghost {
    color: #4f46e5;
    border: 1px solid rgba(79, 70, 229, 0.3);
  }

  .metrics {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 2rem;
  }

  .metrics strong {
    font-size: 1.8rem;
    color: #0f172a;
  }

  .card {
    background: #0f172a;
    color: #f8fafc;
    padding: 2rem;
    border-radius: 24px;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1);
  }

  .card ul {
    margin: 1.5rem 0 0;
    padding-left: 1.2rem;
    color: rgba(248, 250, 252, 0.9);
  }

  .steps {
    margin-top: 4rem;
    text-align: center;
    padding: 3rem;
    background: rgba(79, 70, 229, 0.05);
    border-radius: 32px;
  }

  .steps h2 {
    margin-top: 0;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1.5rem;
    margin: 2rem 0;
  }

  article {
    background: white;
    border-radius: 18px;
    padding: 1.5rem;
    box-shadow: 0 15px 45px rgba(79, 70, 229, 0.12);
    text-align: left;
  }

  .steps .primary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  @media (max-width: 640px) {
    .card {
      order: -1;
    }
  }
</style>