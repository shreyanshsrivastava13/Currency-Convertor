import { useState } from 'react'
import { InputBox } from './components'
import useCurrencyInfo from './hooks/useCurrencyInfo'
import './App.css'

function App() {
  const [amount, setAmount] = useState("")
  const [fromCurrency, setFromCurrency] = useState('usd')
  const [toCurrency, setToCurrency] = useState('inr')
  const [convertedAmount, setConvertedAmount] = useState("")

  const currencyInfo = useCurrencyInfo(fromCurrency)

  const options = Object.keys(currencyInfo)

  const swap = () => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }

  const convert = () => {
    if(!amount) return 
    setConvertedAmount(amount * currencyInfo[toCurrency]
  )
  }

  return (
    <div className="w-full h-screen flex justify-center items-center bg-cover bg-no-repeat bg-center"
    style={{backgroundImage: 
    `url("https://images.unsplash.com/photo-1607728285423-a94d41a4d2f6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fG1vbmV5JTIwYmFja2dyb3VuZHxlbnwwfHwwfHx8MA%3D%3D")`,
    

  }}
   >
    <div className='w-full'>
      <div className='w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30'>
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            convert()
          }}
        >
          <div className='w-full mb-1 '>
            <InputBox
              label='From'
              amount={amount}
              currencyOptions={options}
              onCurrencyChange={(currency) => setFromCurrency(currency)}
              selectCurrency={fromCurrency}
              onAmountChange={(amount) => setAmount(amount)}
              
            />
          </div>
          <div className='relative w-full h-0'>
            <button 
              type='button'
              className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md
               bg-blue-600 text-white px-2 py-0.5 text-center'
               onClick={swap}
            >
              Swap
            </button>
          </div>
          <div className='w-full mt-1 mb-4 '>
            <InputBox
              label="To"
              amount={convertedAmount}
              currencyOptions={options}
              onCurrencyChange={(currency) => setToCurrency(currency)}
              selectCurrency={toCurrency}
              amountDisable
            />
          </div>
          <button type='submit'
            className='w-full bg-blue-600 text-white px-4 py-3 rounded-lg'>
              Convert {fromCurrency.toUpperCase()} to {toCurrency.toUpperCase()}
          </button>
        </form>  
      </div>        
    </div>
  </div>

  )
}

export default App
