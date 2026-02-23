import React, { useEffect, useState } from 'react'
import './ProductDetail.css'
import { useParams } from 'react-router-dom'
import {FaStar} from 'react-icons/fa'

const ProductDetail = () => {

    const {id} = useParams();
    const [product,setProduct] = useState(null);


    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
        .then(res=>res.json())
        .then(data=>setProduct(data));
    }, [id]);


    if(!product)
    {
        return <p>Loading...</p>
    }

  return (
    <div className='product-detail'>
      <div className="product-img">
        <img src={product.image} alt="image" />
      </div>

      <div className="product-info">
        <span className='category'>{product.category}</span>

        <h2>{product.title}</h2>

        <div className="rating">
            <FaStar/>
            <span>{product.rating.rate}</span>
        </div>

        <h3>${product.price}</h3>
        <p>{product.description}</p>

        <button>Add to Cart</button>
      </div>
    </div>
  )
}

export default ProductDetail
