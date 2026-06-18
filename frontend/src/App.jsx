import {Routes, Route} from "react-router-dom"
import PredictionForm from "./components/PredictionForm"
import Hero from "./components/Hero"
import ResultsPage from "./components/ResultsPage";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function App() {

  return (
   <Routes>
      <Route path="/" element={<Hero />}/>
      <Route path="/predict" element={<PredictionForm />}/>
      <Route path="/result" element={<ResultsPage />}/>
   </Routes>
  )
}
