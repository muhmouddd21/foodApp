import { auth } from "@/app/_lib/auth";
export const middleware =auth;
console.log("from middleware");

export const config ={
    matcher:["/profile"]
}
