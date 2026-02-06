import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';

import { schema } from '../../../../utils';
import { useAuth } from '../../../../contexts/auth/context';
import { useZeti } from '../../../../contexts/zetti-provider';
import { useRouter } from '../../../../contexts/router';

import { Button, Input, Form, Font } from '../../../../components';
import { SocialAuthButtons } from '../SocialAuthButtons';

export function LoginForm() {
  const auth = useAuth();
  const zeti = useZeti();
  const router = useRouter();

  const primaryColor = zeti?.theme?.primaryColor;

  async function handleSubmit(data: { email: string; password: string }) {
    await auth.signIn({ email: data.email, password: data.password });
  }

  const handleForgotPassword = () => {
    router.push('forgot-password');
  };

  const inputStyles = {
    color: zeti?.styles?.auth?.signIn?.input?.color,
    backgroundColor: zeti?.styles?.auth?.signIn?.input?.backgroundColor,
    borderColor: zeti?.styles?.auth?.signIn?.input?.borderColor,
  };


  return (
    <Form
      formRef="login"
      onSubmit={handleSubmit}
      schema={{
        email: schema?.email() ?? '',
        password: schema.required(),
      }}
    >
      <View style={styles.inputsContainer}>
        <Input
          name="email"
          label="Email"
          type="text"
          placeholder="Digite seu email aqui"
          styles={inputStyles}
        />

        <Input
          name="password"
          label="Senha"
          type="password"
          placeholder="Digite sua senha aqui"
          styles={inputStyles}
          secureTextEntry
        />

        <TouchableOpacity
          style={styles.forgotPasswordButton}
          onPress={handleForgotPassword}
        >
          <Font fontSize={13} weight="SemiBold" color={primaryColor}>
            Esqueci minha senha
          </Font>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          type="submit"
          styles={zeti?.styles?.auth?.signIn?.button?.styles}
        >
          Entrar
        </Button>

        <Button
          type="button"
          font={{ color: '#ffffff' }}
          styles={{color: '#fff'}}
          onPress={({ router }) => {
            router.navigate('signUp');
          }}
        >
          Criar conta
        </Button>

        <SocialAuthButtons />
      </View>
    </Form>
  );
}

const styles = StyleSheet.create({
  formContainer: {
    width: '100%',
  },
  inputsContainer: {
    marginBottom: 24,
    gap: 10,
  },
  forgotPasswordButton: {
    alignSelf: 'flex-end',
    paddingVertical: 4,
  },
  buttonContainer: {
    width: '100%',
    marginTop: 8,
    gap: 12,
  },
});
