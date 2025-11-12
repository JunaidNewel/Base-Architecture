import { Injectable } from '@nestjs/common';
import * as ActiveDirectory from 'activedirectory2';

@Injectable()
export class LoginService {
  private readonly config = {
    url: 'ldap://EDELCAP', // Update with your LDAP server URL if needed
    baseDN: 'dc=EDELCAP,dc=local', // Update with your AD base DN
  };

  async validateUser(username: string, password: string): Promise<boolean> {
    const ad = new ActiveDirectory({ ...this.config, username, password });
    return new Promise((resolve) => {
      ad.authenticate(username, password, (err: any, auth: boolean) => {
        resolve(!err && auth);
      });
    });
  }
}
