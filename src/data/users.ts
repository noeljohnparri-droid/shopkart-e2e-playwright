export type Role = 'AGENT' | 'SUPERVISOR' | 'VIEWER';

export interface TestUser {
  email: string;
  fullName: string;
  role: Role;
}

/** Seeded users of the ShopKart test environment. The password comes from env.password. */
export const users = {
  agent: { email: 'agent@shopkart.com', fullName: 'Meera Krishnan', role: 'AGENT' },
  supervisor: { email: 'supervisor@shopkart.com', fullName: 'Daniel Joseph', role: 'SUPERVISOR' },
  viewer: { email: 'viewer@shopkart.com', fullName: 'Read Only Viewer', role: 'VIEWER' },
  disabled: { email: 'disabled@shopkart.com', fullName: 'Former Agent', role: 'AGENT' },
} satisfies Record<string, TestUser>;
