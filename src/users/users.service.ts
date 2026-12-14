import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { User } from './entities/user.entity.js';

@Injectable()
export class UsersService {
  private users:User[] = [];
  create(createUserDto: CreateUserDto) {
    const user: User = new User();
    user.id = this.users.length + 1;
    user.name = createUserDto.name;
    user.email = createUserDto.email;
    user.password = createUserDto.password; 
    this.users.push(user);
    return user;
      
  }

  findAll() {
    return this.users;
  }

  findOne(id: number) {
    const user=this.users.find((user) => user.id===id);
    if(!user){
      throw new NotFoundException('User with id ${id} not found');
    }
    return user;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    const user=this.findOne(id);
    this.users=this.users.map((u) => {
      if(u.id===id){
        return {...u, ...updateUserDto};
      }
      return u;
    } );  
    return {...user, ...updateUserDto};
  }

  remove(id: number) {
    const user=this.findOne(id);
    this.users=this.users.filter((u) => u.id!==id);
    return user; 
  }
}
