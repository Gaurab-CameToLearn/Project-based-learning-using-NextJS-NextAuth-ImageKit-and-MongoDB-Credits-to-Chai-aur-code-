// whatever backend file one makes, it will all be in route.ts or route.js
//  and for frontend it will be in page.tsx or page.jsx

//first, the request we are getting, we need response from it.

//nextjs server runs in edge, doesnt work as classic express.

// first we need to take req and resp

import {NextRequest, NextResponse} from "next/server";
import User from "@/models/User"; //need to interact with model
import {connectToDatabase} from "@/lib/db";

//NEXT speciality is that it cannot take request and response directly (means at same time or what?
//model mah data save garna yah read garna. model ako ho.


//DEPENDS upon what route are we making to write POST or GET
export async function POST (request: NextRequest) {
    try {
        const {email, password} = await request.json()


        if (!email || !password) {
            return NextResponse.json(
                {error: "Email and password are required"},
                {status: 400}
            )
        }

        await connectToDatabase()

        const existingUser = await User.findOne({email})
        if(!existingUser) {
            return NextResponse.json (
                {error: "User already registered"},
                {status: 400}
            );
        }

        User.create({
            email,
            password
        })

        return NextResponse.json (
            {message: "User registered successfully!"},
            {status: 400}
        )
    } catch(error) {
        console.error("Registeration error", error);
        return NextResponse.json(
            {error: "Failed to register user"},
            {status: 400}
        );
    }

} 


//WHENEVER one writes backend in NEXT js, one/ must use write in api folder
//{example.com/api/auth/register} this wont work alone, it needs request, could be POST or GET cause route is same

//now user wants to register in nextjs server
//strat: 
//  0.1) get data from frontend (depends upon us, morelikely in JSON format)
// 1) validation (is it formatted) using ZOD,ZOTA,
// 2) check existing user
// 3) create user in DB
// 4. return success response

//data that comes in NEXTjs can take time but in express data comes with request.

//we dont need to make api classes, json has data. values alrady pre-defined

// we dont know if our method is working in which edge? if we dont know in which edge it is working in?
// so, to check user from db, there will be a one foremost step, i.e check for db conn




// TS is for mainly login, sign in, to work with it, make new file auth.ts in lib folder