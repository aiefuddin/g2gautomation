export const loginData = {
    
    //TC2
    emptyEmail: {
        email: "",
        password: "Password123!"
    },

    //TC3
    emptyPassword: {
        email: "test@example.com",
        password: ""
    },

    //TC4
    emptyCredentials: {
        email: "",
        password: ""
    },
    
    //TC5
    invalidEmail: {
        email: "abc",
        password: "Password123!"
    },

    validUser: {
        email: "test@example.com",
        password: "Password123!"
    },

    //TC8
    invalidEmailPasswordComb: {
        email: "test@example.com",
        password: "WrongPassword"
    },


};