import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { hashPasswordHeper } from '@/helpers/util';
import { BadRequestException } from '@nestjs/common';

@Injectable()
export class UsersService {
    constructor(@InjectModel(User.name)
     private userModel: Model<User>) {}

   isEmailExist = async(email: string) => {
    const user= await this.userModel.exists({email: email});
    if(user) return true;
    return false;
  }
  
  async create(createUserDto: CreateUserDto) {
    const {name, email, password, phone, address, image} = createUserDto;
    
    //check email
    const isExist = this.isEmailExist(email);
    if(isExist){
      throw new BadRequestException(`Email đã tồn tại: ${email}. Vui lòng sử dụng email khác`);
    }
    
    //hash password
    const hashPassword = await hashPasswordHeper(password);
    const user = await this.userModel.create({
      name, email, password: hashPassword, phone, address, image
    })
    return {
      _id: user._id
    }
  }

  findAll() {
    return `This action returns all users`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
