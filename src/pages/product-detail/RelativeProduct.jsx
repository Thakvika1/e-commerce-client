import React from 'react'
import { useGetCategoryByIdQuery } from '../../services/categoryApi'
import { Link } from 'react-router-dom'

const RelativeProduct = ({
  categoryId,
  // currProductId
}) => {
  const { data, isLoading } = useGetCategoryByIdQuery(categoryId)

  if (isLoading) return null

  // test
  // const productRelative = data.data.products.filter(
  //   (product) => product.category_id === categoryId
  // )

  const productRelative = data.data.products

  // const filterProduct = productRelative.filter(
  //   (item) => item.id !== currProductId
  // )

  // console.log(filterProduct)

  // console.log('category data : ', productRelative)

  return (
    <>
      <h1 className="text-[#0d141b] dark:text-white tracking-tight text-[32px] font-bold leading-tight pb-2">
        Relative Product
      </h1>
      <div className="grid grid-cols-4 gap-4">
        {productRelative.map((item) => (
          <Link
            key={item.id}
            className="aspect-square overflow-hidden rounded-lg border border-transparent hover:border-gray-300 dark:hover:border-gray-600 transition-colors"
            to={`/product/${item.id}`}
            replace={true}
          >
            <img
              alt="Thumbnail of headphones front view"
              className="h-full w-full object-cover opacity-70 hover:opacity-100 transition-opacity"
              src={
                // item.image ??
                'https://lh3.googleusercontent.com/aida-public/AB6AXuBvNxxHKFLxkd3JdgFjdf-Q-4pQTDGDZgDaB7oSbd0THB-LwxTXK-ITqguELc9PNOsKvoZqBZ8x5ja5vbmlOe58QmYSf0NNc8-j-Z0AAIbycZfc0_TFkr2ouYJn0xGDP2DqMKrsglxBTxPm1Rp28gYQsLjwnFD0YSuuidb6o1pV042E1DVG7h-BR19Mk-mDVTQ8YFt4tnizwO7s2aPZhxcMYRDresnhCpQFcnAiSzbf0lQARkdc6gjQpKwzombVWYUfIeRBCOaw5xo'
              }
            />
          </Link>
        ))}
      </div>
    </>
  )
}

export default RelativeProduct
