type MenuItem = {
    id: string;
    label: string;
    icon: string;
    route: string;
  };
  
  export const menuItems: MenuItem[] = [
    {
      id: "account",
      label: "Minha Conta",
      icon: "person-outline",
      route: "account-details",
    },
    {
      id: "subscription-plans",
      label: "Planos de assinatura",
      icon: "card-outline",
      route: "subscription-plans",
    },
    {
      id: "subscription-history",
      label: "Histórico de assinaturas",
      icon: "time-outline",
      route: "subscription-history",
    },
    {
      id: "my-orders",
      label: "Minhas Compras",
      icon: "receipt-outline",
      route: "my-orders",
    },
  ];
  