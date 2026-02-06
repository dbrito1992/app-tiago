import React, { useMemo, useState } from 'react';
import {
  Alert,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

import { useAuth } from '../../../../contexts/auth/context';
import { useZeti } from '../../../../contexts/zetti-provider';
import { useRouter } from '../../../../contexts/router';
import { Font } from '../../../../components/font';
import { Image } from '../../../../components/image';
import { useAppConfigurations } from '../../../../../src/hooks';

type AuthButtonProps = {
  disabled?: boolean;
  onLoadingChange?: (loading: boolean) => void;
};

export function GoogleButtonAuth({ disabled, onLoadingChange }: AuthButtonProps) {
  const auth = useAuth();
  const [loading, setLoading] = useState(false);

  async function handlePress() {
    try {
      setLoading(true);
      onLoadingChange?.(true);
      await auth.signInWithGoogle();
    } catch (error) {
      console.error('[SIGN-IN] Google error:', error);
      Alert.alert('Erro', 'Não foi possível fazer login com Google.');
    } finally {
      setLoading(false);
      onLoadingChange?.(false);
    }
  }

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handlePress}
      disabled={disabled || loading}
      style={styles.socialButton}
    >
      <Image
        source={{
          uri: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png',
        }}
        style={styles.googleIcon}
        resizeMode="contain"
      />
    </TouchableOpacity>
  );
}

export function AppleButtonAuth({ disabled, onLoadingChange }: AuthButtonProps) {
  const auth = useAuth();
  const [loading, setLoading] = useState(false);

  async function handlePress() {
    try {
      setLoading(true);
      onLoadingChange?.(true);
      await auth.signInWithApple();
    } catch (error) {
      console.error('[SIGN-IN] Apple error:', error);
      Alert.alert('Erro', 'Não foi possível fazer login com Apple.');
    } finally {
      setLoading(false);
      onLoadingChange?.(false);
    }
  }

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handlePress}
      disabled={disabled || loading}
      style={styles.socialButton}
    >
      <Image
        source={{
          uri: 'https://cdn-icons-png.flaticon.com/512/0/747.png',
        }}
        style={styles.appleIcon}
        resizeMode="contain"
      />
    </TouchableOpacity>
  );
}

export function SocialAuthButtons() {
  const zeti = useZeti();
  const router = useRouter();
  const [socialLoading, setSocialLoading] = useState(false);

  const { data}  = useAppConfigurations();
  const hasGoogle = data?.hasGoogle;

  const authProviders = zeti?.auth?.providers;

  const showGoogle = !!authProviders?.google?.enabled && typeof hasGoogle === 'undefined' ? true : hasGoogle;

  const showApple = useMemo(
    () => Platform.OS === 'ios' && !!authProviders?.apple?.enabled,
    [authProviders?.apple?.enabled]
  );

  if (!showGoogle && !showApple) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Font fontSize={14} color="rgba(255,255,255,0.6)" style={styles.title}>
        Ou continue com
      </Font>

      <View style={styles.socialRow}>
        {showGoogle && (
          <GoogleButtonAuth
            disabled={socialLoading}
            onLoadingChange={setSocialLoading}
          />
        )}
        {showApple && (
          <AppleButtonAuth
            disabled={socialLoading}
            onLoadingChange={setSocialLoading}
          />
        )}
      </View>


      <View style={styles.signUpRow}>
        <Font fontSize={14} color="rgba(255,255,255,0.6)">
          Não tem uma conta?{' '}
        </Font>
        <TouchableOpacity onPress={() => router.navigate('signUp')}>
          <Font fontSize={14} color="#FFFFFF" weight="SemiBold">
            Cadastre-se
          </Font>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginTop: 24,
    gap: 16,
  },
  title: {
    textAlign: 'center',
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
  },
  socialButton: {
    width: 60,
    height: 60,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(50, 50, 50, 0.8)',
  },
  googleIcon: {
    width: 24,
    height: 24,
  },
  appleIcon: {
    width: 24,
    height: 24,
    tintColor: '#FFFFFF',
  },
  signUpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
});
