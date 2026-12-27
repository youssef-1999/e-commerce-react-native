import ApiClient from '../../../core/ApiClients';

// All network calls that belong to the "auth" feature live here.
// Screens call these functions instead of talking to axios directly.

export interface SignInRequest {
  email: string;
  password: string;
}

export interface SignUpRequest {
  name: string;
  email: string;
  password: string;
  rePassword: string;
  phone: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: { name: string; email: string; role: string };
}

export async function signIn(body: SignInRequest): Promise<AuthResponse> {
  const res = await ApiClient.post<AuthResponse>('/auth/signin', body);
  console.log(res.data);

  return res.data;
}

export async function signUp(body: SignUpRequest): Promise<AuthResponse> {
  const res = await ApiClient.post<AuthResponse>('/auth/signup', body);
  console.log(res.data);
  
  return res.data;
}
