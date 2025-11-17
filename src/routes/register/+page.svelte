<script lang="ts">
  import RegistrationForm from '$lib/components/RegistrationForm.svelte';
</script>

<svelte:head>
  <title>Cadastro de Professores • Class Teacher</title>
</svelte:head>

<section class="register-page">
  <div class="intro">
    <p class="eyebrow">Passo 1 · Cadastro</p>
    <h1>Crie seu perfil e fique visível para escolas que confiam na Class Teacher.</h1>
    <p>
      Enviaremos oportunidades alinhadas ao seu perfil, com confirmação de pagamento segura e
      acompanhamento do nosso time.
    </p>
    <ul>
      <li>Verificação de documentos em até 24h</li>
      <li>Alertas segmentados por disciplina e bairro</li>
      <li>Suporte humano durante o processo de contratação</li>
    </ul>
  </div>
  <RegistrationForm />
</section>

<style>
  .register-page {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    align-items: center;
    gap: 2.5rem;
  }

  .intro {
    max-width: 520px;
  }

  .eyebrow {
    text-transform: uppercase;
    letter-spacing: 0.2rem;
    color: #8b5cf6;
    font-weight: 600;
  }

  h1 {
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    color: #111827;
    line-height: 1.2;
  }

  .intro p {
    color: #475569;
    font-size: 1rem;
    line-height: 1.6;
  }

  .intro ul {
    list-style: none;
    padding: 0;
    margin-top: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    color: #1f2933;
    font-weight: 500;
  }

  .intro li::before {
    content: '•';
    color: #8b5cf6;
    margin-right: 0.4rem;
  }

  @media (max-width: 640px) {
    .register-page {
      padding-bottom: 2rem;
    }
  }
</style>