import { AuthGuard } from "@/components/auth-guard"
import { SignupForm } from "@/components/signup-form"

export default function SignupPage() {
  return (
    <AuthGuard requireAuth={false}>
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <SignupForm />
      </div>
    </AuthGuard>
  )
}
