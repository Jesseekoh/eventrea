import { Controller, Get, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import {
  CurrentUser,
  type JwtUser,
} from 'src/auth/decorators/current-user.decorator';
import { UsersService } from './users.service';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiCookieAuth,
} from '@nestjs/swagger';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @ApiOperation({ summary: 'Get the current authenticated user profile' })
  @ApiCookieAuth()
  @ApiResponse({
    status: 200,
    description: 'User profile returned successfully',
  })
  @ApiResponse({ status: 401, description: 'Not authenticated' })
  @UseGuards(JwtAuthGuard)
  @Get('me')
  getProfile(@CurrentUser() user: JwtUser) {
    return this.usersService.findUser({ email: user.email });
  }

  @ApiOperation({
    summary: 'Upgrade current user to organizer role',
    description:
      'Allows an authenticated user with a verified email to become an event organizer. ' +
      'Organizers can create, publish, and manage events.',
  })
  @ApiCookieAuth()
  @ApiResponse({
    status: 200,
    description: 'User role upgraded to organizer successfully',
  })
  @ApiResponse({ status: 400, description: 'Already an organizer or admin' })
  @ApiResponse({ status: 401, description: 'Not authenticated' })
  @ApiResponse({
    status: 403,
    description: 'Email not verified',
  })
  @UseGuards(JwtAuthGuard)
  @Post('become-organizer')
  becomeOrganizer(@CurrentUser() user: JwtUser) {
    return this.usersService.becomeOrganizer(user.sub);
  }
}
