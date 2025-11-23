import type { JwtPayload as JwtPayloadType } from 'jsonwebtoken';

export interface AuthUser {
  sub: string | number;
  email: string;
  name?: string;
  userType?: string;
}

export type JwtPayload = JwtPayloadType & AuthUser;