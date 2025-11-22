import { MembershipType } from "../schemas/user.schema";


export class UserPayloadDto {
  userId: string;          
  email: string;
  userType: MembershipType;
}
