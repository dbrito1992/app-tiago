import * as yup from 'yup';
import { validateCNPJ, validateCPF, validatePhone } from './validations';

type MessageFn = (params: { value: any; context: yup.TestContext }) => string;

type CompareOperator = 'greater' | 'less' | 'greaterOrEqual' | 'lessOrEqual' | 'equal';

type FormValidatorParams = {
    message?: MessageFn
};

type StringParams = FormValidatorParams & {
    min?: number;
    max?: number;
    length?: number;
};

type CompareNumberParams = {
    operator: CompareOperator;
    value: number;
    message?: MessageFn
};

// Validação de data no formato DD/MM/AAAA
// function isValidDateBR(dateStr: string | undefined): boolean {
//     if (!dateStr || dateStr.length !== 10) {return false;}
//     const [day, month, year] = dateStr.split('/').map(Number);
//     if (!day || !month || !year) {return false;}

//     const date = new Date(year, month - 1, day);
//     return (
//         date.getFullYear() === year &&
//         date.getMonth() === month - 1 &&
//         date.getDate() === day &&
//         date <= new Date() // Não pode ser data futura
//     );
// }

// Validação de CEP
function isValidCEP(cep: string | undefined): boolean {
    if (!cep) {return false;}
    const cleanCep = cep.replace(/\D/g, '');
    return cleanCep.length === 8;
}

export const schema = {
    required: (params?: FormValidatorParams) =>
        yup.mixed().nullable()
            .test('required', 'Campo requerido', function (value, context) {
                const isEmpty = value === undefined || value === null || value === '' || value === false || (Array.isArray(value) && value.length === 0);

                if (isEmpty) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'Campo requerido',
                    });
                }

                return true;
            }),

    string: (params?: StringParams) =>
        yup
            .string()
            .test('string', '', function (value, context) {
                const val = value || '';

                if (!val) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'Campo requerido',
                    });
                }

                if (params?.min && val.length < params.min) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || `Deve ter pelo menos ${params.min} caracteres`,
                    });
                }

                if (params?.max && val.length > params.max) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || `Deve ter no máximo ${params.max} caracteres`,
                    });
                }

                if (params?.length && val.length !== params.length) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || `Deve ter exatamente ${params.length} caracteres`,
                    });
                }

                return true;
            }),

    optional: () => yup.string().optional().nullable(),

    email: (params?: FormValidatorParams) =>
        yup
            .string()
            .test('email', '', function (value, context) {

                const isEmpty = !value;
                const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value || '');
                if (isEmpty) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'Campo requerido',
                    });
                }
                if (!isValidEmail) {
                    return context.createError({ message: 'Email inválido' });
                }
                return true;
            }),

    phone: (params?: FormValidatorParams & { fixedPhone?: boolean }) =>
        yup
            .string()
            .test('phone', '', function (value, context) {
                console.log('[schema.phone] Validating:', { value, fixedPhone: params?.fixedPhone });

                if (!value) {
                    console.log('[schema.phone] FAIL: value is empty');
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'Telefone é obrigatório',
                    });
                }
                const isValid = validatePhone({ phoneNumber: value, fixedPhone: params?.fixedPhone });
                console.log('[schema.phone] validatePhone result:', isValid);

                if (!isValid) {
                    console.log('[schema.phone] FAIL: validatePhone returned false');
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'Telefone inválido (verifique o DDD)',
                    });
                }
                console.log('[schema.phone] PASS: phone is valid');
                return true;
            }),

    cpf: (params?: FormValidatorParams) =>
        yup
            .string()
            .test('cpf', '', function (value: any, context) {
                if (!value) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'CPF é obrigatório',
                    });
                }
                const isValid = validateCPF(value);
                if (!isValid) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'CPF inválido',
                    });
                }
                return true;
            }),

    cnpj: (params?: FormValidatorParams) =>
        yup
            .string()
            .test('cnpj', '', function (value, context) {
                if (!value) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'CNPJ é obrigatório',
                    });
                }
                const isValid = validateCNPJ(value);
                if (!isValid) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'CNPJ inválido',
                    });
                }
                return true;
            }),

    /**
     * Validação de CPF ou CNPJ - detecta automaticamente pelo tamanho
     * CPF: 11 dígitos | CNPJ: 14 dígitos
     */
    cpfCnpj: (params?: FormValidatorParams) =>
        yup
            .string()
            .test('cpfCnpj', '', function (value, context) {
                if (!value) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'CPF/CNPJ é obrigatório',
                    });
                }

                // Remove caracteres não numéricos
                const digits = value.replace(/\D/g, '');

                // Valida baseado no tamanho
                if (digits.length <= 11) {
                    // Validar como CPF
                    if (digits.length < 11) {
                        return context.createError({
                            message: params?.message?.({ value, context }) || 'CPF incompleto',
                        });
                    }
                    const isValid = validateCPF(value);
                    if (!isValid) {
                        return context.createError({
                            message: params?.message?.({ value, context }) || 'CPF inválido',
                        });
                    }
                } else {
                    // Validar como CNPJ
                    if (digits.length < 14) {
                        return context.createError({
                            message: params?.message?.({ value, context }) || 'CNPJ incompleto',
                        });
                    }
                    const isValid = validateCNPJ(value);
                    if (!isValid) {
                        return context.createError({
                            message: params?.message?.({ value, context }) || 'CNPJ inválido',
                        });
                    }
                }

                return true;
            }),

    date: (params?: FormValidatorParams & { allowFuture?: boolean; minAge?: number }) =>
        yup
            .string()
            .test('date', '', function (value, context) {
                if (!value) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'Data é obrigatória',
                    });
                }

                if (value.length !== 10) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'Data inválida',
                    });
                }

                const [day, month, year] = value.split('/').map(Number);
                if (!day || !month || !year) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'Data inválida',
                    });
                }

                const date = new Date(year, month - 1, day);
                const isValidDate = (
                    date.getFullYear() === year &&
                    date.getMonth() === month - 1 &&
                    date.getDate() === day
                );

                if (!isValidDate) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'Data inválida',
                    });
                }

                if (!params?.allowFuture && date > new Date()) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'Data não pode ser futura',
                    });
                }

                // Validação de idade mínima
                if (params?.minAge) {
                    const today = new Date();
                    const birthDate = new Date(year, month - 1, day);

                    let age = today.getFullYear() - birthDate.getFullYear();
                    const monthDiff = today.getMonth() - birthDate.getMonth();

                    // Ajusta a idade se ainda não fez aniversário este ano
                    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                        age--;
                    }

                    if (age < params.minAge) {
                        return context.createError({
                            message: params?.message?.({ value, context }) || `Você deve ter pelo menos ${params.minAge} anos`,
                        });
                    }
                }

                return true;
            }),

    cep: (params?: FormValidatorParams) =>
        yup
            .string()
            .test('cep', '', function (value, context) {
                if (!value) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'CEP é obrigatório',
                    });
                }
                if (!isValidCEP(value)) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'CEP inválido',
                    });
                }
                return true;
            }),

    password: (params?: FormValidatorParams) =>
        yup
            .string()
            .test('password', '', function (value, context) {

                const val = value || '';

                const tests = [
                    {
                        check: val.length >= 8,
                        message: 'A senha deve ter pelo menos 8 caracteres',
                    },
                    {
                        check: /[A-Z]/.test(val),
                        message: 'A senha deve conter ao menos uma letra maiúscula',
                    },
                    {
                        check: /[a-z]/.test(val),
                        message: 'A senha deve conter ao menos uma letra minúscula',
                    },
                    {
                        check: /[0-9]/.test(val),
                        message: 'A senha deve conter ao menos um número',
                    },
                    {
                        check: /[@$!%*#?&]/.test(val),
                        message: 'A senha deve conter ao menos um caractere especial',
                    },
                ];

                for (const test of tests) {
                    if (!test.check) {
                        return context.createError({ message: test.message });
                    }
                }

                if (!val) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'Campo requerido',
                    });
                }

                return true;
            }),

    confirmPassword: (params: FormValidatorParams & { refField: string; }) =>
        yup
            .string()
            .test('confirmPassword', '', function (value, context) {
                if (!value) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'Campo requerido',
                    });
                }

                const refValue = context.resolve(yup.ref(params?.refField));

                if (value !== refValue) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'As senhas não coincidem',
                    });
                }
                return true;
            }),

    number: ({ operator, value, message }: CompareNumberParams) =>
        yup
            .number()
            .test('compare_number', '', (input: any, context) => {

                if (typeof value !== 'number' || isNaN(value)) {
                    return context.createError({
                        message: message?.({ value, context }) || 'Valor inválido',
                    });
                }

                let isValid = false;
                switch (operator) {
                    case 'greater':
                        isValid = input > value;
                        break;
                    case 'less':
                        isValid = input < value;
                        break;
                    case 'greaterOrEqual':
                        isValid = input >= value;
                        break;
                    case 'lessOrEqual':
                        isValid = input <= value;
                        break;
                    case 'equal':
                        isValid = input === value;
                        break;
                }

                if (!isValid) {
                    return context.createError({
                        message: message?.({ value: input, context }) || 'Valor inválido',
                    });
                }

                return true;
            }),

    cardNumber: (params?: FormValidatorParams) =>
        yup
            .string()
            .test('cardNumber', '', function (value, context) {
                if (!value) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'Número do cartão é obrigatório',
                    });
                }

                // Remove espaços e hífens
                const cleanNumber = value.replace(/\s|-/g, '');

                // Verifica se tem entre 13 e 19 dígitos (padrão de cartões)
                if (cleanNumber.length < 13 || cleanNumber.length > 19) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'Número do cartão inválido',
                    });
                }

                // Validação Luhn (algoritmo de validação de cartão)
                let sum = 0;
                let isEven = false;

                for (let i = cleanNumber.length - 1; i >= 0; i--) {
                    let digit = parseInt(cleanNumber[i]);

                    if (isEven) {
                        digit *= 2;
                        if (digit > 9) {
                            digit -= 9;
                        }
                    }

                    sum += digit;
                    isEven = !isEven;
                }

                if (sum % 10 !== 0) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'Número do cartão inválido',
                    });
                }

                return true;
            }),

    cardExpiry: (params?: FormValidatorParams) =>
        yup
            .string()
            .test('cardExpiry', '', function (value, context) {
                if (!value) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'Data de validade é obrigatória',
                    });
                }

                // Formato MM/AA
                if (!/^\d{2}\/\d{2}$/.test(value)) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'Data de validade inválida (use MM/AA)',
                    });
                }

                const [month, year] = value.split('/').map(Number);

                // Mês deve estar entre 01 e 12
                if (month < 1 || month > 12) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'Mês inválido',
                    });
                }

                // Ano deve ser de 2 dígitos (assumindo 2000-2099)
                const fullYear = 2000 + year;
                const expiryDate = new Date(fullYear, month, 0); // Último dia do mês
                const today = new Date();

                // Verifica se a data não expirou
                if (expiryDate < today) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'Cartão expirado',
                    });
                }

                return true;
            }),

    cardCvv: (params?: FormValidatorParams) =>
        yup
            .string()
            .test('cardCvv', '', function (value, context) {
                if (!value) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'CVV é obrigatório',
                    });
                }

                // CVV deve ter 3 ou 4 dígitos
                const cleanCvv = value.replace(/\D/g, '');
                if (cleanCvv.length !== 3 && cleanCvv.length !== 4) {
                    return context.createError({
                        message: params?.message?.({ value, context }) || 'CVV inválido (deve ter 3 ou 4 dígitos)',
                    });
                }

                return true;
            }),
};
