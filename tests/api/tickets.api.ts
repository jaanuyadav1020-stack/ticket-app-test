import { APIRequestContext, APIResponse } from '@playwright/test';

export class TicketsApi {
  constructor(
    private readonly request: APIRequestContext,
    private readonly baseUrl: string,
  ) {}

  getAll(): Promise<APIResponse> {
    return this.request.get(`${this.baseUrl}/tickets`);
  }

  getById(id: number): Promise<APIResponse> {
    return this.request.get(`${this.baseUrl}/tickets/${id}`);
  }
}