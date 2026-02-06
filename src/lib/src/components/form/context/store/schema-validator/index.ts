import * as yup from 'yup';
import { z } from 'zod';

export type Validator = {
  validateAt: (path: string, values: any) => Promise<string | undefined>;
  validateAll: (values: any) => Promise<Record<string, string | undefined>>;
};

function pathToString(arr: (string | number)[]) {
  return arr
    .map((p) => (typeof p === 'number' ? `[${p}]` : p))
    .join('.')
    .replace(/\.\[/g, '['); // ajusta para test[0].name
}

function makeAdapter(schema: any): Validator {
  // ---- Yup Adapter ----
  if (schema?.validate) {
    return {
      async validateAt(path, values) {
        try {
          await schema.validateAt(path, values);
          return undefined;
        } catch (err: any) {
          return err.message;
        }
      },
      async validateAll(values) {
        try {
          await schema.validate(values, { abortEarly: false });
          return {};
        } catch (err: any) {
          const errors: Record<string, string> = {};
          if (err.inner) {
            err.inner.forEach((e: any) => {
              if (e.path) {errors[e.path] = e.message;}
            });
          }
          return errors;
        }
      },
    };
  }

  // ---- Zod Adapter ----
  if (schema?.safeParse) {
    return {
      async validateAt(path, values) {
        const partial = schema.shape?.[path];
        if (!partial) {return undefined;}
        const result = partial.safeParse(values[path]);
        return result.success ? undefined : result.error.errors[0].message;
      },
      async validateAll(values) {
        const result = schema.safeParse(values);
        if (result.success) {return {};}
        const errors: Record<string, string> = {};
        result.error.errors.forEach((e: { path: (string | number)[]; message: string }) => {
          if (e.path.length) {errors[pathToString(e.path)] = e.message;}
        });
        return errors;
      },
    };
  }

  throw new Error('Schema inválido: deve ser Yup ou Zod');
}

export function createValidator(schema: any): Validator {
  // Se já for yup.object ou zod.object
  if (schema?.validate || schema?.safeParse) {
    return makeAdapter(schema);
  }

  // Se for objeto plano (ex.: { name: yup.string(), age: z.number() })
  if (typeof schema === 'object') {
    const values = Object.values(schema);

    // Yup detecta com __isYupSchema__
    if (values.some((v: any) => v?.__isYupSchema__)) {
      return makeAdapter(yup.object(schema));
    }

    // Zod detecta com _def
    if (values.some((v: any) => v?._def)) {
      return makeAdapter(z.object(schema as any));
    }
  }

  throw new Error('Schema inválido: deve ser Yup, Zod ou objeto com campos');
}
