import React from 'react';
import { useFetch } from '../hooks/useFetch';

export default function Home() {
  const { data: storeInfo } = useFetch('http://localhost:4000/store_info');
  const store = storeInfo ? storeInfo[0] : { name: "Coffee R Us", description: "The go to store for your coffee needs" };

  return (
    <div className="hero">
      <h1>{store.name}</h1>
      <p>{store.description}</p>
    </div>
  );
}