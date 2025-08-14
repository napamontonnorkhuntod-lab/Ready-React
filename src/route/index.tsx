import { Routes,Route } from "react-router-dom";
import Index from '../pages/index'


const AppRoute = () => {

    return(
        <Routes>
            <Route path="/" element={<Index/>} />
        </Routes>
    )

}

export default AppRoute