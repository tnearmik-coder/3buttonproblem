import { useState } from "react"

export default function App(){
  const [products, setProducts] = useState([
    {id:101, title: "Philosophy", price:28, picture:"https://m.media-amazon.com/images/I/91AiNeHUoNL._UF1000,1000_QL80_.jpg"},
    {id:102, title: "Science", price:29, picture:"https://m.media-amazon.com/images/I/71egR+xVYGL._UF1000,1000_QL80_.jpg"},
    {id:103, title: "Physics", price:28, picture:"https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1569197039l/51380777.jpg"},
    {id:104, title: "Anthropology", price:27, picture:"https://images.penguinrandomhouse.com/cover/9780593966815"},
    {id:105, title: "Architecture", price:30, picture:"https://www.books4people.co.uk/cdn/shop/files/81xRtJGQlYL.jpg?v=1705358231"},
    {id:106, title: "Poetry", price:40.5, picture:"https://whs.dmmserver.com/media/640/97802415/9780241566237.jpg"},
    {id:107, title: "Shakespeare", price:26, picture:"https://shop.rsc.org.uk/cdn/shop/products/Bertram_Books_Shakespeare_Book_Big_Ideas_Simply_Explained_HB_1.jpg?v=1585247946"},
    {id:108, title: "Business", price:30, picture:"https://images-eu.bookshop.org/images/9781409341260.jpg?height=250&v=v4-ccadba2de5ac6909b41c0a27cf01e6bd"}
  ])

  const [basket, setBasket] = useState([])
  const [sortConfig, setSortConfig] = useState({key: null, direction: "asc"})

  const moveToCart = product => {
    const found = basket.find(item => item.id === product.id) 
    if( !found ){
      setBasket([...basket, {...product, quantity: 1}])
    } else {
      setBasket(basket.map(item => 
        item.id === product.id ? {...item, quantity: item.quantity + 1} : item
      ))
    }
  }

  const increaseQty = (id) => {
    setBasket(basket.map(item =>
      item.id === id ? {...item, quantity: item.quantity + 1} : item
    ))
  }


  const decreaseQty = (id) => {
    setBasket(basket.map(item =>
      item.id === id ? {...item, quantity: Math.max(1, item.quantity - 1)} : item
    ))
  }

  
  const removeItem = (id) => {
    setBasket(basket.filter(item => item.id !== id))
  }

 
  const sortBy = (key) => {
    let direction = "asc"
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc"
    }
    setSortConfig({ key, direction })

    const sorted = [...basket].sort((a, b) => {
      const aVal = key === "subtotal" ? a.price * a.quantity : a[key]
      const bVal = key === "subtotal" ? b.price * b.quantity : b[key]
      if (aVal < bVal) return direction === "asc" ? -1 : 1
      if (aVal > bVal) return direction === "asc" ? 1 : -1
      return 0
    })
    setBasket(sorted)
  }

  return <div className="container">
        <h1 className="display-3"> Shopping Card </h1>
        <div className="row">
          <div className="col-md-8">
             <h2> Products </h2>
             <div className="row"> 
              {
                   products.map(product => <div key={product.id} className="col-md-4 my-2">
                   <img 
                      src={product.picture} 
                      style={{width:170, height:200}}  
                   />
                   <p> {product.title} </p> 
                   <p className="text-danger"> {product.price} USD </p>
                   <button onClick={moveToCart.bind(null, product)} className="btn btn-outline-danger">+</button>
                   </div> )
              }
            </div>
          </div>
           <div className="col-md-4">
             <h2> Basket </h2>
             <table className="table table-dark table-bordered">
               <thead>
                  <tr>
                    <th onClick={() => sortBy("title")} style={{cursor:"pointer"}}>product</th>
                    <th onClick={() => sortBy("price")} style={{cursor:"pointer"}}>price</th>
                    <th onClick={() => sortBy("quantity")} style={{cursor:"pointer"}}>quantity</th>
                    <th onClick={() => sortBy("subtotal")} style={{cursor:"pointer"}}>subtotal</th>
                    <th>actions</th>
                  </tr>
               </thead>
               <tbody>
                {
                  basket.map(item => {
                    return <tr key = {item.id}>
                         <td>{item.title}</td>
                         <td>{item.price}</td>
                         <td>x{item.quantity}</td>
                         <td>{item.price * item.quantity}USD</td>
                         <td>
                           <button 
                             onClick={() => increaseQty(item.id)} 
                             className="btn btn-outline-success btn-sm">+</button>
                           <button 
                             onClick={() => decreaseQty(item.id)} 
                             disabled={item.quantity < 2} 
                             className="btn btn-outline-warning btn-sm">-</button>
                           <button 
                             onClick={() => removeItem(item.id)} 
                             className="btn btn-outline-danger btn-sm">x</button>
                          </td>
                     </tr>
 } )
}
               </tbody>
             </table>
          </div>
        </div>
  </div>
}