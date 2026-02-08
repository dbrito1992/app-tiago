import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';

import { WebView } from 'react-native-webview';

import { Font, getAuthorizationToken, toBase64, useAuth, useZeti } from 'src/lib';

import { styles } from './styles';

export interface PandaVideoProps {
  videoId?: string;
  videoURL?: string;
  height?: number;
  params?: any;
  lastPosition?: number;
}

export function PandaVideo({ videoURL, height = 220, params, lastPosition }: PandaVideoProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  const { theme } = useZeti();
  const primaryColor = theme?.primaryColor;

  useEffect(() => {
    (async () => {
      try {
        const authorizationToken = await getAuthorizationToken();
        setToken(authorizationToken);

        setTimeout(() => {
          setIsReady(true);
        }, 500);
      } catch (error) {
        setHasError(true);
      }
    })();
  }, []);

  if (!videoURL) {
    return (
      <View style={[styles.container, { height }]}>
        <View style={styles.errorContainer}>
          <Font fontSize={14} color="#666">
            Vídeo não disponível
          </Font>
        </View>
      </View>
    );
  }

  if (hasError) {
    return (
      <View style={[styles.container, { height }]}>
        <View style={styles.errorContainer}>
          <Font fontSize={14} color="#ef4444" style={styles.errorText}>
            Erro ao carregar o vídeo
          </Font>
        </View>
      </View>
    );
  }

  const playerCodieDomain = 'https://panda-video-iframe.vercel.app';
  const tenant = 'axial' as string | undefined;
  const progressFallbackURL = 'https://api.axial.com.br/' + 'education/lesson/user-lesson';
  const body = toBase64(params);
  const { user } = useAuth();
  const userId = user?.id;

  const uri = `${playerCodieDomain}/?lastPosition=${lastPosition || 0}&videoURL=${videoURL}&userId=${userId}&tenant=${tenant}&token=${token}&progressFallbackURL=${progressFallbackURL}&body=${body}`;

  return (
    <View style={[styles.container, { height }]}>
      {isReady ? (
        <WebView
          source={{ uri }}
          style={styles.webview}
          allowsFullscreenVideo
          javaScriptEnabled
          domStorageEnabled
          mediaPlaybackRequiresUserAction={false}
          allowsInlineMediaPlayback
          onLoadStart={() => setIsLoading(true)}
          onLoadEnd={() => setIsLoading(false)}
          onError={() => setHasError(true)}
        />
      ) : null}

      {(isLoading || !isReady) && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={primaryColor} />
        </View>
      )}
    </View>
  );
}
