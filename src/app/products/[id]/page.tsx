"use client"
import { useParams } from "next/navigation"
import Image from "next/image"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

// Temporary product data (could later be fetched from DB)
const products = [
  {
    id: "blackberries",
    name: "Fresh Blackberries",
    description: "Plump, juicy, and bursting with sweet-tart flavor.",
    price: "$4.99",
    image: "/images/blackberries.png",
  },
  {
    id: "mixed-berries",
    name: "Mixed Berries",
    description: "A delicious blend of strawberries, blueberries, and more.",
    price: "$2.49",
    image: "/images/berries.png",
  },
  {
    id: "mango",
    name: "Sweet Mango",
    description: "Tropical, golden, and irresistibly sweet.",
    price: "$6.99",
    image: "/images/mango.png",
  },
  {
    id: "grapes",
    name: "Fresh Grapes",
    description: "Crisp and refreshing, perfect for snacking.",
    price: "$5.50",
    image: "/images/grapes.png",
  },
  {
    id: "oranges",
    name: "Juicy Oranges",
    description: "Packed with vitamin C and natural sweetness.",
    price: "$1.99",
    image: "/images/orange.png",
  },
]

export default function ProductDetailsPage() {
  const { id } = useParams()
  const product = products.find((p) => p.id === id)

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center">
        <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
        <Link href="/products">
          <Button>Back to Products</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <Card className="max-w-2xl w-full shadow-lg">
        <div className="relative w-full h-72">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover rounded-t-lg"
          />
        </div>

        <CardHeader>
          <CardTitle className="text-3xl font-bold">{product.name}</CardTitle>
          <CardDescription className="text-lg">{product.description}</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex items-center justify-between mb-6">
            <span className="text-2xl font-bold text-green-600">{product.price}</span>
            <Button>Add to Cart</Button>
          </div>

          <Link href="/products">
            <Button variant="outline" className="w-full">Back to Products</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
