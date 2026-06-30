import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Footer from './Footer'
import Header from './Header'
import Body from './Body'

function App() {

  // let [likes, setLikes] = useState(0)
  // let [dislikes, setDislikes] = useState(0)

  // return (
  //   <>
  //   <h1>Ratan sir class likes</h1>
  //   <p>Likes: {likes}</p>
  //   <p>Dislikes: {dislikes}</p>

  //   <button onClick={() => setLikes(likes + 1)}>Like</button>
  //   <button onClick={() => setDislikes(dislikes + 1)}>Dislike</button>
  //   </>
  // )

  //Task-1:
// Apples Count: 0 
// No Apples are left 
//    OR 
// Apples are Available   
  
// add-Apple  Remove-Apple Reset 
	
  // let [apples, setApples] = useState(0)

  // return (
  //   <>
  //   <h1>Apples Count: {apples}</h1>
  //   <p>{apples == 0 ? "No Apples are left" : "Apples are Available"}</p>

  //   <button onClick={() => setApples(apples + 1)}>Add Apple</button>
  //   <button onClick={() => setApples(apples - 1)} disabled={apples == 0}>
  //     Remove Apple
  //   </button>
  //   <button onClick={() => setApples(0)}>Reset</button>
  //   </>
  // );

  // Task: 
	// Cricket Score: 0 
	// +0  +1	+2	+3 +4 +5 +6 +7   W
	//  =======
	//  Overs 2   12-balls 
	//  =======
	//  Wickets   W  10-
	//  =======
	//  1 2 w 6 4 	0

  let [score, setScore] = useState(0)
  let [wickets, setWickets] = useState(0)
  let [balls, setBalls] = useState(0)
  let [overs, setOvers] = useState(0)
  let isMatchOver = overs == 2 || wickets == 10;

  function updateBalls() {
    if(isMatchOver) 
      return; 

    if(balls+1 == 6) {
      setOvers(overs + 1)
      setBalls(0)
      }else {
        setBalls(balls + 1)
      }

    }


  function handleScoreUpdate(runs) {
    if (isMatchOver) return;

    setScore(score + runs);
    updateBalls();
  }

  function handleWicket() {
    if(isMatchOver) return;

    setWickets(wickets + 1)
    updateBalls()
  }

  function resetScoreBoard(){
    setBalls(0);
    setOvers(0);
    setScore(0);
    setWickets(0);
  }

  return(
    <div className="container">
  <div className="heading">
    <span className="icon">🏏</span>
    <h1>Cricket Scoreboard</h1>
</div>

  <div className="score-card">
    <h2>{score}/{wickets}</h2>
    <p>Overs: {overs}.{balls}</p>

    {isMatchOver ? (<p className="status over"> 🔴 Match Over </p>):(<p className="status"> 🟢 Match in Progress </p>)}

    {isMatchOver && <h3 className="match-over">🏁 Match Over</h3>}
  </div>

  <div className="buttons">
    <button onClick={() => handleScoreUpdate(0)}>0</button>
    <button onClick={() => handleScoreUpdate(1)}>1</button>
    <button onClick={() => handleScoreUpdate(2)}>2</button>
    <button onClick={() => handleScoreUpdate(3)}>3</button>
    <button onClick={() => handleScoreUpdate(4)}>4</button>
    <button onClick={() => handleScoreUpdate(5)}>5</button>
    <button onClick={() => handleScoreUpdate(6)}>6</button>
    <button className="wicket-btn" onClick={handleWicket}>
      W
    </button> 
  </div>
  <div className="actions">
    <button className="reset-btn" onClick={resetScoreBoard}>
        🔄 Reset Match
    </button>
</div>
</div>
  );
}

export default App;
