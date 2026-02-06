import React from 'react';

import { api, formatter, parseJSON, RootProviders } from './src/lib';
import {
  CartScreen,
  CourseDetailScreen,
  HomeScreen,
  LessonDetailScreen,
  MyAccountScreen,
  MyOrdersScreen,
  AccountDetailsScreen,
  SubscriptionPlansScreen,
  SubscriptionHistoryScreen,
  CancelSubscriptionScreen,
  SupportScreen,
  CompleteProfileScreen,
  PaymentScreen,
  PaymentSuccessScreen,
  ForgotPasswordScreen,
  ForgotPasswordSuccessScreen,
} from './src/screens';
import { client } from './src/client';

import { SafeAreaView } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#000' }}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <RootProviders
          configurations={{
            fonts: [
              {
                name: 'PlusJakartaSans-Regular',
                iosName: 'PlusJakartaSans-Regular',
              },
              {
                name: 'PlusJakartaSans-Bold',
                iosName: 'PlusJakartaSans-Bold',
              },
              {
                name: 'PlusJakartaSans-SemiBold',
                iosName: 'PlusJakartaSans-SemiBold',
              },
            ],
            styles: {
              buttons: {
                styles: {
                  borderRadius: 4,
                  height: 40,
                  paddingHorizontal: 16,
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: 10,
                  flexDirection: 'row',
                  alignSelf: 'flex-start',
                },
                variants: {
                  default: {
                    backgroundColor: '#FFF',
                    color: '#000',
                  },
                  opacity: {
                    backgroundColor: 'rgba(255, 255, 255, 0.25)',
                    color: '#FFF',
                  },
                },
              },
            },
            toast: {
              success: {
                backgroundColor: '#0a1f0d',
                textColor: '#4ade80',
                iconColor: '#22c55e',
                progressColor: '#22c55e',
                borderColor: '#166534',
              },
              error: {
                backgroundColor: '#1f0a0a',
                textColor: '#f87171',
                iconColor: '#ef4444',
                progressColor: '#ef4444',
                borderColor: '#991b1b',
              },
              warning: {
                backgroundColor: '#1f1a0a',
                textColor: '#fbbf24',
                iconColor: '#f59e0b',
                progressColor: '#f59e0b',
                borderColor: '#92400e',
              },
              info: {
                backgroundColor: '#0a1a1f',
                textColor: '#60a5fa',
                iconColor: '#3b82f6',
                progressColor: '#3b82f6',
                borderColor: '#1e40af',
              },
              loading: {
                backgroundColor: '#1a1a1a',
                textColor: '#fff',
                iconColor: '#fff',
                progressColor: '#fff',
                borderColor: '#3f3f46',
              },
            },
          }}
          auth={{
            loadUser: async () => {
              const response = await api({
                url: 'Users/me',
                method: 'get',
              });

              const user = response?.data || response;

              const nome = user?.firstName
                ? `${user.firstName}${user.lastName ? ` ${user.lastName}` : ''}`
                : user?.nome || '';

              const email = user?.emailAddress || user?.email || '';

              const jsonContentAddress = parseJSON(user?.jsonContent)?.address;

              return {
                ...user,
                nome,
                email,
                cpf: user?.cpf || '',
                dataNascimento: formatter.date.toDateDisplay(
                  user?.dataNascimento,
                ),
                genero: user?.genero || '',
                phone: user?.phone || '',
                address: jsonContentAddress,
              };
            },
            refreshToken: async () => {
              const response = await client({
                url: '/auth/refresh-token',
                method: 'post',
              });

              return { token: response?.data?.token || '' };
            },
            signIn: async (payload) => {
              const response = await client({
                url: '/Authentication',
                method: 'post',
                body: {
                  requestBody: {
                    emailAddress: payload.email,
                    password: payload.password,
                  },
                },
              });

              return { token: response?.data?.token as string };
            },
            signUp: {
              fields: {
                email: true,
                name: true,
                password: true,
              },
              onSucsess: async (formData) => {
                const payload = {
                  email: formData.email,
                  isCoursePlatform: true,
                  name: formData.name,
                  password: formData.password,
                  type: 'user',
                };

                await client({
                  url: '/Account/user/create/short',
                  method: 'post',
                  body: { requestBody: payload },
                });
              },
            },
          }}
          stacks={{
            initialRouteName: 'home',
            screens: [
              {
                name: 'home',
                component: HomeScreen,
              },
              {
                name: 'cart',
                component: CartScreen,
              },
              {
                name: 'course',
                component: CourseDetailScreen,
              },
              {
                name: 'lesson',
                component: LessonDetailScreen,
              },
              {
                name: 'my-account',
                component: MyAccountScreen,
              },
              {
                name: 'my-orders',
                component: MyOrdersScreen,
              },
              {
                name: 'account-details',
                component: AccountDetailsScreen,
              },
              {
                name: 'subscription-plans',
                component: SubscriptionPlansScreen,
              },
              {
                name: 'subscription-history',
                component: SubscriptionHistoryScreen,
              },
              {
                name: 'cancel-subscription',
                component: CancelSubscriptionScreen,
              },
              {
                name: 'support',
                component: SupportScreen,
              },
              {
                name: 'complete-profile',
                component: CompleteProfileScreen,
              },
              {
                name: 'payment',
                component: PaymentScreen,
              },
              {
                name: 'payment-success',
                component: PaymentSuccessScreen,
              },
              {
                name: 'forgot-password',
                component: ForgotPasswordScreen,
              },
              {
                name: 'forgot-password-success',
                component: ForgotPasswordSuccessScreen,
              },
            ],
          }}
        />
      </GestureHandlerRootView>
    </SafeAreaView>
  );
}
