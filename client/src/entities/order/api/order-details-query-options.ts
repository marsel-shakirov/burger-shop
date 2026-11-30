import { type QueryClient, queryOptions } from '@tanstack/react-query';

import { authFetch, createApiError, readJson } from '@/shared/api';
import type { Language } from '@/shared/i18n';

import type { OrderDetails } from './order.types';

const ORDER_DETAILS_QUERY_KEY = ['order-details'] as const;

const getOrderDetails = async (
  orderId: string,
  locale: Language,
  signal: AbortSignal,
): Promise<OrderDetails> => {
  const response = await authFetch(`/api/orders/${encodeURIComponent(orderId)}?locale=${locale}`, {
    signal,
  });

  if (!response.ok) throw await createApiError(response);

  return readJson<OrderDetails>(response);
};

export const orderDetailsQueryOptions = (userId: string, orderId: string, locale: Language) =>
  queryOptions({
    queryKey: [...ORDER_DETAILS_QUERY_KEY, userId, orderId, locale],
    queryFn: ({ signal }) => getOrderDetails(orderId, locale, signal),
    retry: false,
  });

export const removeOrderDetailsQueries = (queryClient: QueryClient) =>
  queryClient.removeQueries({ queryKey: ORDER_DETAILS_QUERY_KEY });
