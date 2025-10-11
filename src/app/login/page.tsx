
import SignInGoogle from "@/components/signIngoogle/SignInGoogle"
export default function SignInPage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-6">
      <h1 className="text-2xl !text-gray-800 font-bold">Welcome back 👋</h1>
      <p className="text-gray-800">Sign in to continue</p>
      <SignInGoogle />
    </div>
  )
}