import {Locator, Page } from"@playwright/test"

export class Login
{

readonly page: Page;
readonly loginlink:Locator;
readonly username:Locator;
readonly password:Locator;
readonly submit:Locator;


constructor(page: Page)
{
   this.page=page;
   this.loginlink= page.locator('[id="login-link"]');
   this.username= page.locator('[type="text"]');
   this.password=page.locator('[type="password"]');
   this.submit=page.locator('(//button[@type="button"])[2]');

}

async NaviagtewebPagegoto()
{
    this.page.goto('https://demo.cyclos.org/ui/home')
}

async fillingLogin(uname:string, pass:string)
{
     await this.loginlink.click()
     await this.username.fill(uname)
     await this.password.fill(pass)
     await this.submit.click()
}



}

















