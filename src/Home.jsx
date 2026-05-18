import React from 'react';
import { useFetch } from './hooks/useFetch';

export default function Home() {
  const { data: storeInfo } = useFetch('http://localhost:4000/store_info');
  const store = storeInfo ? storeInfo[0] : { name: "Coffee with  Us", description: "Welcome to Our COFFFEE SHOP Bto purchase coffee visit shop page" };

  return (
    <div className="hero">
      <h1>{store.name}</h1>
      <p>{store.description}</p>
    </div>
  );
}