import { Link } from 'react-router-dom'
import './MainPage.css'

const MainPage = () => {
  return (
    <div className="main-container">
      <h1 className="main-title">Главная страница клиники</h1>
      <p className="main-description">
        Мы предоставляем профессиональные медицинские услуги, включая:
      </p>
      <ul className="services-list">
        <li>✔️ Консультации терапевта и узких специалистов</li>
        <li>✔️ Лабораторная диагностика</li>
        <li>✔️ УЗИ, ЭКГ, функциональные обследования</li>
        <li>✔️ Программы годового наблюдения</li>
        <li>✔️ Вакцинация, профосмотры</li>
      </ul>
      <div className="main-buttons">
        <Link to="/catalog" className="btn btn-success">Каталог услуг</Link>
        <Link to="/loginPage" className="btn btn-outline-primary">Вход</Link>
      </div>
    </div>
  )
}

export default MainPage
