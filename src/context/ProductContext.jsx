import React, { createContext, useState, useEffect, useContext } from 'react';
import { v4 as uuidv4 } from 'uuid';

const ProductContext = createContext();

const INITIAL_PRODUCTS = [
    {
        id: '1',
        title: 'Minimalist Lounge Chair',
        price: 450,
        category: 'Furniture',
        image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=1000',
        description: 'A sleek, comfortable lounge chair designed for modern living spaces. Crafted with premium oak and breathable fabric.'
    },
    {
        id: '2',
        title: 'Ceramic Vase Set',
        price: 85,
        category: 'Decor',
        image: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&q=80&w=1000',
        description: 'Handcrafted ceramic vases with a matte finish. Perfect for displaying dried flowers or as standalone pieces.'
    },
    {
        id: '3',
        title: 'Oak Coffee Table',
        price: 320,
        category: 'Furniture',
        image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&q=80&w=1000',
        description: 'Solid oak coffee table with a timeless design. Features a spacious surface and sturdy legs.'
    },
    {
        id: '4',
        title: 'Linen Throw Pillow',
        price: 45,
        category: 'Soft Goods',
        image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e6?auto=format&fit=crop&q=80&w=1000',
        description: 'Soft, organic linen throw pillow. Adds texture and comfort to any sofa or bed.'
    }
];

export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState(() => {
        const savedProducts = localStorage.getItem('compattoProducts');
        return savedProducts ? JSON.parse(savedProducts) : INITIAL_PRODUCTS;
    });

    useEffect(() => {
        localStorage.setItem('compattoProducts', JSON.stringify(products));
    }, [products]);

    const addProduct = (product) => {
        const newProduct = { ...product, id: uuidv4() };
        setProducts([...products, newProduct]);
    };

    const updateProduct = (id, updatedProduct) => {
        setProducts(products.map(p => p.id === id ? { ...updatedProduct, id } : p));
    };

    const deleteProduct = (id) => {
        setProducts(products.filter(p => p.id !== id));
    };

    return (
        <ProductContext.Provider value={{ products, addProduct, updateProduct, deleteProduct }}>
            {children}
        </ProductContext.Provider>
    );
};

export const useProducts = () => {
    const context = useContext(ProductContext);
    if (!context) {
        throw new Error('useProducts must be used within a ProductProvider');
    }
    return context;
};
