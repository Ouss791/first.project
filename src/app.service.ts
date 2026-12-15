import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
  getHealth():{status: string; code:number}{
    return {status: 'healthy', code: 200};
  }
}
