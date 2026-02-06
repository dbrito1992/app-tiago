import type { View, ScrollView } from "react-native";

export type FieldRef = {
  ref: React.RefObject<View>;
  order: number;
  // Posição Y do campo (atualizada via onLayout)
  yPosition?: number;
};

export type FormStoreProps = {
  values: Record<string, any>;
  loading: boolean;
  initialData: Record<string, any>;
  errors: Record<string, string | undefined>;
  fieldRefs: Record<string, FieldRef>;
  // Contador interno para ordem dos campos
  _fieldOrderCounter: number;
  // Referência do ScrollView do Form
  scrollViewRef: React.RefObject<ScrollView> | null;
};

export type FormStoreDispatchs = {
  reset: () => void;
  setLoading: (value: boolean) => void;
  setValue: (path: string, v: any) => void;
  setValueWhere: (op: {
    where: {
      leagues?: { id: number | string };
      [collection: string]: { id: number | string } | undefined;
    };
    set: Record<string, any>;
  }) => void;
  setError: (path: string, error?: string) => void;
  handleSubmit: () => Promise<void>;
  setSubmitHandler: (handler: {
    validator?: any;
    onSubmit?: (formData: any, formStore?: FormStore) => Promise<any>;
    cleanFieldsOnSubmit?: boolean;
  }) => void;
  // Registra o campo e retorna a ordem atribuída
  registerFieldRef: (name: string, ref: React.RefObject<View>, order: number) => void;
  unregisterFieldRef: (name: string) => void;
  updateFieldPosition: (name: string, y: number) => void;
  scrollToFirstError: () => void;
  // Registrar a ref do ScrollView
  setScrollViewRef: (ref: React.RefObject<ScrollView> | null) => void;
};

export type FormStore = FormStoreProps & FormStoreDispatchs;
