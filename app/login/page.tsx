import { AuthGuard } from "@/components/auth-guard"
import { LoginForm } from "@/components/login-form"

export default function LoginPage() {
  return (
    <AuthGuard requireAuth={false}>
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <LoginForm />
      </div>
    </AuthGuard>
  )
}
