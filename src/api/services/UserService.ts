import { APIRequestContext } from "@playwright/test";
import { ApiClient } from "../core/ApiClient";

export class UserService extends ApiClient
{
    private token: string; //token - string

    constructor(request: APIRequestContext, token: string)
    {
        super(request, 'https://dummyjson.com'); //https://dummyjson.com/auth/me
        this.token=token;
    }

    async getProfile()
    {
        return super.get('/auth/me',
            {
                Authorization: `Bearer ${this.token}`
            });
    }
}