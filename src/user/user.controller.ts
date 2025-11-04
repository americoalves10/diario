import { Body, Controller, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { UserDto } from './dto/user.dto';


@Controller('user') // /user
export class UserController {


   constructor(private readonly userService: UserService){}


   @Post('registro') // /registro
   async create(@Body() createUserDto: UserDto){
       return this.userService.create(createUserDto);
   }
}
