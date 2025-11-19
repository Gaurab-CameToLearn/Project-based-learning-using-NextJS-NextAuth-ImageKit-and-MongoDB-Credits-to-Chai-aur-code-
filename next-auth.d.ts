import NextAuth, { DefaultSession } from "next-auth"

//nextauth creates session, we desire to use JWT Token to be used

declare module "next-auth" {

    interface Session {
        user: {
        id: string
        } & DefaultSession["user"];
    }
}

//whole nextAuth is for login but not for registering user.
//we can login from discord, google, cause they fear credentials (password break)

//so remember nextAuth is not responsible for registeration
//so we need to make standalone API which is not that big for registering.

//make special directory for backend.
//app folder ko vitra api folder will have auth and auth will have register then register folder will have file.