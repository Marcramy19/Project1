"use client"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Link from "next/link"
import { useCart } from "@/components/cart-context"

type Props = {
  id: string
  name: string
  description: string
  price: string
  image: string
  className?: string
}

export function ProductCard({ id, name, description, price, image, className }: Props) {
  const { addToCart } = useCart()

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <Card className="overflow-hidden shadow-lg">
        <img src={image} alt={name} className="w-full h-56 object-cover" />

        <CardHeader>
          <CardTitle>{name}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <span className="text-lg font-bold">{price}</span>
          </div>

          <Button className="w-full" onClick={() => addToCart({ id, name, price, image })}>
            Add to Cart
          </Button>

          <Link href={`/products/${id}`}>
            <Button className="w-full mt-3" variant="secondary">
              View
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
