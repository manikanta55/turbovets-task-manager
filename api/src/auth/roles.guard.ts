import {
  Injectable,
  CanActivate,
  ExecutionContext,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from './roles.decorator';
import { Role } from '../user.entity';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // 1️⃣ Get the required roles from the @Roles() decorator
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // 2️⃣ If no roles are defined → allow access
    if (!requiredRoles) return true;

    // 3️⃣ Extract the user from the request (added by JwtStrategy)
    const { user } = context.switchToHttp().getRequest();

    // 4️⃣ Check if the user’s role matches the allowed roles
    return requiredRoles.includes(user.role);
  }
}
