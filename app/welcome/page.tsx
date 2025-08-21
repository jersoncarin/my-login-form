import { AuthGuard } from "@/components/auth-guard"
import { WelcomeDashboard } from "@/components/welcome-dashboard"

export const metadata = {
  title: "Welcome - Dashboard",
  description: "User dashboard for authenticated users",
}

export default function WelcomePage() {
  return (
    <AuthGuard requireAuth={true}>
      <WelcomeDashboard />
    </AuthGuard>
  )
}
