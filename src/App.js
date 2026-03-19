import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';


import {BrowserRouter as Router ,Routes,Route,Link} from 'react-router-dom';
import SignUp from './components/SignUp';
import SignIn from './components/SignIn';
import AddProducts from './components/AddProducts';
import GetProducts from './components/GetProducts';
import MpesaPayment from './components/MpesaPayment';

function App() {
  return (
        <Router>
    
    <div className="App">
      <header className="App-header">
      <h1 className='text-success'>MASSAGE AND RELAX</h1>
      
      </header>
      <div className='row'>
        <div className='col-md-12'>
          <nav className='navbar bg-light navbar-light navbar-expand-md bg-primary'>

           <a href="#" class="navbar-brand"><h1><b>MASSAGE AND RELAX</b></h1></a>

           <br />
              <div  class="collapse navbar-collapse"  id="navbarcollapse">

                 <div class="navbar-nav">
                   <Link to="/signup" className='btn btn-info text-dark m-3'>Sign Up </Link>
                  <Link to="/signin" className='btn btn-info text-dark m-3' >Sign In</Link>
                  <Link to="/getproducts" className='btn btn-info text-dark m-3'>Get Products</Link>
                  <Link to="/addproducts" className='btn btn-info text-dark m-3'>Add Products</Link>
                 </div>

            </div>
              
          </nav>
        </div>


      </div>
      <nav>

      </nav>

           <Routes>
        <Route path='/signup' element={<SignUp/>}></Route>
        <Route path='/signin' element={<SignIn/>}></Route>
        <Route path='/addproducts' element={<AddProducts/>}></Route>
        <Route path='/getproducts' element={<GetProducts/>}></Route>
        <Route path='/mpesa' element={<MpesaPayment/>}></Route>
        
      </Routes>

        
    </div>
  </Router>

  );
}

export default App;
