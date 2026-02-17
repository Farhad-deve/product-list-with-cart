import { useState } from 'react'
import Data from './data.json'

function App() {
  const [cart, setCart] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Function for adding items to the cart
  const addToCart = (product) => {
    // Look for the item in the cart
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      // If that exist, update the quantity only
      const updatedCart = cart.map(item =>
        item.id === product.id ?
          { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCart(updatedCart);
    } else {
      // If it is new, add it
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  // Function for decreasing the quantity in the cart
  const decreaseQuantity = (product) => {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem.quantity > 1) {
      const updatedCart = cart.map(item =>
        item.id === product.id ?
          { ...item, quantity: item.quantity - 1 }
          : item
      );
      setCart(updatedCart);
    } else {
      const updatedCart = cart.filter(item => item.id !== product.id);
      setCart(updatedCart);
    }
  }

  const totalItems = cart.reduce((total, item) => {
    return total + item.quantity
  }, 0);
  const totalPrice = cart.reduce((total, item) => {
    return total + (item.price * item.quantity)
  }, 0)

  // Function for removing items from the cart
  const removeFromCart = (idToRemove) => {
    const updatedCart = cart.filter(item => item.id !== idToRemove.id);
    setCart(updatedCart);
  }

  // Function for closing the modal after confirmation, and cleaning the cart
  const resetOrder = () => {
    setCart([]);
    setIsModalOpen(false);
    window.scrollTo(0, 0);
  }

  return (
    <>
      <div className='px-[clamp(1.2rem,6vw,5rem)] py-[clamp(2rem,5vw,4rem)] flex flex-col gap-[2rem] font-Red-Hat-Text bg-[#fcf9f7] lg:flex-row lg:gap-[3rem] lg:items-start'>
        <div className='flex flex-col gap-[2rem]'>
          <div>
            <h1 className='font-[700] text-[#260f08] text-[clamp(2rem,5vw,3rem)]'>Desserts</h1>
          </div>

          <div className='grid grid-cols-1 gap-[2rem] md:grid-cols-2 lg:grid-cols-3'>
            {/* Mapping the data */}
            {Data.map((item) => {
              const isInCart = cart.find(cartItem => cartItem.id === item.id)
              return (
                <div key={item.id}>
                  <div className='flex flex-col items-center'>
                    {/* Images of desserts */}
                    <picture>
                      <source srcSet={item.image.desktop} media='(min-width: 1440px)' />
                      <source srcSet={item.image.tablet} media='(min-width: 768px)' />

                      <img src={item.image.mobile} alt="Dessert" className={'rounded-[5px]' + (isInCart ? ' border-[3px] border-[#c73a0f]' : '')} />
                    </picture>

                    <div>
                      {isInCart ? (
                        <div className='flex items-center justify-between gap-[3rem] bg-[#c73a0f] py-[0.5rem] px-[1rem] rounded-[30px] cursor-pointer transition-all duration-300 ease -translate-y-[50%]'>
                          <button type='button' onClick={() => decreaseQuantity(item)} className='border-[1px] border-[#fff] rounded-[50%] w-[1.2rem] h-[1.2rem] flex items-center justify-center cursor-pointer transition-all duration-300 ease group hover:bg-[#fff]'>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="10" height="2" fill="none" viewBox="0 0 10 2">
                              <path fill="currentColor" className='text-[#fff] transition-all duration-300 ease group-hover:text-[#c73a0f]' d="M0 .375h10v1.25H0V.375Z" />
                            </svg>
                          </button>

                          <span className='text-[#fff] font-[500]'>{isInCart.quantity}</span>

                          <button type='button' onClick={() => addToCart(item)} className='border-[1px] border-[#fff] rounded-[50%] p-[0.2rem] flex items-center justify-center cursor-pointer transition-all duration-300 ease group hover:bg-[#fff]'>
                            <svg xmlns="http://www.w3.org/2000/svg"
                              width="10" height="10" fill="none" viewBox="0 0 10 10">
                              <path fill="currentColor" className='text-[#fff] transition-all duration-300 ease group-hover:text-[#c73a0f]' d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z" />
                            </svg>
                          </button>
                        </div>
                      ) : (
                        <button
                          type='button'
                          onClick={() => addToCart(item)}
                          className='flex items-center justify-between gap-[0.7rem] py-[0.5rem] px-[2rem] rounded-[30px] border-[2px] border-[#ad8985] cursor-pointer transition-all duration-300 ease -translate-y-[50%] bg-[#fff] font-[600] hover:text-[#c73a0f] hover:border-[#c73a0f]'>
                          <img src="assets/images/icon-add-to-cart.svg" alt="ICON" />
                          Add to Cart
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Informations about the dessert */}
                  <div>
                    <p className='text-[#ad8985] font-[500]'>{item.category}</p>
                    <h2 className='text-[#260f08] font-[600]'>{item.name}</h2>
                    <p className='text-[#c73a0f] font-[600]'>${item.price}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Cart */}
        <div className='flex flex-col gap-[1.5rem] bg-[#fff] px-[1rem] py-[1.5rem] rounded-[10px] lg:w-[35rem]'>
          <h1 className='text-[#c73a0f] font-[700] text-[clamp(1.5rem,3vw,2rem)]'>Your Cart ({totalItems})</h1>

          <div className='flex flex-col'>
            {cart.length === 0 ? (
              <div className='flex flex-col items-center'>
                <img src="assets/images/illustration-empty-cart.svg" alt="" />
                <p className='text-[#87635a] font-[600] text-[clamp(0.9rem,2vw,1rem)]'>Your added items will appear here</p>
              </div>
            ) : (
              <div className='flex flex-col gap-[1rem]'>
                {/* Map the items in the cart */}
                {cart.map((item) => {
                  return (
                    <div key={item.id} className='flex items-center justify-between border-b-[1px] border-[#f4edeb]'>

                      <div className='flex flex-col py-[0.5rem]'>
                        <h3 className='font-[600] text-[#260f08]'>{item.name}</h3>
                        <p className='flex items-center gap-[0.5rem]'>
                          <span className='text-[#c73a0f] font-[600]'>{item.quantity}x</span>
                          <span className='text-[#ad8985] font-[500]'>@ ${item.price}</span>
                          <span className='text-[#87635a] font-[600]'>${item.price * item.quantity}</span>
                        </p>
                      </div>

                      <button
                        type='button'
                        className='border-[2px] border-[#ad8985] p-[3px] rounded-[50%] flex items-center justify-center cursor-pointer transition-all duration-300 ease group hover:border-[#260f08]'
                        onClick={() => removeFromCart(item)}>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="10" height="10" fill="currentColor" viewBox="0 0 10 10">
                          <path fill="currentColor" className='text-[#CAAFA7] transition-all duration-300 ease group-hover:text-[#260f08]' d="M8.375 9.375 5 6 1.625 9.375l-1-1L4 5 .625 1.625l1-1L5 4 8.375.625l1 1L6 5l3.375 3.375-1 1Z" />
                        </svg>
                      </button>

                    </div>
                  )
                })}

                <h2 className='flex justify-between items-center'>
                  <span className='font-[500] text-[#87635a]'>Order Total</span>
                  <span className='font-[700] text-[#260f08] text-[clamp(1.5rem,3vw,2rem)]'>${totalPrice}</span>
                </h2>

                <div className='bg-[#fcf9f7] flex items-center px-[0.7rem] py-[1rem] gap-[0.5rem] rounded-[5px]'>
                  <img src="assets/images/icon-carbon-neutral.svg" alt="ICON" />
                  <p className='text-[clamp(0.8rem,2.5vw,1rem)]'>This is a <span className='font-[600]'>carbon-neutral</span> delivery</p>
                </div>

                <button type='button' onClick={() => setIsModalOpen(true)} className='bg-[#c73a0f] text-[#fff] font-[500] py-[0.7rem] rounded-[30px] cursor-pointer transition-all duration-300 ease hover:bg-[#8e2a0b]'>
                  Confirm Order
                </button>
              </div>
            )}
          </div>

          {/* Modal */}
          <div onClick={() => setIsModalOpen(false)} className={'fixed inset-[0] w-[100%] h-[100%] bg-black/50 py-[2rem] lg:flex lg:items-center lg:justify-center transition-all duration-300 ease' + (isModalOpen ? 'pointer-events-auto opacity-[1]' : ' opacity-[0] pointer-events-none')}>
            <div onClick={(e) => e.stopPropagation()} className='bg-[#fff] h-[85%] w-[100%] absolute bottom-[0] py-[2rem] px-[1rem] rounded-tl-[10px] rounded-tr-[10px] flex flex-col gap-[2rem] lg:max-w-[30rem] lg:relative lg:h-[auto]'>
              <div className='flex flex-col gap-[1.5rem] items-start'>
                <img src="assets/images/icon-order-confirmed.svg" alt="ICON" />
                <div className='flex flex-col gap-[0.5rem]'>
                  <h1 className='text-[clamp(2.2rem,3.5vw,3rem)] font-[700] leading-tight'>Order Confirmed</h1>
                  <p className='text-[#ad8985] font-[500]'>We hope you enjoy your food!</p>
                </div>
              </div>

              <div className='bg-[#fcf9f7] overflow-y-auto p-[1rem] rounded-[5px] flex flex-col gap-[0.5rem] lg:max-h-[15rem]'>
                {cart.map((item) => {
                  return (
                    <div key={item.id} className='flex items-center justify-between py-[0.5rem] border-b-[1px] border-[#f4edeb]'>
                      <div className='flex items-center gap-[0.5rem]'>
                        <img src={item.image.thumbnail} alt="Image Product" className='w-[4rem] rounded-[5px]' />
                        <div>
                          <h2 className='text-[#260f08] font-[600] text-[clamp(0.9rem,2vw,1rem)] leading-tight'>{item.name}</h2>
                          <p className='flex items-center gap-[0.5rem]'>
                            <span className='text-[#c73a0f] font-[600]'>{item.quantity}x</span>
                            <span className='text-[#ad8985] font-[500]'>@ ${item.price}</span>
                          </p>
                        </div>
                      </div>

                      <div>
                        <h2 className='text-[#260f08] font-[600]'>${item.price * item.quantity}</h2>
                      </div>
                    </div>
                  )
                })}

                <div className='flex items-center justify-between pt-[0.5rem]'>
                  <p className='text-[#260f08] font-[500]'>Order Total</p>
                  <h1 className='text-[#260f08] font-[700] text-[clamp(1.5rem,3vw,2rem)]'>${totalPrice}</h1>
                </div>
              </div>

              <button type='button' onClick={resetOrder} className='bg-[#c73a0f] text-[#fff] py-[0.7rem] rounded-[30px] font-[500] cursor-pointer transition-all duration-300 ease hover:bg-[#8e2a0b]'>
                Start New Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
