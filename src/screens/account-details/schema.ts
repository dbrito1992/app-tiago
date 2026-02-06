import { AddressData, schema } from '../../../src/lib';
import * as yup from 'yup';

export type FormData = {
  nome: string;
  email: string;
  cpf: string;
  dataNascimento: string;
  genero: string;
  phone: string;
  cep: string;
  address: AddressData | null;
  numero: string;
  complemento: string;
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
};

export const accountSchema = yup.object({
  nome: schema.string({
    min: 3,
    message: () => 'Nome deve ter pelo menos 3 caracteres',
  }),
  email: schema.email(),
  cpf: schema.cpf(),
  dataNascimento: schema.date({ minAge: 18 }),
  genero: schema.string({ min: 1, message: () => 'Selecione um gênero' }),
  phone: schema.phone(),

  address: yup.object({
    zipCode: schema.cep(),
    logradouro: schema.string({
      min: 1,
      message: () => 'Logradouro é obrigatório',
    }),
    numero: schema.string({ min: 1, message: () => 'Número é obrigatório' }),
    bairro: schema.string({ min: 1, message: () => 'Bairro é obrigatório' }),
    localidade: schema.string({ min: 1, message: () => 'Cidade é obrigatória' }),
    uf: schema.string({ length: 2, message: () => 'UF deve ter 2 caracteres' }),
    complemento: schema.optional(),
  }),
});
