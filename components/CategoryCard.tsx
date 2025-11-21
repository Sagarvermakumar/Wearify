import Link from "next/link";
import { Card } from "@/components/ui/card";
import Image from "next/image";

interface CategoryCardProps {
    id: string;
    name: string;
    image: string;
}

export default function CategoryCard({ id, name, image }: CategoryCardProps) {
    return (
        <Link href={`/products/${id}`}>
            <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                <div className="relative h-64 w-full">
                    <Image
                        src={image}
                        alt={name}
                        fill
                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/20  flex bottom-0 justify-center group-hover:bg-black/40 transition-colors">
                        <h3 className="text-white text-2xl font-bold tracking-wider uppercase">{name}</h3>
                    </div>
                </div>
            </Card>
        </Link>
    );
}
