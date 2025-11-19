//in nextjs mainly for api, we have file under folder of folders

import {authOptions} from "@/lib/auth";
import NextAuth from "next-auth";

const handler = NextAuth(authOptions);

export {handler as GET, handler as POST}