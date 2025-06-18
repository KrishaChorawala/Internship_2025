//mport {useState,useEffect } from 'react';
//import Input from './input.js';
import './App.css';
//import Button from './common.js';
import { BrowserRouter,Route,Routes } from 'react-router-dom';
import Login1 from './Login1.js';
import Registration1 from './Registration1.js';

  function App() 
  {
    //const[data,setdata]=useState();
 
    /*function Handlesubmit() 
    {
      console.log(data);
    }
   */
  return(
    <div className="App">
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Registration1/>}/>
      <Route path='/Login1' element={<Login1/>}/>
    </Routes>
    </BrowserRouter>
  {/*<form>
  <Input type="text" value={data?.name} name="name" placeholder="name" onChange={(e)=>setdata({...data,name:e.target.value}) }/><br></br>
  <Input type="text" value={data?.email} name="email" placeholder="email"onChange={(e)=>setdata({...data,email:e.target.value})}/><br></br>
  <Input type="number" value={data?.phoneno}  name="phoneno" placeholder="phoneno"onChange={(e)=>setdata({...data,phoneno:e.target.value})}/><br></br>
  <textarea name="address" rows={5} cols={10}onChange={(e)=>setdata({...data,address:e.target.value})}></textarea><br></br>
  
 <Button type="button" name="Submit" onClick={Handlesubmit} />

  </form>
 */}
 </div>
  );
}

export default App;
