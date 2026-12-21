import fs from 'node:fs';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';
import { env } from '../config/env';

// node:sqlite prints an "ExperimentalWarning" once per process. Hide only that warning.
const originalEmitWarning = process.emitWarning;
process.emitWarning = ((warning: string | Error, ...rest: unknown[]) => {
  if (String(warning).includes('SQLite is an experimental feature')) return;
  return (originalEmitWarning as (...args: unknown[]) => void).call(process, warning, ...rest);
}) as typeof process.emitWarning;

export interface OrderRow {
  id: number;
  order_number: string;
  status: string;
  payment_method: string;
  payment_status: string;
  order_total: number;
  cancel_reason: string | null;
  cancelled_at: string | null;
}

export interface RefundRow {
  refund_number: string;
  type: string;
  amount: number;
  reason: string;
  status: string;
  idempotency_key: string | null;
  requested_by: string;
  approved_by: string | null;
  failure_reason: string | null;
}

export interface StatusHistoryRow {
  from_status: string | null;
  to_status: string;
  changed_by: string;
  note: string | null;
}

export interface AuditRow {
  actor: string;
  action: string;
  details: string | null;
}

/**
 * Read-only connection to the ShopKart database, used to verify that UI/API actions
 * were stored correctly. Queries mirror shopkart-app/docs/DATABASE.md.
 */
export class ShopKartDb {
  private readonly db: DatabaseSync;

  constructor(file: string = env.dbPath) {
    if (!fs.existsSync(file)) {
      throw new Error(`ShopKart database not found at ${file}. Start shopkart-app once, or set SHOPKART_DB_PATH in .env`);
    }
    this.db = new DatabaseSync(file, { readOnly: true });
  }

  query<T>(sql: string, ...params: SQLInputValue[]): T[] {
    return this.db.prepare(sql).all(...params) as T[];
  }

  queryOne<T>(sql: string, ...params: SQLInputValue[]): T | undefined {
    return this.db.prepare(sql).get(...params) as T | undefined;
  }

  getOrder(orderNumber: string): OrderRow | undefined {
    return this.queryOne<OrderRow>('SELECT * FROM orders WHERE order_number = ?', orderNumber);
  }

  getRefunds(orderNumber: string): RefundRow[] {
    return this.query<RefundRow>(
      `SELECT r.* FROM refunds r JOIN orders o ON o.id = r.order_id
       WHERE o.order_number = ? ORDER BY r.id`,
      orderNumber
    );
  }

  /** Refundable amount calculated the way business rule REF-05 defines it */
  getRefundableAmount(orderNumber: string): number {
    const row = this.queryOne<{ refundable: number }>(
      `SELECT o.order_total - COALESCE(SUM(CASE WHEN r.status IN ('PROCESSED','PENDING','PENDING_APPROVAL') THEN r.amount END), 0) AS refundable
       FROM orders o LEFT JOIN refunds r ON r.order_id = o.id
       WHERE o.order_number = ? GROUP BY o.id`,
      orderNumber
    );
    if (!row) throw new Error(`Order ${orderNumber} not found in DB`);
    return Math.round(row.refundable * 100) / 100;
  }

  getStatusHistory(orderNumber: string): StatusHistoryRow[] {
    return this.query<StatusHistoryRow>(
      `SELECT h.from_status, h.to_status, h.changed_by, h.note
       FROM order_status_history h JOIN orders o ON o.id = h.order_id
       WHERE o.order_number = ? ORDER BY h.id`,
      orderNumber
    );
  }

  getAuditLog(entity: 'order' | 'refund' | 'user', entityId: string): AuditRow[] {
    return this.query<AuditRow>(
      'SELECT actor, action, details FROM audit_log WHERE entity = ? AND entity_id = ? ORDER BY id',
      entity,
      entityId
    );
  }

  close(): void {
    this.db.close();
  }
}
