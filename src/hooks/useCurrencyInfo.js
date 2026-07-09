import { useEffect , useState } from "react";

//custom hook design

function useCurrencyInfo(currency) {
    const [data , setData] = useState({})
    useEffect(() => {
        fetch(`https://latest.currency-api.pages.dev/v1/currencies/${currency.toLowerCase()}.json`)
        .then((res) => res.json())
        .then((res) => setData (res [currency.toLowerCase()])
        
     )
     } , [currency])
    
    return data;
}

export default useCurrencyInfo;