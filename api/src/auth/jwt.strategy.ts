import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'DEV_JWT_SECRET_CHANGE_ME',  // Need to change
    });
  }

  async validate(payload: any) {
    return { userId: payload.sub, role: payload.role, orgId: payload.orgId };
  }
}
