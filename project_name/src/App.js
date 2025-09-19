
import './App.css';
import Diwata from './Diwata';
function App() {
  const name = "Mark";
  const sub1 = 79, sub2 = 80;
  const subname1 = "IT 104", subname2 = "IT Elective";
  return (
    <div className="App">
 <h1> Welcome Block 05</h1>
 <Diwata/>
 <p>Student Name : {name} </p>
 <Diwata/>
 <p> {subname1} : {sub1} </p>
 <p> {subname2} : {sub2} </p>
 <p> Average Score : {(sub1+sub2)/2}</p>
    </div>
  );
}

export default App;
