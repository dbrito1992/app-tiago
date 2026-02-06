import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { schema } from '../../../../utils';
import { useAuth } from '../../../../contexts/auth/context';
import { useZeti } from '../../../../contexts/zetti-provider';
import { useRouter } from '../../../../contexts/router';
import { Button, Input, Form } from '../../../../components';
import type { SignUpFieldConfig } from '../../../../contexts/auth/types';

type SignUpFormData = {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
};

function getFieldConfig(
  field: boolean | SignUpFieldConfig | undefined
): SignUpFieldConfig | null {
  if (!field) {return null;}
  if (typeof field === 'boolean') {return { enabled: field };}
  return field;
}

function isFieldEnabled(field: boolean | SignUpFieldConfig | undefined): boolean {
  if (!field) {return false;}
  if (typeof field === 'boolean') {return field;}
  return field.enabled !== false;
}

export function SignUpForm() {
  const auth = useAuth();
  const zeti = useZeti();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const fields = auth.signUp?.fields || { email: true, password: true };

  const nameConfig = getFieldConfig(fields.name);
  const emailConfig = getFieldConfig(fields.email);
  const passwordConfig = getFieldConfig(fields.password);

  async function handleSubmit(data: SignUpFormData) {
    setIsLoading(true);

    if (auth.signUp?.onSucsess) {
      await auth.signUp.onSucsess({
        email: data.email,
        name: data.name,
        password: data.password,
      });

      if (data.password && data.email) {
        // signIn will execute the authCallback if present
        await auth.signIn({ email: data.email, password: data.password });
      }
    }
  }

  function handleBackToSignIn() {
    // Keep callback when going back to signIn
    router.navigate('signIn');
  }

  const inputStyles = {
    color:
      auth.signUp?.styles?.input?.color ||
      zeti?.styles?.auth?.signUp?.input?.color ||
      zeti?.styles?.auth?.signIn?.input?.color,
    borderColor:
      auth.signUp?.styles?.input?.borderColor ||
      zeti?.styles?.auth?.signUp?.input?.borderColor ||
      zeti?.styles?.auth?.signIn?.input?.borderColor,
  };

  const buttonStyles =
    auth.signUp?.styles?.button ||
    zeti?.styles?.auth?.signUp?.button?.styles ||
    zeti?.styles?.auth?.signIn?.button?.styles;

  const validationSchema: Record<string, any> = {};

  if (isFieldEnabled(fields.name)) {
    validationSchema.name = schema.required();
  }
  if (isFieldEnabled(fields.email)) {
    validationSchema.email = schema.email() ?? '';
  }
  if (isFieldEnabled(fields.password)) {
    validationSchema.password = schema.password();
    validationSchema.confirmPassword = schema.confirmPassword({
      refField: 'password',
    });
  }

  return (
    <View style={styles.formContainer}>
      <Form onSubmit={handleSubmit} schema={validationSchema}>
        <View style={styles.inputsContainer}>
          {isFieldEnabled(fields.name) && (
            <Input
              name="name"
              label={nameConfig?.label || 'Nome'}
              placeholder={nameConfig?.placeholder || 'Digite seu nome aqui'}
              styles={inputStyles}
              keyboardType={nameConfig?.keyboardType || 'default'}
              autoCapitalize={nameConfig?.autoCapitalize || 'words'}
            />
          )}

          {isFieldEnabled(fields.email) && (
            <Input
              name="email"
              label={emailConfig?.label || 'Email'}
              placeholder={emailConfig?.placeholder || 'Digite seu email aqui'}
              styles={inputStyles}
              keyboardType={emailConfig?.keyboardType || 'email-address'}
              autoCapitalize={emailConfig?.autoCapitalize || 'none'}
            />
          )}

          {isFieldEnabled(fields.password) && (
            <>
              <Input
                name="password"
                type="password"
                label={passwordConfig?.label || 'Senha'}
                placeholder={passwordConfig?.placeholder || 'Digite sua senha aqui'}
                styles={inputStyles}
                secureTextEntry
              />

              <Input
               type="password"
                name="confirmPassword"
                label="Confirmar Senha"
                placeholder="Confirme sua senha aqui"
                styles={inputStyles}
                secureTextEntry
              />
            </>
          )}
        </View>

        <View style={styles.buttonContainer}>
          <Button
            type="submit"
            styles={buttonStyles}
          >
            {isLoading ? 'Criando conta...' : 'Criar conta'}
          </Button>

          <Button
            type="button"
            variantName="secondary"
            font={{ color: '#FFFFFF' }}
            onPress={handleBackToSignIn}
          >
            Já tenho uma conta
          </Button>
        </View>
      </Form>
    </View>
  );
}

const styles = StyleSheet.create({
  formContainer: {
    width: '100%',
  },
  inputsContainer: {
    marginBottom: 24,
    gap: 16,
  },
  buttonContainer: {
    gap: 12,
  },
});
