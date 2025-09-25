export class User {
    email: string;
    password: string;
    role: 'user' | 'admin'  = 'user'; // par défaut, tous les utilisateurs sont des 'user'

    constructor(email: string, password: string) {
        this.email = email;
        this.password = password;
        this.role = 'user';
    }    
}


