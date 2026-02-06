import { UserMeDto } from "../../../../../src/client";

/**
 * Tipagem do endereço do usuário
 * Baseado em AddressResponse do swagger
 */
type UserAddress = {
  logradouro?: string;
  bairro?: string;
  localidade?: string;
  uf?: string;
  complemento?: string;
  numero?: string;
  zipCode?: string;
  lat?: string;
  lng?: string;
  fullAddress?: string;
  // Campos extras para compatibilidade com ViaCEP
  cep?: string;
  estado?: string;
  regiao?: string;
  ibge?: string;
  gia?: string;
  ddd?: string;
  siafi?: string;
  unidade?: string;
};

/**
 * Tipagem da assinatura do usuário
 * Baseado em UsuarioSubscriptionDto do swagger
 */
type SubscriptionPlanOrder = {
  id?: number;
  usuarioId?: number;
  subscriptionPlanId?: number;
  subscriptionPlanProviderId?: string;
  orderNumber?: string;
  subscriptionStatus?: any;
  orderStatus?: any;
  createdAt?: string;
  updatedAt?: string;
  isActive?: boolean;
  subscriptionStatusName?: string;
  orderStatusName?: string;
  creditCradNumber?: string;
  creditCradBrand?: string;
  daysRemaining?: number;
  subscriptionNextDueDate?: string;
  subscriptionPaidDate?: string;
  subscriptionExpirationDate?: string;
  lastEmailSended?: string;
  price?: number;
};

/**
 * Tipagem do usuário
 * Baseado em UserMeDto do swagger
 */
type User = {
  id?: number;
  avatar?: string;
  email?: string;
  emailAddress?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  cpf?: string;
  genero?: string;
  dataNascimento?: string;
  imagem?: string;
  isExternal?: boolean;
  role?: string;
  roles?: string[];
  journeyId?: number;
  subscriptionId?: number;
  hasJourney?: boolean;
  isSubscriptionActive?: boolean;
  customerId?: string;
  courseId?: number;
  externalRef?: string;
  jsonContent?: string;
  address?: UserAddress;
  lojas?: any[];
  setores?: any[];
  subscriptionPlanOrder?: SubscriptionPlanOrder;
  favorites?: Record<string, number[]>;
  // Legacy/campos extras
  city?: string;
  zipCode?: string;
  state?: string;
  street?: string;
  district?: string;
  nome?: string;
  claims?: string[];
};

type SignInParams = { email: string; password: string };
type ProviderSignInResult = { token?: string } | void;

type SignUpFieldConfig = {
  enabled?: boolean;
  label?: string;
  placeholder?: string;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad" | "decimal-pad" | "url";
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
};

type SignUpConfig = {
  fields: {
    email?: boolean | SignUpFieldConfig;
    name?: boolean | SignUpFieldConfig;
    password?: boolean | SignUpFieldConfig;
  };
  styles?: {
    input?: {
      backgroundColor?: string;
      color?: string;
      borderColor?: string;
    };
    button?: {
      backgroundColor?: string;
      color?: string;
      borderColor?: string;
    };
    background?: {
      backgroundColor?: string;
    };
  };
  onSucsess: (params: {
    email?: string;
    name?: string;
    password?: string;
  }) => void | Promise<void>;
};

type AuthCallback = () => void | Promise<void>;

type AuthContextProps = {
  user:  UserMeDto | null;
  loading: boolean;
  signOut: () => Promise<void>;
  signIn: (payload: SignInParams) => Promise<{ token: string }>;
  signUp?: SignUpConfig;
  signInWithGoogle: () => Promise<ProviderSignInResult>;
  signInWithApple: () => Promise<ProviderSignInResult>;
  loadUser: () => Promise<Partial<User> | null>;
  refreshToken: () => Promise<void>;
  authCallback: AuthCallback | null;
  setAuthCallback: (callback: AuthCallback | null) => void;
  clearAuthCallback: () => void;
};

type AuthProviderProps = {
  children: React.ReactNode;
  signIn: AuthContextProps["signIn"];
  signUp: AuthContextProps["signUp"];
  loadUser: AuthContextProps["loadUser"];
  refreshToken?: () => Promise<{ token: string }>;
};

export type {
  AuthCallback,
  AuthContextProps,
  SignInParams,
  SignUpConfig,
  SignUpFieldConfig,
  User,
  UserAddress,
  SubscriptionPlanOrder,
  AuthProviderProps,
  ProviderSignInResult,
};
