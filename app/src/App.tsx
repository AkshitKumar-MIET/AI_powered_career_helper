import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import NavBar from "./components/NavBar"
import Footer from "./components/Footer"
import Login from "./pages/Login"
import Account from "./pages/Account"
import { useAppData } from "./context/AppContext"
import Loading from "./components/Loading"
import PublicRoutes from "./components/PublicRoutes"
import ProtectedRoutes from "./components/ProtectedRoutes"
import Analyse from "./pages/Analyse"
import JobMatcher from "./pages/JobMtcher"
import InterviewPrep from "./pages/InterviewPrep"
import BuildResume from "./pages/ResumeBuild"

const App = () => {
  const {loading} = useAppData()

  if(loading){
    return <Loading />
  }
  
  return (
    <BrowserRouter>
    <NavBar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route element={<PublicRoutes />}>
        <Route path="/login" element={<Login />} />
      </Route>
      <Route element={<ProtectedRoutes />}>
        <Route path="/account" element={<Account />} />
        <Route path="/analyse" element={<Analyse />} />
        <Route path="/jobmatcher" element={<JobMatcher />} />
        <Route path="/interviewprep" element={<InterviewPrep />} />
        <Route path="/resumebuilder" element={<BuildResume />} />
      </Route>
    </Routes>
    <Footer />
    </BrowserRouter>
  )
}

export default App