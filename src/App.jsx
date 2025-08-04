import DisplayTextBox from "./components/DisplayTextBox";
import Button from "./components/Button";
import BgIntractiveCircle from "./components/BgIntractiveCircle";
import useQuoteGenerate from "./hooks/useQuoteGenerate";

function App() {
  const { quote, error, fetchQuote } = useQuoteGenerate();

  return (
    <div>
      <BgIntractiveCircle />
      <div className="flex flex-col gap-5 z-10">
        <h1 className="text-white text-xl text-center">Random Quote Generator</h1>
        <p className="text-gray-500 text-sm text-center">
          Click the button to generate a random quote.
        </p>
        <DisplayTextBox
          quote={quote.quote}
          author={quote.author}
          errorMsg={error}
        />
        <Button children={"Generate Quote"} onClick={fetchQuote} />
      </div>
    </div>
  );
}

export default App;
