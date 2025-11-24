import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserService } from '../user/user.service';
import { RegisterDto, LoginDto } from './dto';
import { Response } from 'express';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    this.logger.log(`Registering user with email: ${registerDto.email}`);
    const hashedPassword = await bcrypt.hash(registerDto.password, 10);
    const user = await this.userService.create({
      ...registerDto,
      password: hashedPassword,
    });
    this.logger.log(`User registered successfully with ID: ${user._id.toString()}`);
    return { message: 'User registered', user };
  }

  async login(loginDto: LoginDto, res: Response) {
    this.logger.log(`Login attempt for email: ${loginDto.email}`);

    const user = await this.userService.findOneByEmail(loginDto.email);
    if (!user) {
      this.logger.warn(`Login failed: user not found with email ${loginDto.email}`);
      throw new UnauthorizedException('Invalid credentials');
    }

    const passwordMatches = await bcrypt.compare(loginDto.password, user.password);
    if (!passwordMatches) {
      this.logger.warn(`Login failed: invalid password for email ${loginDto.email}`);
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: user._id, email: user.email, userType: user.membershipType };
    const token = this.jwtService.sign(payload);

    res.cookie('jwt', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'none',
      maxAge: 1000 * 60 * 60 * 24, 
    });

    this.logger.log(`User logged in successfully: ${loginDto.email}`);
    return { message: 'Login successful' };
  }
  logout(res: Response) {
    this.logger.log('User logging out - clearing JWT cookie');

    res.clearCookie('jwt', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });

    return { message: 'Logout successful' };
  }
}
