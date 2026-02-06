import type { FormStore } from "./store";

export type FormProps =  {
  /**
   * Identificador único do formulário para registro na store global.
   * Quando fornecido, o formulário pode ser acessado de qualquer lugar via:
   * - useFormByRef("formRef") - para acessar estado com selector
   * - useFormStoreByRef("formRef") - para acessar a store completa
   * - getFormByRef("formRef") - para acessar fora de componentes React
   * 
   * @example
   * <Form formRef="login" onSubmit={handleLogin}>
   *   <Input name="email" />
   * </Form>
   * 
   * // Em qualquer outro componente:
   * const email = useFormByRef("login", s => s.values.email);
   */
  formRef?: string;
  
  schema?: Record<string, any>;
  onSubmit?: (formData: any, formStore?: FormStore) => Promise<any>;
  initialData?: Record<string, any>;
  cleanFieldsOnSubmit?: boolean;
  children?: React.ReactNode;
  disableEnterKeySubmitForm?: boolean;

  scrollOnError?: boolean;
}