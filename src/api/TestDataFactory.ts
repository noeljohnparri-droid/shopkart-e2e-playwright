import { expect } from '@playwright/test';
import { products } from '../data/orders';
import type { OrdersApi } from './OrdersApi';
import type { Order, PaymentMethod } from './types';

type FulfilmentStatus = 'PLACED' | 'PACKED' | 'SHIPPED' | 'DELIVERED';
const FLOW: FulfilmentStatus[] = ['PLACED', 'PACKED', 'SHIPPED', 'DELIVERED'];

interface OrderOptions {
  status?: FulfilmentStatus;
  paymentMethod?: PaymentMethod;
  sku?: string;
  quantity?: number;
}

/**
 * Creates fresh orders through the API so each test owns its data.
 * This is what lets the suite run in parallel (the legacy Selenium suite shared seeded orders).
 */
export class TestDataFactory {
  constructor(private readonly orders: OrdersApi) {}

  uniqueEmail(prefix = 'qa'): string {
    return `${prefix}.${Date.now()}.${Math.floor(Math.random() * 1e6)}@example.com`;
  }

  async createOrder(options: OrderOptions = {}): Promise<Order> {
    const { status = 'PLACED', paymentMethod = 'CARD', sku = products.headphones.sku, quantity = 1 } = options;

    const created = await this.orders.create({
      customerEmail: this.uniqueEmail(),
      customerName: 'QA Automation',
      paymentMethod,
      items: [{ sku, quantity }],
    });
    expect(created.status(), await created.text()).toBe(201);
    let order = (await created.json()) as Order;

    // Move the order through the fulfilment flow until it reaches the wanted status
    for (let step = 0; step < FLOW.indexOf(status); step++) {
      const advanced = await this.orders.advance(order.orderNumber);
      expect(advanced.status(), await advanced.text()).toBe(200);
      order = (await advanced.json()) as Order;
    }
    return order;
  }

  /** A delivered order of one Android Tablet (₹12,499): big enough for supervisor-approval refunds */
  createHighValueDeliveredOrder(): Promise<Order> {
    return this.createOrder({ status: 'DELIVERED', sku: products.tablet.sku });
  }
}
