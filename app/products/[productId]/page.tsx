"use client";
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from "next/image";
import { Product } from '@/types';

const ProductPage = () => {
    const router = useRouter();
    const params = useParams<{ productId: string }>();
    const productId = params.productId;
    const [product, setProduct] = useState<Product | null>(null);

    useEffect(() => {
        try {
            const fetchProduct = async () => {
                const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setProduct(data);   
            };

            fetchProduct();
        } catch (error) {
            console.error('Error fetching product:', error);
        }
    }, [productId]);

    return (
        <div>
            <button onClick={() => router.back()} style={{ marginBottom: '20px' }}>Go Back</button>
            <h1>Product Page</h1>
            <p>Welcome to the product page. Here you can find details about the product.</p>
            {product ? (
                <div style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '5px' }}>
                    <Image src={product.image} alt={product.title} width={100} height={100} />
                    <h2>{product.title}</h2>
                    <p>{product.description}</p>
                    <p>Price: ${product.price}</p>
                    <p>Rating: {product.rating.rate} ({product.rating.count} reviews)</p>
                </div>
            ) : (
                <p>Loading product details...</p>
            )}
        </div>
    )
}

export default ProductPage;