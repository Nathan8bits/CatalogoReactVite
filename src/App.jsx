import { useState } from 'react'
import './App.css'
import ItemVenda from './components/ItemVenda'
import data from './assets/data.json' // importa o JSON local

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="cards-container">

      {data.map((item, index) => (
        <ItemVenda
          key={index}
          title={item.title}
          img={item.img}
          desc={item.desc}
          oldPrice={item.oldPrice}
          newPrice={item.newPrice}
          link={item.link}
          whatsapp={item.whatsapp}
        />
      ))}
      </div>
    </>
  )
}

export default App
