import React from 'react';
import {
  View,
  Platform,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  TouchableOpacity,
} from 'react-native';

import * as yup from 'yup';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  Font,
  Form,
  Input,
  Button,
  schema,
  Container,
  useRouter,
  useZeti,
} from '../../../src/lib';
import { client } from '../../../src/client';

const forgotPasswordSchema = yup.object({
  email: schema.email(),
});

export function ForgotPasswordScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { theme } = useZeti();
  const primaryColor = theme?.primaryColor;

  const handleSubmit = async (data: { email: string }) => {
    await client({
      url: '/auth/forgot-password',
      method: 'post',
      body: {
        requestBody: {
          email: data.email,
        },
      },
    });

    router.replace('forgot-password-success');
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <Container style={styles.container}>
      {/* Header com botão voltar */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBack}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoidingView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            {/* Ícone */}
            <View style={[styles.iconContainer, { backgroundColor: `${primaryColor}15` }]}>
              <Ionicons name="lock-closed-outline" size={40} color={primaryColor} />
            </View>

            {/* Título e descrição */}
            <Font fontSize={24} weight="Bold" color="#fff" style={styles.title}>
              Esqueceu sua senha?
            </Font>

            <Font fontSize={14} color="rgba(255, 255, 255, 0.6)" style={styles.description}>
              Não se preocupe! Digite seu e-mail abaixo e enviaremos um link para você redefinir sua senha.
            </Font>

            {/* Formulário */}
            <Form
              schema={forgotPasswordSchema}
              onSubmit={handleSubmit}
            >
              <View style={styles.formContainer}>
                <Input
                  name="email"
                  label="E-mail"
                  placeholder="Digite seu e-mail"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />

                <Button
                  type="submit"
                  styles={{ backgroundColor: primaryColor }}
                  icon={<Ionicons name="send" size={18} color="#000" />}
                >
                  Enviar link de recuperação
                </Button>

                <TouchableOpacity
                  style={styles.backToLoginButton}
                  onPress={handleBack}
                >
                  <Ionicons name="arrow-back" size={16} color={primaryColor} />
                  <Font fontSize={14} weight="SemiBold" color={primaryColor}>
                    Voltar para o login
                  </Font>
                </TouchableOpacity>
              </View>
            </Form>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 24,
  },
  title: {
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
    paddingHorizontal: 16,
  },
  formContainer: {
    gap: 20,
  },
  backToLoginButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
  },
});
