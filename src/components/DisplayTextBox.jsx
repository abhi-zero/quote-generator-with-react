import React from "react";

function DisplayTextBox({ quote, author, errorMsg}) {

 function isError(){
   if(errorMsg){
    return errorMsg;
  }else{
    return (errorMsg = 'loading..')
  }
 }

  return (
    <div className="output w-90 h-60 bg-white rounded p-8 shadow-sm flex flex-col gap-2.5 ">
      <div className="output-quote h-35 overflow-y-scroll scroll pb-2.5 mx-1.5">
        <h1 className="text-black transition-all 300ms ease-in">
          {quote? quote : isError()}
        </h1>
      </div>
      <p className="text-gray-900 text-right text-sm">
        Author:  <span className="text-black">
          {author}
        </span>
        </p>
    </div>
  );
}

export default DisplayTextBox;
