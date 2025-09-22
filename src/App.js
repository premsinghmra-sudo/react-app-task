//import logo from './logo.svg';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './component/layout/Layout';
import './App.css';
import './custom.css';
import Home from './pages/Home';
import Counters from './pages/Counters';
import Todo from './pages/Todo';
import TextForm from './pages/TextForm';

function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
       
       <Route path='/' element={<Layout/>}>
        <Route index element={<Home />}></Route>
        <Route path='/counters' element={<Counters />}></Route>
        <Route path='/todo' element={<Todo />}></Route>
        <Route path='/textform' element={<TextForm tittle="Enter the text to analyze below"/>}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
