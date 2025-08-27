import {Routes,Route} from "react-router-dom"
import './App.css'
import Home from "./pages/home"
import Detail from "./pages/detail"
import Login from "./pages/login"
import Signup from "./pages/signup"
import Upload from "./pages/upload"
import First from "./pages/first"
import Mypage from "./pages/mypage"
import MyPosts from "./pages/myPosts"
import Edit from "./pages/edit";
import "./setupAxios"

function App() {

  return (
    <>
    <Routes>
      <Route path="/home" element={<Home/>}/>
      <Route path="/detail/:id" element={<Detail/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/upload" element={<Upload/>}/>
      <Route path="/" element={<First/>}/>
      <Route path="/myPage" element={<Mypage/>}/>
      <Route path="/myposts" element={<MyPosts/>}/>
      <Route path="/edit/:id" element={<Edit/>}/>
    </Routes>        
    </>
  )
}

export default App
