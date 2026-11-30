import { useTranslation } from 'react-i18next';

import {
  MAX_ITEM_QUANTITY,
  MIN_ITEM_QUANTITY,
  useCartActions,
  useProductQuantity,
} from '@/entities/cart';
import type { Product } from '@/entities/product';
import { cn, formatPrice } from '@/shared/lib';
import { QuantityControls } from '@/shared/ui/quantity-controls';

import type { AddToCartVariant } from '../model/add-to-cart.types';
import { useSwapFocus } from '../model/use-swap-focus';
import { AddButton } from './add-button';
import { AddToCartFrame } from './add-to-cart-frame';

interface CartLineTotalProps {
  price: number;
  quantity: number;
}

interface AddToCartButtonProps {
  product: Product;
  variant?: AddToCartVariant;
}

const base = {
  controls: 'relative size-full justify-between text-stone-900',
};

const controlsStyles: Record<
  AddToCartVariant,
  { className: string; variant: 'solid' | 'solid-large' }
> = {
  card: { className: 'p-1', variant: 'solid' },
  details: { className: 'p-1.5', variant: 'solid-large' },
};

const CartLineTotal = ({ price, quantity }: CartLineTotalProps) => {
  const { t, i18n } = useTranslation('cart');

  return (
    <span className="flex flex-col items-center gap-y-px">
      <span className="font-display">{formatPrice(price * quantity, i18n.resolvedLanguage)}</span>
      <span className="text-[0.8125rem] font-medium">{t('quantityInCart', { quantity })}</span>
    </span>
  );
};

export const AddToCartButton = ({ product, variant = 'card' }: AddToCartButtonProps) => {
  const { quantity } = useProductQuantity(product.id);
  const { addItem, incrementItem, decrementItem } = useCartActions();
  const hasItems = quantity > 0;
  const { primaryRef, secondaryRef, requestFocusSwap } = useSwapFocus(hasItems);

  const controls = controlsStyles[variant];

  const handleAdd = () => {
    requestFocusSwap();
    addItem(product.id);
  };

  const handleIncrease = () => incrementItem(product.id);

  const handleDecrease = () => {
    requestFocusSwap();
    decrementItem(product.id);
  };

  return (
    <AddToCartFrame variant={variant} isActive={hasItems}>
      {hasItems ? (
        <QuantityControls
          variant={controls.variant}
          itemName={product.name}
          className={cn(base.controls, controls.className)}
          quantity={quantity}
          min={MIN_ITEM_QUANTITY}
          max={MAX_ITEM_QUANTITY}
          onDecrease={handleDecrease}
          onIncrease={handleIncrease}
          increaseButtonRef={secondaryRef}
          label={
            variant === 'details' ? (
              <CartLineTotal price={product.price} quantity={quantity} />
            ) : undefined
          }
        ></QuantityControls>
      ) : (
        <AddButton ref={primaryRef} product={product} variant={variant} onClick={handleAdd} />
      )}
    </AddToCartFrame>
  );
};
