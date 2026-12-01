import React, { useContext } from 'react'
import { useNavigate } from 'react-router'
import { CartContext } from '../components/context/CartContext'

export const Cart = () => {
  const { cartItems, refreshCart } = useContext(CartContext)
  const navigate = useNavigate()

  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)

  const changeQuantity = async (productId, diff) => {
    try {
      await fetch(`http://localhost:8000/cart/${productId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: diff }),
      })
      refreshCart()
    } catch (err) {
      console.log(err)
    }
  }

  const removeItem = async (productId) => {
    try {
      await fetch(`http://localhost:8000/cart/${productId}`, { method: 'DELETE' })
      refreshCart()
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <section className="min-h-screen bg-gray-100 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center">
          <h1 className="text-2xl font-semibold text-gray-900">Your Cart</h1>
        </div>

        <div className="mx-auto mt-8 max-w-2xl md:mt-12">
          <div className="bg-white shadow">
            <div className="px-4 py-6 sm:px-8 sm:py-10">
              <div className="flow-root">
                <ul className="-my-8">
                  {cartItems.map(obj => (
                    <li
                      key={obj.id}
                      className="flex flex-col space-y-3 py-6 text-left sm:flex-row sm:space-x-5 sm:space-y-0"
                    >
                      <div className="shrink-0">
                        <img
                          className="h-24 w-24 max-w-full rounded-lg object-cover"
                          src={obj.thumbnail}
                          alt={obj.title}
                          onError={(e) => {
                            e.target.onerror = null
                            e.target.src = '/noImage.jpg'
                          }}
                        />
                      </div>

                      <div className="relative flex flex-1 flex-col justify-between">
                        <div className="sm:col-gap-5 sm:grid sm:grid-cols-2">
                          <div className="pr-8 sm:pr-5">
                            <p className="text-base font-semibold text-gray-900">{obj.title}</p>
                          </div>

                          <div className="mt-4 flex items-end justify-between sm:mt-0 sm:items-start sm:justify-end">
                            <p className="shrink-0 w-20 text-base font-semibold text-gray-900 sm:order-2 sm:ml-8 sm:text-right">
                              ${obj.price}
                            </p>

                            <div className="sm:order-1">
                              <div className="mx-auto flex h-8 items-stretch text-gray-600">
                                <button
                                  type="button"
                                  onClick={() => changeQuantity(obj.id, -1)}
                                  className="flex items-center justify-center rounded-l-md bg-gray-200 px-4 transition hover:bg-black hover:text-white"
                                >
                                  -
                                </button>
                                <div className="flex w-full items-center justify-center bg-gray-100 px-4 text-xs uppercase transition">
                                  {obj.quantity}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => changeQuantity(obj.id, 1)}
                                  className="flex items-center justify-center rounded-r-md bg-gray-200 px-4 transition hover:bg-black hover:text-white"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="absolute top-0 right-0 flex sm:bottom-0 sm:top-auto">
                          <button
                            type="button"
                            onClick={() => removeItem(obj.id)}
                            className="flex rounded p-2 text-center text-gray-500 transition-all duration-200 ease-in-out focus:shadow hover:text-gray-900"
                          >
                            ❌
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <p className="text-sm font-medium text-gray-900">Total</p>
                <p className="text-2xl font-semibold text-gray-900">
                  <span className="text-xs font-normal text-gray-400">USD</span> {total.toFixed(2)}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border-2 border-gray-900 bg-white px-6 py-3 text-base font-semibold text-gray-900 transition-all duration-200 ease-in-out hover:bg-gray-900 hover:text-white focus:shadow"
                >
                  <span aria-hidden="true">←</span> Vásárlás folytatása
                </button>

                <button
                  type="button"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-gray-900 px-6 py-3 text-base font-semibold text-white transition-all duration-200 ease-in-out hover:bg-gray-700 focus:shadow"
                >
                  Megrendelés <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}