import { APIRequestContext } from '@playwright/test';
import { ApiClient } from '../core/ApiClient';
export class AuthService extends ApiClient
{
  private token:string | null = null;
  constructor(request:APIRequestContext)
  {
    super(request, 'https://dummyjson.com');
  }
  async login(username: string, password: string): Promise<string>
  {
  const response = await this.post('/auth/login',
    {
      username,
      password
    });   
    const body = await response.json();
      if (!body.accessToken) {
    throw new Error('Token not received');
      }
  console.log('Access Token:', body.accessToken);
  console.log('Refresh Token:', body.refreshToken);
  this.token = body.accessToken;
  return this.token!;
  }
}


//create Auth service class -> calls APiClient constructor - Store Base URL ->
//call login() -> Post() - Receive response -> check accessToken
//1 . if token goes missing - throw error
//2. if token is present - save token - return token