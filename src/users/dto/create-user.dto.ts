import { ApiProperty } from "@nestjs/swagger";

export class CreateUserDto {
    @ApiProperty({description: 'the name fo the user'})
    name: string;
    @ApiProperty({description: 'the email of the user'})
    email: string;
     @ApiProperty({description: 'the password of the user'})
    password: string;


}
