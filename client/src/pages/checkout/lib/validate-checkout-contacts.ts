import type { ErrorMessage } from '@/shared/i18n';
import { normalizeLocalPhone } from '@/shared/lib';

export interface CheckoutContactValues {
  customerName: string;
  customerPhone: string;
  customerComment: string;
}

export const validateCheckoutContacts = (values: CheckoutContactValues) => {
  const errors: Partial<Record<keyof CheckoutContactValues, ErrorMessage>> = {};
  const name = values.customerName.trim();
  const phone = normalizeLocalPhone(values.customerPhone);
  const comment = values.customerComment.trim();

  const maxNameLength = 100;
  const maxCommentLength = 500;

  if (!name) {
    errors.customerName = { key: 'nameRequired' };
  } else if (name.length > maxNameLength) {
    errors.customerName = { key: 'nameTooLong', params: { max: maxNameLength } };
  }

  if (!values.customerPhone.trim()) {
    errors.customerPhone = { key: 'phoneRequired' };
  } else if (!phone) {
    errors.customerPhone = { key: 'invalidPhone' };
  }

  if (comment.length > maxCommentLength) {
    errors.customerComment = { key: 'commentTooLong', params: { max: maxCommentLength } };
  }

  return {
    errors,
    contacts: { customerName: name, customerPhone: phone ?? '', customerComment: comment },
  };
};
