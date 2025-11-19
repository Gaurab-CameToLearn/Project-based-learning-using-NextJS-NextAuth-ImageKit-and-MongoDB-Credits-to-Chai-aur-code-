import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectToDatabase } from "./db";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider ({
            name: "Credentials",
            credentials: {
                email: {label: "Email", type: "text"},
                password: {label: "Password", type: "password"}
            },


            async authorize(credentials) {
                if(!credentials?.email || !credentials?.password) {
                    throw new Error ("Missing email or password")
                }

                try {
                    await connectToDatabase()
                    const user = await User.findOne({email: credentials.email})

                    if (!User) {
                        throw new Error ("No user found in the database");
                    }

                    const isValid = await bcrypt.compare (
                        credentials.password,
                        user.password
                    )

                    if(!isValid) {
                        throw new Error ("Invalid password");
                    }

                    return  {
                        id: user._id.toString(),
                        email: user.email
                    }
                } catch (error){
                    console.error("Auth error")
                    throw error
                }
            }
        })
    ],
};

// ADDING ! this in last meant supppose i have made it
//DIFFICULTY is with credentials


//main issue is with custom logic, that this user is in my DB and with that basis i am trying to authenticate...this is complex


//Provider and self written authorize logic, when doing own logic, then nextAuth creates JWT token and session for us

//one can override JWT and session
//nextAuth will ask whwere is ur login page? u need to give route?
//which page should i redirect when there is error
//will ask session details in which based : JWT, cookies based, default for how many time: 1 day. 1 year, 
