import { View } from "react-native";
import {
  Button,
  Font,
  Input,
  InputCep,
  InputMask,
  Select,
  useAuth,
  useZeti,
} from "../../../../src/lib";

import Ionicons from "react-native-vector-icons/Ionicons";

export function FormContent() {
  const { user } = useAuth();

  const isNameLocked = !!user?.firstName;
  const isEmailLocked = !!user?.emailAddress || !!user?.email;
  const isCpfLocked = !!user?.cpf;

  const { theme } = useZeti();

  return (
    <View
      style={{
        padding: 16,
        gap: 16,
      }}
    >
      <Input
        name="nome"
        label="Nome completo"
        placeholder="Digite seu nome"
        disabled={isNameLocked}
        readOnly={isNameLocked}
      />

      <Input
        name="email"
        label="E-mail"
        placeholder="Digite seu e-mail"
        keyboardType="email-address"
        autoCapitalize="none"
        disabled={isEmailLocked}
        readOnly={isEmailLocked}
      />

      <InputMask
        name="cpf"
        label="CPF"
        placeholder="000.000.000-00"
        mask="cpf"
        disabled={isCpfLocked}
        readOnly={isCpfLocked}
      />

      <InputMask
        name="dataNascimento"
        label="Data de nascimento"
        placeholder="DD/MM/AAAA"
        mask="date"
      />

      <Select
        name="genero"
        label="Gênero"
        placeholder="Selecione seu gênero"
        title="Selecione o gênero"
        options={[
          { label: "Masculino", value: "masculino" },
          { label: "Feminino", value: "feminino" },
        ]}
      />

      <InputMask
        name="phone"
        label="Telefone"
        placeholder="(00) 00000-0000"
        mask="phone"
      />

      <View
        style={{
          marginTop: 8,
          paddingTop: 16,
          borderTopWidth: 1,
          borderTopColor: "rgba(255, 255, 255, 0.1)",
        }}
      >
        <Font fontSize={16} weight="SemiBold" color="#fff">
          Endereço
        </Font>
      </View>

      <InputCep name="address.zipCode" label="CEP" placeholder="00000-000" />

      <Button
        type="submit"
        font={{ weight: "SemiBold", fontSize: 16 }}
        styles={{ backgroundColor: theme?.primaryColor }}
        icon={
          <Ionicons name="checkmark-circle-outline" size={20} color="#000" />
        }
      >
        Salvar alterações
      </Button>
    </View>
  );
}
