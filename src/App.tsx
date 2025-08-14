import { BrowserRouter } from 'react-router-dom'
import AppRoute from "./route/index";

const App:React.FC = () => {

  return(
    <BrowserRouter>
      <AppRoute/>
    </BrowserRouter>
  )
}
export default App