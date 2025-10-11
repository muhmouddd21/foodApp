import GoogleProvider from "next-auth/providers/google";
import NextAuth from "next-auth"

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.AUTH_GOOGLE_ID!,
      clientSecret: process.env.AUTH_GOOGLE_SECRET!,
    }),
  ],
  callbacks:{
      authorized({auth,request}){
        return !!auth?.user
      }
  },
  pages:{
    signIn:"/login"
  },
  secret: process.env.NEXTAUTH_SECRET, 
}

export const { auth, handlers:{GET,POST},signIn,signOut } = NextAuth(authOptions)


