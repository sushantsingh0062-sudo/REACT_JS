import React from 'react'
import Card from './components/card'


const App = () => {
  return (
    <div className='parent'>
      
      <Card user='Parth' age={19} img='https://i.pinimg.com/736x/32/81/65/32816587536b4f700fbb25c5f4540477.jpg'/>
      <Card user='Sushant' age={20} img='https://i.pinimg.com/736x/67/37/f6/6737f6b61d6039fba30ca0740f0dc982.jpg'/>
      <Card user='massar' age={18} img='https://i.pinimg.com/736x/e8/85/c0/e885c091671353c127d29d2f48d9cd7e.jpg'/>
      <Card user='shivam' age ={20} img='https://i.pinimg.com/736x/57/d2/9c/57d29c00a806aecb09ab2b5a1b4d3c8b.jpg'/>  
      <Card user='saad' age={17} img='https://i.pinimg.com/736x/66/8c/9f/668c9fbf9126df371404a2fad2ee81c7.jpg'/>
       </div>
  )
}

export default App
