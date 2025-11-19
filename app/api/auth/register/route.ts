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
    
} 


//WHENEVER one writes backend in NEXT js, one/ must use write in api folder
//{example.com/api/auth/register} this wont work alone, it needs request, could be POST or GET cause route is same