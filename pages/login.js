exports.LoginPage = class LoginPage {   
    constructor(page) {
        this.page = page;
        this.usernameInput = page.getByLabel('Username');
        this.passwordInput = page.getByLabel('Password');
        this.loginButton = page.getByRole('button', { name: ' Login' });       
    }                                                        
    
    async enterUsername(username) {
        await this.usernameInput.click();
        await this.usernameInput.fill(username);
    }

    async enterPassword(password) {
        await this.passwordInput.click();
        await this.passwordInput.fill(password);
    }

    async clickLoginButton() {
        await this.loginButton.click();
    }   

    async gotoLoginPage() {
        await this.page.goto('https://the-internet.herokuapp.com/login');
    }
    async login(username, password) {
        if (!username || !password) {
            throw new Error('Username and password are required for login.');
        }
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }
}