import { useEffect, useState } from "react";
import { generateText } from "ai";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
export default function Main(props)
{
  const client = createOpenRouter({
    apiKey: import.meta.env.VITE_OPENROUTER_TOKEN,
  });
  const[show , setShow] = useState(false) ;
  const[data ,setData] = useState([]);
  const[rep ,setReport] = useState("");
  useEffect( function(){
    if(props.tick.length>0)
    {
    const apiKey = import.meta.env.VITE_POLYGON_API_KEY;
    const fetches = props.tick.map(ticker=>fetch(`https://api.polygon.io/v2/aggs/ticker/${ticker}/range/1/day/${props.date.startDate}/${props.date.endDate}?apiKey=${apiKey}`)
    .then(response=> response.json())
    .then(data => ({ticker,data})))
    

    Promise.all(fetches)
      .then(results => {
        setData(results); 
        setShow(false);
      })
      .catch(error => {
        console.error(error);
        setShow(false);
      });
    }
    
  } , [props.tick] 
)

  function add(formData){
    props.setTickers(function(prevTicker) 
    {
      return prevTicker.includes(formData.get("ticker1").toUpperCase())?prevTicker:[...prevTicker, formData.get("ticker1").toUpperCase()]
    }
  ) ; 
  }

  async function report()
  {
    
    
      
        setShow(true);
    
        const reports = await Promise.all(
          data.map(async ({ ticker, data }) => {
            const prompt = `Given this historical daily data for ${ticker}:\n${JSON.stringify(
              data
            )}\nShould I invest in this stock? Respond with YES or NO and explain why.`;
      
            const { text } = await generateText({
              model: client("openai/gpt-4o"),
              prompt,
            });
      
            return { ticker, strategy: text };
          })
        );
        const fullReport = reports
        .map(r => `📈 ${r.ticker}\n${r.strategy}`)
        .join("\n\n");
    
        setReport(fullReport); 
        
  }
    
      
  
  

  return (show==false?<div className="main">
    
    <p className="p1">Add up to 3 stock tickers below to get a super accurate stock predictions report👇</p>
    <div className="form-section">
    <form action={add}>
      <input type="text" name="ticker1" placeholder="Stock Ticker 1"></input>
      <button type="submit">+</button>
    </form>
    </div>
    {props.tick.length === 0 ?<p>your tickers will appear here</p>:
    <p>{props.tick.join(", ")}</p>}
    <button onClick={report}>Generate Report</button>
    <p>Always correct 15% of the time!</p>

    
  </div>:<div><p>{rep}</p></div>)
}