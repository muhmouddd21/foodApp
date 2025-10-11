import { signInAction } from "@/app/_lib/actions";

export default function SignInGoogle() {
  return (
    <div>
        <form action={signInAction}>
            <button
                className="px-6 py-3 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700"
            >
                Sign in with Google
            </button>
        </form>
      
    </div>
  )
}
