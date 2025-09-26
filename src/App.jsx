import { useEffect } from 'react';
import './App.css'
import { Header } from './components/Header/Header'
import { ProductsList } from './components/ProductsList/ProductsList'
import { useStorage } from './hooks/use-storage'

// const products = [
//   {
//     name: 'Костюм летний',
//     article: 1, 
//     supplier: 'Махмут', 
//     price: 1250, 
//     size: 46, 
//     color: 'Бирюзовый'
//   },
//   {
//     name: 'Костюм зимний',
//     article: 2, 
//     supplier: 'Джигит', 
//     price: 1250, 
//     size: 36, 
//     color: 'Бирюзовый'
//   },
//   {
//     name: 'Костюм осенний',
//     article: 3, 
//     supplier: 'Ищяк', 
//     price: 1250, 
//     size: 52, 
//     color: 'Бирюзовый'
//   },
//   {
//     name: 'Костюм весенний',
//     article: 4, 
//     supplier: 'Олег', 
//     price: 1250, 
//     size: 48, 
//     color: 'Бирюзовый'
//   },
//   {
//     name: 'Плащ',
//     article: 5, 
//     supplier: 'Джамшут', 
//     price: 1250, 
//     size: 46, 
//     color: 'Бирюзовый'
//   },
//   {
//     name: 'Плащ',
//     article: 6, 
//     supplier: 'Джамшут', 
//     price: 1250, 
//     size: 46, 
//     color: 'Бирюзовый'
//   },
//   {
//     name: 'Плащ',
//     article: 7, 
//     supplier: 'Джамшут', 
//     price: 1250, 
//     size: 46, 
//     color: 'Бирюзовый'
//   },
//   {
//     name: 'Плащ',
//     article: 8, 
//     supplier: 'Джамшут', 
//     price: 1250, 
//     size: 46, 
//     color: 'Бирюзовый'
//   },
//   {
//     name: 'Плащ',
//     article: 9, 
//     supplier: 'Джамшут', 
//     price: 1250, 
//     size: 46, 
//     color: 'Бирюзовый'
//   },
//   {
//     name: 'Плащ',
//     article: 10, 
//     supplier: 'Джамшут', 
//     price: 1250, 
//     size: 46, 
//     color: 'Бирюзовый'
//   },
// ]

function App() {
  const [products] = useStorage('Products');

  useEffect(() => {
    
  }, [products])

  return (
    <div className={'app'}>
      <Header />
      <ProductsList products={products}/>
    </div>
  )
}

export default App
