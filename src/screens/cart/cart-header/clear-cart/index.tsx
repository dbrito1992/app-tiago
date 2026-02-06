import {toast, useCart} from '../../../../../src/lib';

import {TouchableOpacity} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

export function ClearCart() {
  const {cart, clearCart} = useCart();

  if (!cart.hasItems) {
    return <></>;
  }

  return (
    <TouchableOpacity
      style={{
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
      }}
      onPress={async () => {
        await clearCart();
        toast.success('Carrinho limpo com sucesso!');
      }}>
      <Ionicons name="trash-outline" size={20} color="#888" />
    </TouchableOpacity>
  );
}
