import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { toggleWishlist as toggleAction, removeFromWishlist as removeAction, clearWishlist as clearAction } from '@/store/slices/wishlistSlice';
import { Product } from '@/types';

export function useWishlist() {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.wishlist.items);

  const toggleWishlist = (product: Product) => {
    dispatch(toggleAction(product));
  };

  const removeFromWishlist = (id: string) => {
    dispatch(removeAction(id));
  };

  const clearWishlist = () => {
    dispatch(clearAction());
  };

  const isWishlisted = (id: string) => {
    return items.some((item) => item.id === id);
  };

  return {
    items,
    toggleWishlist,
    removeFromWishlist,
    clearWishlist,
    isWishlisted,
  };
}
