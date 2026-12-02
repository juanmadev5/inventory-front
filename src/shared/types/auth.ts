export interface LoginCredentials {
  email: string;
  password: string;
}

/** What login and refresh both answer - the refresh token itself travels only in an HttpOnly cookie. */
export interface AccessTokenResponse {
  accessToken: string;
  tokenType: string;
  expiresInSeconds: number;
}
