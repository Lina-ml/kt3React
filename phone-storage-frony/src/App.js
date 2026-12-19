
import './App.css';
import Profile from './Components/Profile/Profile.js';
import Register from './Components/Register/Register.js';
import Auth from './Components/Auth/Auth.js';

function App() {
  return (
    <div className="App">
     <Register/>
     <Profile/>
  <Auth/>
    </div>
  );
}

export default App;
