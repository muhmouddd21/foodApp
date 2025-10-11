import { auth } from "../_lib/auth"


export default async function page() {
    const session = await auth();
    console.log(session);
    
  return (
    <div>
      profile
    </div>
  )
}
