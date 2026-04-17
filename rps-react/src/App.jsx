import { useState, useEffect } from 'react'
import PlayerThrow from './components/PlayerThrow'
import ComputerThrow from './components/ComputerThrow'
import ResultDisplay from './components/ResultDisplay'
import ScoreBoard from './components/ScoreBoard'
import ResetButton from './components/ResetButton'
import styles from './App.module.css'

function App() {
  const [playerThrow, setPlayerThrow] = useState(null)
  const [computerThrow, setComputerThrow] = useState(null)
  const [result, setResult] = useState('')
  const [isShuffling, setIsShuffling] = useState(false)
  const [shuffleImage, setShuffleImage] = useState('question.png')
  const [scores, setScores] = useState({ win: 0, lose: 0, tie: 0 })

  const determineWinner = (player, computer) => {
    if (player === computer) {
      setResult('tie')
      setScores(prev => ({ ...prev, tie: prev.tie + 1 }))
    } else if (
      (player === 'rock' && computer === 'scissors') ||
      (player === 'paper' && computer === 'rock') ||
      (player === 'scissors' && computer === 'paper')
    ) {
      setResult('win')
      setScores(prev => ({ ...prev, win: prev.win + 1 }))
    } else {
      setResult('lose')
      setScores(prev => ({ ...prev, lose: prev.lose + 1 }))
    }
  }

  const handlePlayerSelect = (choice) => {
    if (isShuffling) return
    setPlayerThrow(choice)
    setIsShuffling(true)
    setResult('')
  }

  useEffect(() => {
    if (!isShuffling) return

    const throws = ['rock', 'paper', 'scissors']
    
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * 3)
      setShuffleImage(`${throws[randomIndex]}.png`)
    }, 500)

    const timeout = setTimeout(() => {
      clearInterval(interval)
      const randomIndex = Math.floor(Math.random() * 3)
      const finalThrow = throws[randomIndex]
      setComputerThrow(finalThrow)
      setShuffleImage(`${finalThrow}.png`)
      setIsShuffling(false)
      determineWinner(playerThrow, finalThrow)
    }, 3000)

    return () => {
      clearInterval(interval)
      clearTimeout(timeout)
    }
  }, [isShuffling])

  const handleReset = () => {
    setPlayerThrow(null)
    setComputerThrow(null)
    setResult('')
    setIsShuffling(false)
    setShuffleImage('question.png')
    setScores({ win: 0, lose: 0, tie: 0 })
  }

  return (
    <div className={styles.game}>
      <h1>Rock, Paper, Scissors</h1>
      
      <ScoreBoard scores={scores} />
      
      <div className={styles.gameArea}>
        <PlayerThrow 
          onSelect={handlePlayerSelect} 
          selected={playerThrow}
          disabled={isShuffling}
        />
        
        <ComputerThrow 
          image={shuffleImage}
          isShuffling={isShuffling}
        />
      </div>

      <ResultDisplay result={result} />
      
      <ResetButton onReset={handleReset} />
    </div>
  )
}

export default App