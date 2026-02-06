import React, { useRef } from 'react';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { ToastProvider } from '../components/toast';

import { NavigationContainer, NavigationContainerRef } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StackNavigatorZeti, StackNavigatorZetiProps } from './stack-navigator';

import { AtenaProvider } from './atena';
import { AuthProvider, AuthProviderProps } from './auth';
import { CartProvider } from './cart';
import { ZetiProvider, ZetiContextProps, DefaultTheme } from './zetti-provider';
import { PortalProvider } from '@gorhom/portal';
import { NetworkProvider } from '../../../../src/context/network';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: Infinity },
  },
});

export function RootProviders<Theme extends DefaultTheme>({
  auth,
  stacks,
  configurations,
}: {
  auth: Omit<AuthProviderProps, 'children'>;
  stacks: StackNavigatorZetiProps;
  configurations?: ZetiContextProps<Theme>;
}) {
  const navigationRef = useRef<NavigationContainerRef<any>>(null);

  return (
    <NetworkProvider>
      <QueryClientProvider client={queryClient}>
        <SafeAreaProvider>
          <NavigationContainer ref={navigationRef}>
            <AtenaProvider>
              <ZetiProvider<Theme>
                {...(configurations as ZetiContextProps<Theme>)}
              >
                <AuthProvider {...auth} stacks={stacks} navigationRef={navigationRef}>
                  <CartProvider>
                    <PortalProvider>
                      <StackNavigatorZeti {...stacks} />
                    </PortalProvider>
                    <ToastProvider />
                  </CartProvider>
                </AuthProvider>
              </ZetiProvider>
            </AtenaProvider>
          </NavigationContainer>
        </SafeAreaProvider>
      </QueryClientProvider>
    </NetworkProvider>
  );
}
