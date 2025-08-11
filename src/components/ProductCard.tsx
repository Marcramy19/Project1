// components/ProductCard.tsx
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ProductCardProps extends React.ComponentProps<"div"> {
  title: string;
  description: string;
  price: string;
  imageSrc: string;
  imageAlt: string;
}

export function ProductCard({
  className,
  title,
  description,
  price,
  imageSrc,
  imageAlt,
  ...props
}: ProductCardProps) {
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle className="text-center">{title}</CardTitle>
          <CardDescription className="text-center">{description}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center">
          <img
            src={imageSrc}
            alt={imageAlt}
            className="rounded-lg mb-4 w-[200px] h-[200px] object-cover"
          />
          <p className="text-lg font-semibold mb-2">{price}</p>
          <Button className="w-full">Add to Cart</Button>
        </CardContent>
      </Card>
    </div>
  );
}