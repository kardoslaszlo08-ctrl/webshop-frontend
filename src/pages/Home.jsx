import React from 'react'
import { useState } from 'react'
import { getCategories } from '../utils'
import { useEffect } from 'react'
import { CategoryCard } from '../components/CategoryCard'

export const Home = () => {
    const [categories, setCategories] = useState(null)

    useEffect(() => {
        getCategories().then(setCategories)
    }, [])
    
    categories && console.log(categories);
    
  return (
    <div className=' p-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
       {categories && categories.map(obj=>
            <CategoryCard key={obj.id} {...obj}/>
       )}

    </div>
  )
}

