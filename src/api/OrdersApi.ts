import { type APIRequestContext, type APIResponse } from '@playwright/test';
import type { CancelReason, CreateOrderRequest } from './types';

/**
 * /api/orders endpoints. Every method returns the raw APIResponse so tests can assert
 * status codes and error bodies (negative tests) as well as happy paths.
 */
export class OrdersApi {
  constructor(
    private readonly request: APIRequestContext,
    private readonly token?: string
  ) {}

  private get headers(): Record<string, string> {
    return this.token ? { Authorization: `Bearer ${this.token}` } : {};
  }

  list(params: { q?: string; status?: string; page?: number; pageSize?: number } = {}): Promise<APIResponse> {
    return this.request.get('/api/orders', { headers: this.headers, params });
  }

  get(orderNumber: string): Promise<APIResponse> {
    return this.request.get(`/api/orders/${orderNumber}`, { headers: this.headers });
  }

  create(payload: CreateOrderRequest | Record<string, unknown>): Promise<APIResponse> {
    return this.request.post('/api/orders', { headers: this.headers, data: payload });
  }

  cancel(orderNumber: string, body: { reason?: CancelReason | string; note?: string } = {}): Promise<APIResponse> {
    return this.request.post(`/api/orders/${orderNumber}/cancel`, { headers: this.headers, data: body });
  }

  advance(orderNumber: string): Promise<APIResponse> {
    return this.request.post(`/api/orders/${orderNumber}/advance`, { headers: this.headers });
  }

  refunds(orderNumber: string): Promise<APIResponse> {
    return this.request.get(`/api/orders/${orderNumber}/refunds`, { headers: this.headers });
  }
}
