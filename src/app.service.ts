import { Injectable } from '@nestjs/common';
export class AppController {
  constructor(private readonly appService: AppService) {}
}
@Injectable()

export class AppService {
  getHello(): string {
    return 'Hello ING3B!';
  }
  getHealth(): {status: string, code: number} {
    return {status: 'healthy',code: 200};
  }
  
}
