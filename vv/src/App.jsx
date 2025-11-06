import { useState } from 'react'
import Mainpage from './page/mainpage'  
import Secondpage from './page/secondpage' 
import Thirdpage from './page/thirdpage' 
import Fourpage from './page/fourpage' 
import Fivepage from './page/fivepage' 

function App() {
  const [count, setCount] = useState(0) 
  return (
    <div>
      <Mainpage/>
      <Secondpage/>
      <Thirdpage/>
      <Fourpage/>
      <Fivepage/>
    </div>
  )  
}

export default App