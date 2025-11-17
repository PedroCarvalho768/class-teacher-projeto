import { json, type RequestHandler } from '@sveltejs/kit';
import { randomUUID } from 'crypto';

type FormField =
	| 'fullName'
	| 'email'
	| 'cpf'
	| 'phone'
	| 'subject'
	| 'experience'
	| 'availability'
	| 'bio'
	| 'acceptTerms'
	| 'resume'
	| 'certificates';

type RegistrationPayload = {
	fullName: string;
	email: string;
	cpf: string;
	phone: string;
	subject: string;
	experience: string;
	availability: string;
	bio: string;
	acceptTerms: boolean;
	resume: File | null;
	certificates: File[];
};

const sanitize = (value: FormDataEntryValue | null) => (typeof value === 'string' ? value.trim() : '');
const cleanCPF = (value: string) => value.replace(/\D/g, '');

const isValidCPF = (cpf: string) => {
	const digits = cleanCPF(cpf);
	if (digits.length !== 11 || /^([0-9])\1+$/.test(digits)) return false;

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

const FILE_LIMIT = 5 * 1024 * 1024;
const isPdf = (file: File | null) => !!file && file.type === 'application/pdf';

const validate = (payload: RegistrationPayload) => {
	const errors: Partial<Record<FormField, string>> = {};

	if (!payload.fullName) {
		errors.fullName = 'Informe seu nome completo';
	}
	if (!payload.email.match(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/)) {
		errors.email = 'E-mail inválido';
	}
	if (!isValidCPF(payload.cpf)) {
		errors.cpf = 'CPF inválido';
	}
	if (payload.phone.replace(/\D/g, '').length < 11) {
		errors.phone = 'Telefone deve ter DDD + 9 dígitos';
	}
	if (!payload.experience) {
		errors.experience = 'Informe os anos de experiência';
	}
	if (payload.bio.length < 20) {
		errors.bio = 'Conte um pouco mais sobre você (mínimo 20 caracteres)';
	}
	if (!payload.resume) {
		errors.resume = 'Anexe seu currículo em PDF (até 5MB)';
	} else if (!isPdf(payload.resume) || payload.resume.size > FILE_LIMIT) {
		errors.resume = 'O currículo deve ser um PDF de até 5MB';
	}
	if (!payload.certificates.length) {
		errors.certificates = 'Envie pelo menos um certificado em PDF';
	} else if (payload.certificates.some((file) => !isPdf(file) || file.size > FILE_LIMIT)) {
		errors.certificates = 'Todos os certificados devem ser PDFs de até 5MB';
	}
	if (!payload.acceptTerms) {
		errors.acceptTerms = 'É necessário aceitar os termos';
	}

	return errors;
};

export const POST: RequestHandler = async ({ request }) => {
	let formData: FormData;

	try {
		formData = await request.formData();
	} catch (error) {
		return json({ message: 'Não foi possível ler os dados enviados.' }, { status: 400 });
	}

	const toFile = (value: FormDataEntryValue | null): File | null => (value instanceof File ? value : null);

	const payload: RegistrationPayload = {
		fullName: sanitize(formData.get('fullName')),
		email: sanitize(formData.get('email')),
		cpf: sanitize(formData.get('cpf')),
		phone: sanitize(formData.get('phone')),
		subject: sanitize(formData.get('subject')) || 'Outro',
		experience: sanitize(formData.get('experience')),
		availability: sanitize(formData.get('availability')) || 'Indefinido',
		bio: sanitize(formData.get('bio')),
		acceptTerms: sanitize(formData.get('acceptTerms')) === 'true' || sanitize(formData.get('acceptTerms')) === 'on',
		resume: toFile(formData.get('resume')),
		certificates: formData
			.getAll('certificates')
			.map((entry) => (entry instanceof File ? entry : null))
			.filter((entry): entry is File => Boolean(entry))
	};

	const errors = validate(payload);

	if (Object.keys(errors).length) {
		return json({ message: 'Revise os campos destacados e tente novamente.', errors }, { status: 400 });
	}

	const registrationId = randomUUID();

	console.info('Novo cadastro Class Teacher', {
		registrationId,
		profile: {
			fullName: payload.fullName,
			email: payload.email,
			cpf: cleanCPF(payload.cpf),
			phone: payload.phone,
			subject: payload.subject,
			experience: payload.experience,
			availability: payload.availability
		},
		attachments: {
			resume: payload.resume
				? { name: payload.resume.name, size: payload.resume.size }
				: null,
			certificates: payload.certificates.map((file) => ({ name: file.name, size: file.size }))
		}
	});

	return json({
		message: `Cadastro registrado com sucesso! Protocolo ${registrationId.slice(0, 8).toUpperCase()}.`
	});
};
