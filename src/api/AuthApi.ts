import { type APIRequestContext, type APIResponse } from '@playwright/test';

export class AuthApi {
  constructor(private readonly request: APIRequestContext) {}

  login(email: string, password: string): Promise<APIResponse> {
    return this.request.post('/api/auth/login', { data: { email, password } });
  }

  /** Logs in and returns the Bearer token. Throws with the API's message if login fails. */
  async getToken(email: string, password: string): Promise<string> {
    const response = await this.login(email, password);
    if (!response.ok()) {
      throw new Error(`Login failed for ${email}: ${response.status()} ${await response.text()}`);
    }
    const body = (await response.json()) as { token: string };
    return body.token;
  }
}
