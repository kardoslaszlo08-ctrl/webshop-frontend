import { useParams } from 'react-router'
import { getProducts, getSearchedProducts} from '../utils'
import { useState } from 'react'
import { useEffect } from 'react'
import { ProductCard } from '../components/ProductCard'
import { SearchForm } from '../components/SearchForm'


export const Products = () => {
  const { categId } = useParams()
  const [products, setProducts] = useState(null)
  const [searchedText, setSearchedText] = useState('')
  const [message, setMessage] = useState('')
  console.log(searchedText)

// categId && console.log(categId);
console.log(message);

  

    useEffect(() => {
      if(categId)  getProducts(categId).then(setProducts)
        else getProducts().then(setProducts)
    }, [categId])

    //products && console.log(products);

    const handleSearch=async ()=>{
  setProducts(null)
  setMessage(null)
      getSearchedProducts(searchedText).then(data=>{
        setProducts(data)
        if(data && data.length==0) setMessage('Nincs találat')
          else setMessage(null)
      })
    }
    const handleClearSearch=()=>{
      setSearchedText('')
      setMessage('')
      getProducts().then(setProducts)
    }

  return (
    <div>
        {products && products[0] && categId &&
          <h1 className="text-center mb-6">
             <span className="text-xl  uppercase font-bold">{products[0].categ_name} </span>
             <span>kategória termékei</span> 
          </h1>
        }
        {products && !categId &&
        <>
        <h1 className='text-center my-4'>Összes termék</h1>
        <SearchForm {...{searchedText,setSearchedText,handleSearch,handleClearSearch}}/>
        </>
        }
        {message && <p className='text-center text-error'>{message}</p>}

        <div className='flex flex-wrap gap-4 justify-center'>
        {products && products.map(obj=>
          <ProductCard key={obj.id} {...obj} filtered={categId? true:false}/>
        )}
        </div>
    </div>
  )
}