import { Platform } from 'react-native';

import * as RNLocalize from 'react-native-localize';

import { http } from './axios-http-client';
import { getAuthorizationToken } from '../../contexts/auth';

import type { HttpRequest } from './type';

export async function api<T = any>(
  params: HttpRequest,
  options?: { basePath?: string; tenant?: string }
) {
  const api_url = options?.basePath ?? ('https://course.amazity.com.br/' as string | undefined);
  const tenant = options?.tenant ?? ('axialcourses.codiehost.com.br' as string | undefined);
  const timezone = RNLocalize.getTimeZone();

  if (!api_url) {
    console.warn('API_URL não está definida no .env');
  }

  const url = `${api_url || ''}${params.url}`;

  const token = await getAuthorizationToken();

  const response = await http.request({
    ...params,
    headers: {
      ...(params.headers || {}),
      'timezone': timezone,
      'x-plataform': Platform.OS,
      Tenant: tenant,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    url,
  });

  return response as T;
}
