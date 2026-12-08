interface User {
    username: string;
    email?: string;
}

const mainUser: User = {
    username: 'Uday',
}

if(mainUser.email){
    console.log(mainUser.email.length);
} else {
    console.log("Email is missing");
}