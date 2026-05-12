import { Product } from "@/types";
import Image from "next/image";
import Link from "next/link";

const CardProduct = ({ product }: { product: Product
 }) => {
    return (
            <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="card-product"
                style={{ display: 'block', textDecoration: 'none', color: 'inherit', border: '1px solid #ccc', padding: '10px', borderRadius: '5px' }}
            >
                <Image src={product.image} alt={product.title} width={100} height={100} />
                <h2>{product.title}</h2>
                <p style={{ width: "200px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"}}>{product.description}</p>
                <p>Price: ${product.price}</p>
                <p>Rating: {product.rating.rate} ({product.rating.count} reviews)</p>
            </Link>
    );
};

export default CardProduct;

