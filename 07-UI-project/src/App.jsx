
import Section1 from './components/section1/section1'
import Section2 from './components/section2/section2'

const App = () => {
  const users =[
    {
      img:' https://i.pinimg.com/736x/69/6e/45/696e45abca66b284ecd7293c2de8c46d.jpg',
      intro: ' ',
      tag:'Satisfide'
    },
    {
      img:' https://i.pinimg.com/736x/1e/21/a8/1e21a8f6765103fcda0ae47ee904cdd8.jpg',
      intro: ' ',
      tag:'Underserved'
    },
    {
      img:' https://i.pinimg.com/736x/ed/c4/24/edc4247e8f664b4b17cf8331af4b15a7.jpg',
      intro: ' ',
      tag:'Underbanked'
    },
  ]
  return (
    <div >
    <Section1 users={users}/>
    <Section2/>
    </div>
  )
}

export default App

