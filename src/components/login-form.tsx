import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar22 } from "./datePicker"
import { DropdownMenuRadioGroupDemo } from "./menu"

// Import the navbar components


export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <>

      {/* Form */}
      <div className={cn("flex flex-col gap-6", className)} {...props}>
        <Card>
          <CardHeader>
            <CardTitle className="text-center">Form</CardTitle>
            <CardDescription>
              {/* Optional subtitle here */}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form>
              <div className="grid gap-3">
                <Label htmlFor="Fname">First Name</Label>
                <Input id="Fname" type="text" placeholder="Marc" required />
              </div>
              <div className="grid gap-3">
                <Label className="mt-4" htmlFor="Lname">Last Name</Label>
                <Input id="Lname" type="text" placeholder="Ramy" required />
              </div>
              <div className="mt-4">
                <Calendar22 />
              </div>
              <div className="mt-4">
                <DropdownMenuRadioGroupDemo />
              </div>
              <div className="flex flex-col gap-6">
                <div className="grid gap-3">
                  <Label className="mt-4" htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="m@example.com" required />
                </div>

                <div className="grid gap-3">
                  <div className="flex items-center">
                    <Label htmlFor="password">Password</Label>
                    <a
                      href="#"
                      className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                    >
                      {/* Forgot password? */}
                    </a>
                  </div>
                  <Input id="password" type="password" required />
                </div>
                <div className="flex flex-col gap-3">
                  <Button type="submit" className="w-full">
                    Sign up
                  </Button>
                  <Button variant="outline" className="w-full">
                    Login with Google
                  </Button>
                </div>
              </div>
              <div className="mt-4 text-center text-sm">
                <a href="#" className="underline underline-offset-4">
                  Login
                </a>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
