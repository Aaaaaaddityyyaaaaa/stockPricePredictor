import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";
import { useState } from "react";
import { dates } from "./utils/dates";

export default function App()
{

  const [tickers , setTickers] = useState([]);
  const date = dates ; 
  console.log(tickers)
  return (
    <main>
      <Header />
      <Main tick ={tickers} setTickers = {setTickers} date = {date}/>
      <Footer />
    </main>

  ) ; 
}