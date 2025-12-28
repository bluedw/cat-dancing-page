import { useState, useEffect } from 'react'
import catImage from '../assets/images/cat.svg'
import '../styles/animations.css'

function DancingCat() {
  const [isDancing, setIsDancing] = useState(false)

  const toggleDance = () => {
    setIsDancing(!isDancing)
  }

  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.key === ' ' || event.key === 'Spacebar') {
        event.preventDefault()
        toggleDance()
      }
    }

    window.addEventListener('keydown', handleKeyPress)

    return () => {
      window.removeEventListener('keydown', handleKeyPress)
    }
  }, [isDancing])

  return (
    <div className="dancing-cat-container">
      <div
        className={`cat-wrapper ${isDancing ? 'dancing' : ''}`}
        role="img"
        aria-label={isDancing ? '춤추고 있는 고양이' : '정지해 있는 고양이'}
      >
        <img src={catImage} alt="Dancing Cat" className="cat-image" />
      </div>
      <button
        className="dance-button"
        onClick={toggleDance}
        aria-pressed={isDancing}
        aria-label={isDancing ? '고양이 춤 멈추기' : '고양이 춤 시작하기'}
      >
        {isDancing ? '🛑 멈추기' : '💃 춤추기 시작!'}
      </button>
      <p className="hint-text">
        스페이스바를 눌러도 제어할 수 있어요!
      </p>
    </div>
  )
}

export default DancingCat
