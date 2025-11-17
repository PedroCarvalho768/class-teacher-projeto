<script lang="ts">
	type FormDataShape = {
		fullName: string;
		email: string;
		cpf: string;
		phone: string;
		subject: string;
		experience: string;
		availability: string;
		bio: string;
		acceptTerms: boolean;
	};

	type FormField = keyof FormDataShape | 'resume' | 'certificates';

	type ApiResponse = {
		message?: string;
		errors?: Partial<Record<FormField, string>>;
	};

	const subjects = [
		'Matemática',
		'Língua Portuguesa',
		'Ciências',
		'História',
		'Geografia',
		'Idiomas',
		'Tecnologia',
		'Educação Infantil'
	];

	const availabilityOptions = ['Manhã', 'Tarde', 'Noite', 'Plantão'];
	const FILE_LIMIT = 5 * 1024 * 1024; // 5MB

	const emptyForm: FormDataShape = {
		fullName: '',
		email: '',
		cpf: '',
		phone: '',
		subject: subjects[0],
		experience: '',
		availability: availabilityOptions[0],
		bio: '',
		acceptTerms: false
	};

	let form: FormDataShape = { ...emptyForm };
	let resumeFile: File | null = null;
	let certificateFiles: File[] = [];
	let resumeInputRef: HTMLInputElement | null = null;
	let certificatesInputRef: HTMLInputElement | null = null;
	let touched = false;
	let submitting = false;
	let successMessage = '';
	let errors: Partial<Record<FormField, string>> = {};
	let generalError = '';

	const phoneMask = (value: string) =>
		value
			.replace(/\D/g, '')
			.replace(/(\d{2})(\d)/, '($1) $2')
			.replace(/(\d{4,5})(\d{4})$/, '$1-$2')
			.slice(0, 15);

	const cpfMask = (value: string) =>
		value
			.replace(/\D/g, '')
			.slice(0, 11)
			.replace(/(\d{3})(\d)/, '$1.$2')
			.replace(/(\d{3})(\d)/, '$1.$2')
			.replace(/(\d{3})(\d{2})$/, '$1-$2');

	const cleanCPF = (value: string) => value.replace(/\D/g, '');

	const isValidCPF = (cpf: string) => {
		const digits = cleanCPF(cpf);
		if (!digits || digits.length !== 11 || /^([0-9])\1+$/.test(digits)) {
			return false;
		}

		const calcCheck = (base: number) => {
			let sum = 0;
			for (let i = 0; i < base; i += 1) {
				sum += parseInt(digits.charAt(i)) * (base + 1 - i);
			}
			const result = (sum * 10) % 11;
			return result === 10 ? 0 : result;
		};

		return calcCheck(9) === parseInt(digits.charAt(9)) && calcCheck(10) === parseInt(digits.charAt(10));
	};

	const formatExperience = (value: string) => value.replace(/[^0-9]/g, '').slice(0, 2);
	const formatFileInfo = (file: File) => `${file.name} · ${(file.size / 1024).toFixed(1)} KB`;

	const validate = () => {
		const nextErrors: Partial<Record<FormField, string>> = {};

		if (!form.fullName.trim()) {
			nextErrors.fullName = 'Informe seu nome completo';
		}
		if (!form.email.match(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/)) {
			nextErrors.email = 'E-mail inválido';
		}
		if (!isValidCPF(form.cpf)) {
			nextErrors.cpf = 'CPF inválido';
		}
		if (form.phone.replace(/\D/g, '').length < 11) {
			nextErrors.phone = 'Telefone deve ter DDD + 9 dígitos';
		}
		if (!form.experience) {
			nextErrors.experience = 'Informe os anos de experiência';
		}
		if (form.bio.trim().length < 20) {
			nextErrors.bio = 'Conte um pouco mais sobre você (mínimo 20 caracteres)';
		}
		if (!resumeFile) {
			nextErrors.resume = 'Anexe seu currículo em PDF (até 5MB)';
		} else if (resumeFile.type !== 'application/pdf' || resumeFile.size > FILE_LIMIT) {
			nextErrors.resume = 'O currículo deve ser um PDF de até 5MB';
		}
		if (!certificateFiles.length) {
			nextErrors.certificates = 'Envie pelo menos um certificado em PDF';
		} else if (certificateFiles.some((file) => file.type !== 'application/pdf' || file.size > FILE_LIMIT)) {
			nextErrors.certificates = 'Todos os certificados devem ser PDFs de até 5MB';
		}
		if (!form.acceptTerms) {
			nextErrors.acceptTerms = 'É necessário aceitar os termos';
		}

		return nextErrors;
	};

	const refreshErrorsIfNeeded = () => {
		if (touched) {
			errors = validate();
		}
	};

	const handleResumeChange = (event: Event) => {
		const input = event.currentTarget as HTMLInputElement;
		resumeFile = input?.files?.[0] ?? null;
		refreshErrorsIfNeeded();
	};

	const handleCertificatesChange = (event: Event) => {
		const input = event.currentTarget as HTMLInputElement;
		certificateFiles = input?.files ? Array.from(input.files) : [];
		refreshErrorsIfNeeded();
	};

	const resetFiles = () => {
		resumeFile = null;
		certificateFiles = [];
		if (resumeInputRef) resumeInputRef.value = '';
		if (certificatesInputRef) certificatesInputRef.value = '';
	};

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		touched = true;
		successMessage = '';
		generalError = '';
		errors = validate();

		if (Object.keys(errors).length) {
			return;
		}

		submitting = true;

		try {
			const submission = new FormData();
			(Object.entries(form) as [keyof FormDataShape, string | boolean][]).forEach(([key, value]) => {
				submission.append(key, String(value));
			});
			if (resumeFile) {
				submission.append('resume', resumeFile);
			}
			certificateFiles.forEach((file) => submission.append('certificates', file));

			const response = await fetch('/api/register', {
				method: 'POST',
				body: submission
			});
			const payload: ApiResponse = await response.json().catch(() => ({}));

			if (!response.ok) {
				errors = payload?.errors ?? {};
				generalError = payload?.message ?? 'Não foi possível enviar seu cadastro. Tente novamente.';
				return;
			}

			errors = {};
			generalError = '';
			const firstName = form.fullName.split(' ')[0] || 'professor(a)';
			successMessage =
				payload?.message ?? `Cadastro recebido! Em breve entraremos em contato, ${firstName}.`;
			form = { ...emptyForm };
			resetFiles();
			touched = false;
		} catch (error) {
			generalError = 'Erro de rede. Verifique sua conexão e tente novamente.';
		} finally {
			submitting = false;
		}
	}
</script>

<form class="registration-card" on:submit|preventDefault={handleSubmit}>
	<header>
		<p class="eyebrow">Cadastro para professores substitutos</p>
		<h2>Quero dar aula!</h2>
		<p class="subtitle">
			Compartilhe suas credenciais para que escolas encontrem você com rapidez e segurança.
		</p>
	</header>

	<div class="fields">
		<label>
			<span>Nome completo *</span>
			<input
				type="text"
				placeholder="Digite seu nome"
				bind:value={form.fullName}
				on:input={refreshErrorsIfNeeded}
				class:touched={touched}
				aria-invalid={touched && !!errors.fullName}
			/>
			{#if touched && errors.fullName}
				<small>{errors.fullName}</small>
			{/if}
		</label>

		<label>
			<span>E-mail profissional *</span>
			<input
				type="email"
				placeholder="nome@dominio.com"
				bind:value={form.email}
				on:input={refreshErrorsIfNeeded}
				class:touched={touched}
				aria-invalid={touched && !!errors.email}
			/>
			{#if touched && errors.email}
				<small>{errors.email}</small>
			{/if}
		</label>

		<label>
			<span>CPF *</span>
			<input
				type="text"
				placeholder="000.000.000-00"
				bind:value={form.cpf}
				on:input={(event) => {
					form.cpf = cpfMask((event.target as HTMLInputElement).value);
					refreshErrorsIfNeeded();
				}}
				class:touched={touched}
				aria-invalid={touched && !!errors.cpf}
			/>
			{#if touched && errors.cpf}
				<small>{errors.cpf}</small>
			{/if}
		</label>

		<label>
			<span>Telefone com WhatsApp *</span>
			<input
				type="tel"
				placeholder="(11) 99999-9999"
				bind:value={form.phone}
				on:input={(event) => {
					form.phone = phoneMask((event.target as HTMLInputElement).value);
					refreshErrorsIfNeeded();
				}}
				class:touched={touched}
				aria-invalid={touched && !!errors.phone}
			/>
			{#if touched && errors.phone}
				<small>{errors.phone}</small>
			{/if}
		</label>

		<label>
			<span>Área de atuação *</span>
			<select bind:value={form.subject}>
				{#each subjects as option}
					<option value={option}>{option}</option>
				{/each}
			</select>
		</label>

		<label>
			<span>Anos de experiência *</span>
			<input
				type="text"
				inputmode="numeric"
				placeholder="Ex: 5"
				bind:value={form.experience}
				on:input={(event) => {
					form.experience = formatExperience((event.target as HTMLInputElement).value);
					refreshErrorsIfNeeded();
				}}
				class:touched={touched}
				aria-invalid={touched && !!errors.experience}
			/>
			{#if touched && errors.experience}
				<small>{errors.experience}</small>
			{/if}
		</label>

		<label>
			<span>Disponibilidade *</span>
			<select bind:value={form.availability}>
				{#each availabilityOptions as option}
					<option value={option}>{option}</option>
				{/each}
			</select>
		</label>

		<label>
			<span>Mini bio *</span>
			<textarea
				rows="3"
				placeholder="Conte sobre sua experiência, certificações e metodologias."
				bind:value={form.bio}
				on:input={refreshErrorsIfNeeded}
				class:touched={touched}
				aria-invalid={touched && !!errors.bio}
			></textarea>
			{#if touched && errors.bio}
				<small>{errors.bio}</small>
			{/if}
		</label>

		<div class="upload-field">
			<label>
				<span>Currículo em PDF *</span>
				<input
					type="file"
					accept="application/pdf"
					on:change={handleResumeChange}
					bind:this={resumeInputRef}
				/>
			</label>
			{#if resumeFile}
				<p class="file-chip">{formatFileInfo(resumeFile)}</p>
			{/if}
			{#if touched && errors.resume}
				<small>{errors.resume}</small>
			{/if}
		</div>

		<div class="upload-field">
			<label>
				<span>Certificados (PDF) *</span>
				<input
					type="file"
					accept="application/pdf"
					multiple
					on:change={handleCertificatesChange}
					bind:this={certificatesInputRef}
				/>
				<small class="hint">Você pode selecionar mais de um arquivo.</small>
			</label>
			{#if certificateFiles.length}
				<ul class="files-preview">
					{#each certificateFiles as file}
						<li>{formatFileInfo(file)}</li>
					{/each}
				</ul>
			{/if}
			{#if touched && errors.certificates}
				<small>{errors.certificates}</small>
			{/if}
		</div>
	</div>

	<label class="terms">
		<input type="checkbox" bind:checked={form.acceptTerms} on:change={refreshErrorsIfNeeded} />
		<span>
			Autorizo o compartilhamento dos meus dados com instituições de ensino parceiras.
		</span>
	</label>
	{#if touched && errors.acceptTerms}
		<small class="error-inline">{errors.acceptTerms}</small>
	{/if}

	{#if generalError}
		<p class="error-global" role="alert">{generalError}</p>
	{/if}

	<button type="submit" disabled={submitting}>
		{submitting ? 'Enviando...' : 'Enviar cadastro'}
	</button>

	{#if successMessage}
		<p class="success" role="status" aria-live="polite">{successMessage}</p>
	{/if}
</form>

<style>
	:global(body) {
		font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
		background: radial-gradient(circle at top, #f5f4ff, #fdfdfd 55%);
		min-height: 100vh;
		margin: 0;
		color: #1f2933;
	}

	.registration-card {
		background: #fff;
		border-radius: 24px;
		padding: 2.5rem;
		box-shadow: 0 20px 45px rgba(65, 55, 155, 0.15);
		max-width: 520px;
		margin: 0 auto;
		border: 1px solid rgba(99, 102, 241, 0.15);
	}

	header {
		text-align: left;
		margin-bottom: 1.5rem;
	}

	.eyebrow {
		font-size: 0.85rem;
		text-transform: uppercase;
		letter-spacing: 0.16rem;
		color: #6366f1;
		margin-bottom: 0.4rem;
	}

	h2 {
		margin: 0 0 0.5rem;
		font-size: 2rem;
	}

	.subtitle {
		margin: 0;
		color: #4b5563;
		font-size: 0.95rem;
	}

	.fields {
		display: grid;
		gap: 1rem;
	}

	label {
		display: flex;
		flex-direction: column;
		font-size: 0.95rem;
		color: #1f2933;
		gap: 0.35rem;
	}

	.upload-field {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.upload-field input[type='file'] {
		border: 1px dashed rgba(99, 102, 241, 0.5);
		border-radius: 12px;
		padding: 0.8rem;
		background: rgba(99, 102, 241, 0.05);
		cursor: pointer;
	}

	.file-chip {
		margin: 0;
		background: rgba(79, 70, 229, 0.1);
		color: #4338ca;
		padding: 0.6rem 0.9rem;
		border-radius: 999px;
		font-size: 0.85rem;
		width: fit-content;
	}

	.files-preview {
		margin: 0;
		padding-left: 1.2rem;
		color: #475569;
		font-size: 0.85rem;
	}

	.hint {
		margin-top: -0.2rem;
		color: #94a3b8;
	}

	input,
	select,
	textarea {
		border-radius: 12px;
		border: 1px solid #d5d7f4;
		padding: 0.85rem 1rem;
		font-size: 1rem;
		transition: border-color 0.2s ease, box-shadow 0.2s ease;
		background: #fdfdff;
	}

	input:focus,
	select:focus,
	textarea:focus {
		outline: none;
		border-color: #6366f1;
		box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
	}

	textarea {
		min-height: 120px;
		resize: vertical;
	}

	button {
		margin-top: 1rem;
		width: 100%;
		padding: 1rem;
		border-radius: 999px;
		border: none;
		font-size: 1rem;
		font-weight: 600;
		background: linear-gradient(120deg, #6366f1, #8b5cf6);
		color: white;
		cursor: pointer;
		transition: transform 0.2s ease, box-shadow 0.2s ease;
	}

	button:disabled {
		opacity: 0.7;
		cursor: wait;
		box-shadow: none;
	}

	button:not(:disabled):hover {
		transform: translateY(-1px);
		box-shadow: 0 15px 30px rgba(99, 102, 241, 0.35);
	}

	small {
		color: #dc2626;
		font-size: 0.8rem;
	}

	.success {
		margin-top: 1rem;
		background: #ecfdf5;
		color: #047857;
		padding: 0.85rem 1rem;
		border-radius: 12px;
		border: 1px solid #a7f3d0;
	}

	.error-global {
		margin-top: 1rem;
		background: #fef2f2;
		color: #b91c1c;
		padding: 0.85rem 1rem;
		border-radius: 12px;
		border: 1px solid #fecaca;
	}

	.terms {
		flex-direction: row;
		align-items: flex-start;
		gap: 0.75rem;
		margin-top: 1rem;
		font-size: 0.9rem;
		color: #4b5563;
	}

	.terms input {
		width: auto;
		margin-top: 0.35rem;
	}

	.error-inline {
		margin-top: 0.2rem;
	}

	@media (max-width: 640px) {
		.registration-card {
			padding: 1.75rem;
			border-radius: 18px;
		}
	}
</style>
