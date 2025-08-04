import { useState, useEffect, useRef, useCallback } from "react";

function useQuoteGenerate() {
  const [quote, setQuote] = useState({});
  const [error, setError] = useState(null);
  const didFetch = useRef(false);

  const fetchQuote = useCallback(() => {
    setQuote('Loading...')
    fetch("https://api.api-ninjas.com/v1/quotes",{
      headers: {
        "X-Api-Key": import.meta.env.VITE_API_KEY,
      },
    })
      .then((response) => {
        if (!response.ok) {          
          throw new Error("Failed to fetch Quote");
        }
        return response.json();
      })
      .then((data) => {
        setQuote(data[0])})
      .catch((error) => {
        setError(error.message);
      });
  },[])

  useEffect(() => {
      if(didFetch.current) return;
    didFetch.current = true;
    fetchQuote();
  }, [fetchQuote]);
  return {quote, error, fetchQuote};
}


export default useQuoteGenerate;