import { Calendar22 } from "@/components/datePicker"
import { LoginForm } from "@/components/login-form"
// import { Calendar } from "@/components/ui/calendar"
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card"

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm space-y-6">

        <LoginForm  />

      </div>
    </div>
  )
}