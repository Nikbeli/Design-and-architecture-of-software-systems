import { Outlet } from 'react-router-dom'
import { Container } from 'react-bootstrap'
import './App.css'

import Header from './components/header/Header.jsx';
import Footer from './components/footer/Footer.jsx';

function App({ routes }) {
  return (
    <>
      <Header routes={routes} />
      <Container className="p-2" as="main" fluid>
        <Outlet />
      </Container>
      <Footer />
    </>
  )
}

export default App
