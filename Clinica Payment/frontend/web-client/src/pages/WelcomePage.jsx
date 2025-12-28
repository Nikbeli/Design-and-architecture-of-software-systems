import { Link } from 'react-router-dom'
import './WelcomePage.css'

const WelcomePage = () => {
  return (
    <div className="welcome-container">
      <div className="welcome-content">
        <h1 className="welcome-title">Добро пожаловать!</h1>
        <p className="welcome-description">
          Добро пожаловать в наше приложение. Начните работу с главной страницы.
        </p>
        <div className="welcome-buttons">
          <Link to="/main" className="btn-start">Перейти на главную</Link>
        </div>
      </div>
    </div>
  )
}

export default WelcomePage
