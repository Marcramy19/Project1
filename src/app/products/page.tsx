// products/page.tsx
import { ProductCard } from "@/components/product_card"

export default function ProductsPage() {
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

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <h1 className="text-3xl font-bold mb-8 text-center">Our Products</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </div>
  )
}