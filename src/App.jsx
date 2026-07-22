import "./App.css";
// import Todo from "./components/Todo";
// import TodoTitle from "./components/TodoTitle.jsx";
// import Popup from "./components/Popup.jsx";
// import { useState, useEffect } from "react";
// import Counter from "./components/counter";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home"
import About from "./pages/About.jsx"
import Contact from "./pages/Contact.jsx"
import Posts from "./pages/Posts.jsx"
import Nav from "./components/Nav.jsx"
import Users from "./pages/Users.jsx"

function App() {
  // return  <Counter/>
  // nothing after this is going to run bcoz we ha ve reurned this value..

  // const [popupOpen , setPopupOpen ] = useState(false);
  // // let program = false

  // function togglePopup (){
  //   setPopupOpen(true)
  //   console.log('parent notified')
  // }

  // function closePopup(){
  //   setPopupOpen(false)
  // }

  // useEffect (() => {
  //   console.log("only when component mounts")
  // } , [])

  // useEffect(() => {
  //   console.log(`when component mounts AND ${popupOpen} changes `)
  // } , [popupOpen])

  // useEffect(() => {
  //   console.log("on EVERY render")
  // })
  // the useefect is a fucntion which takes up to parameters, the first argument is thr callback gunction hwere u write all the events u want to operform and the second is list dependency array.

  return (
    //     <>

    //       <TodoTitle/>
    //       <div>
    //         <input type="text"  onChange ={(event) => {
    //           console.log(event.target.value)
    //         }}/>
    //         <button onClick ={() => setPopupOpe(true)}> ADD TO DO </button>
    //       </div>
    //        <Todo togglePopup={togglePopup} task = "learn react"
    //         description="code along and take notes"
    //         />
    //        <Todo togglePopup={togglePopup} task = "learn next js"
    //        description="7 hours everyday"
    //        />
    //        <Todo togglePopup={togglePopup}  task = "learn fastApi"
    //         description="code and notes"
    //         />
    //        <Todo togglePopup={togglePopup} task = "learn python"
    //         description="in 2 days"
    //         />
    //        { popupOpen && <Popup closePopup={closePopup} title="ARE U 100% SURE?" />  }
    //     </>

    <Router>
      <Nav/>
      <Routes>
        <Route path= "/" element ={<Home/>}></Route>
        <Route path= "/about" element ={<About />} />
        <Route path= "/contact" element ={<Contact /> }/>
        <Route path= "/posts" element ={<Posts /> }/>
        <Route path="/users/:id" element={<Users />} />
      </Routes>
      <div> </div>
    </Router>
  );
}

export default App;
