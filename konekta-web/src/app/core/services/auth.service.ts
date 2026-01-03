import { Injectable } from "@angular/core";
import { ApiService } from "./api.service";
import { Observable } from "rxjs";
import { AuthResponse, LoginRequest, MeResponse, RegisterRequest } from "../models/auth";


@Injectable({
  providedIn: 'root'
})
export class AuthService {

    constructor(private readonly api: ApiService) {}

    public login(request: LoginRequest): Observable<AuthResponse> {
        return this.api.post<AuthResponse>('/auth/login', request);
    }

    public register(request: RegisterRequest): Observable<AuthResponse> {
        return this.api.post<AuthResponse>('/auth/register', request);
    }

    public me(token: string): Observable<MeResponse> {
        return this.api.get<MeResponse>(
        '/auth/me',
        new Headers({
            Authorization: `Bearer ${token}`
        }) as any
        );
    }

    public saveToken(token: string): void {
        localStorage.setItem('access_token', token);
    }

    public get token(): string | null {
        return localStorage.getItem('access_token');
    }

    public logout(): void {
        localStorage.removeItem('access_token');
    }
}
