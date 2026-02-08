import axios, { AxiosRequestConfig } from 'axios';

import { BadRequestError, ConflictError, UnauthorizedError, UnexpectedError, ValidationError } from './errors';

import { HttpRequest, HttpResponse, HttpStatusCode } from './type';

async function request(payload: HttpRequest): Promise<HttpResponse> {
  const method = payload.method;

  const newBody = payload.body
    ? Object.fromEntries(Object.entries(payload.body).filter(([_, value]) => value !== null || value !== undefined))
    : undefined;

  const headers: Record<string, string> = {
    'ngrok-skip-browser-warning': 'true',
     ...(payload.headers || {}),
  };

  const requestPayload = {
    ...payload,
    data: method !== 'get' && method !== 'delete' && newBody,
    params: (method === 'get' || method === 'delete') && newBody,
    headers,
  } as AxiosRequestConfig<{
    [k: string]: unknown
  }>;

  console.log('[HTTP]: ',requestPayload);

  const contentType = requestPayload.headers && requestPayload.headers['Content-Type'];
  const { status, data } =
    (payload.method === 'post' || payload.method === 'put') && contentType === 'multipart/form-data; boundary=something'
      ? await axios[payload.method](requestPayload.url || '', payload.body, { headers: requestPayload.headers })
        .then((r) => {
          return r;
        })
        .catch((error) => {
          if (!error?.response) {
            return {
              status: '500',
              data: { message: 'An unexpected error occurred' },
            };
          }

          return {
            data: error?.response?.data,
            status: error?.response?.status,
          };
        })
      : await axios
        .request(requestPayload)
        .then((r) => {
          return r;
        })
        .catch((error) => {

          if (payload?.debugMode) {
            console.log({ error }, '@ERROR');
          }

          if (!error?.response) {
            return {
              status: '500',
              data: { message: 'An unexpected error occurred' },
            };
          }

          return {
            data: error?.response?.data,
            status: error?.response?.status,
          };
        });



  if (payload?.debugMode) {
    let fullUrl = requestPayload.url;

    if (requestPayload.params && (method === 'get' || method === 'delete')) {
      const queryString = new URLSearchParams(requestPayload.params as Record<string, string>).toString();
      fullUrl += `?${queryString}`;
    }

    console.log(`[DEBUG] Request to: ${method.toUpperCase()} ${fullUrl}`);

    if ((method === 'post' || method === 'put') && requestPayload.data) {
      console.log('[DEBUG] Request Body:', JSON.stringify(requestPayload.data, null, 2));
    }
  }

  if (payload?.debugMode) {
    console.log({ status, data });
  }

  console.log('[HTTP]: ' + payload.url, data);

  switch (status) {
    case HttpStatusCode.ok:
      return data;

    case HttpStatusCode.okNoContent:
      return data;

    case HttpStatusCode.okPost:
      return data;

    case HttpStatusCode.okCreated:
      return data;

    case HttpStatusCode.unauthorized: {
      throw new UnauthorizedError({ code: '401', message: '' });
    }

    case HttpStatusCode.unprocessableEntity:
      if (data?.errors) {
        throw data;
      }

      throw new ValidationError(data.validationErrors);

    case HttpStatusCode.conflict:
      throw new ConflictError({ message: data?.message || data?.error, code: '409' });

    case HttpStatusCode.badRequest:
      throw new BadRequestError({ message: data?.message || data?.error, code: '400' });

    case HttpStatusCode.notFound:
      throw new BadRequestError({ message: data?.message || data?.error, code: '404' });

    case HttpStatusCode.serverError:
      throw new UnexpectedError('');

    default: {
      throw new BadRequestError({
        data,
        message: data?.message || 'Internal Server Error - ' + requestPayload.url,
        code: '500',
      });
    }
  }
}

export const http = {
  request,
};


