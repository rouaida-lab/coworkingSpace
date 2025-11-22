import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { MembershipType } from 'src/user/schemas/user.schema';
import { Request } from 'express';

export interface JwtPayload {
  sub: string; 
  email: string;
  userType: MembershipType;
}
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req:Request) => req?.cookies?.jwt,
      ]),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'BOOKINGROOMSNEXAMINDS',
    });
  }

   validate(payload: JwtPayload) {
    return { userId: payload.sub, email: payload.email, userType: payload.userType};
  }
}
