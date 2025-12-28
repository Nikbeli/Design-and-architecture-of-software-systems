import React from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'

import './index.css'
import App from './App.jsx'
import { Outlet } from 'react-router-dom'

import WelcomePage from './pages/WelcomePage.jsx';
import MainPage from './pages/MainPage.jsx';
import CatalogPage from './pages/CatalogPage.jsx'
import LoginPage from './pages/AuthenticationPage/LoginPage.jsx'
import ErrorPage from './pages/ErrorPage.jsx';
import OtpPage from './pages/AuthenticationPage/OtpPage.jsx';
import PrivateRoute from './pages/PrivatePoute.jsx'
import MedicalServiceList from './pages/MedicalServicePage/MedicalServiceList.jsx'
import MedicalServiceCreatePage from './pages/MedicalServicePage/CreateMedicalServicePage.jsx'

import { AuthProvider, AuthContext } from './context/AuthContext.jsx';
import UserListPage from './pages/UserPage/UserListPage.jsx'
import PatientListPage from './pages/UserPage/PatientPage/PatientListPage.jsx'
import EmployeeListPage from './pages/UserPage/EmployeePage/EmployeeListPage.jsx'
import ForgotPasswordPage from './pages/AuthenticationPage/ForgotPasswordPage.jsx'
import ResetPasswordPage from './pages/AuthenticationPage/ResetPasswordPage.jsx'
import OtpModal from './pages/AuthenticationPage/Modal/OtpModal.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import UpdatePatientPage from './pages/UserPage/PatientPage/UpdatePatientPage.jsx'
import CreatePatientPage from './pages/UserPage/PatientPage/CreatePatientPage.jsx'
import CreateEmployeePage from './pages/UserPage/EmployeePage/CreateEmployeePage.jsx'
import UpdateEmployeePage from './pages/UserPage/EmployeePage/UpdateEmployeePage.jsx'
import UpdateMedicalServicePage from './pages/MedicalServicePage/UpdateMedicalServicePage.jsx'
import ContractListPage from './pages/ContractPage/ContractListPage.jsx'
import CreateContractPage from './pages/ContractPage/CreateContractPage.jsx'
import UpdateContractPage from './pages/ContractPage/UpdateContractPage.jsx'
import PatientContractsPage from './pages/ContractPage/PatientContractsPage.jsx'
import CreatePaymentPage from './pages/PaymentPage/CreatePaymentPage.jsx'
import CurrentPaymentListPage from './pages/PaymentPage/CurrentPaymentListPage.jsx'
import HistoryPaymentListPage from './pages/PaymentPage/HistotyPaymentListPage.jsx'
import ConfirmPaymentPage from './pages/PaymentPage/ConfirmPaymentPage.jsx'
import StatisticsPage from './pages/StatisticPage/StatisticsPage.jsx'
import FunnelChartPage from './pages/StatisticPage/FunnelChartPage.jsx'
import DoctorContractsPage from './pages/StatisticPage/DoctorContractsPage.jsx'


const publicroutes = [
  {
    index: true,
    path: '/',
    element: <WelcomePage />,
  },
  {
    path: '/main',
    element: <MainPage />,
    title: 'Главная',
  },
  {
    path: '/catalog',
    element: <CatalogPage />,
    title: 'Каталог',
  },
  {
    path: '/loginPage',
    element: <LoginPage />,
  },
  {
    path: '/otp',
    element: <OtpPage />,
  },
  {
    path: '/forgot-password',
    element: <ForgotPasswordPage />,
  },
  {
    element: <OtpModal />
  },
  {
    path: '/reset-password',
    element: <ResetPasswordPage />
  }
];

const privateRoutes = [
  {
    path: 'profile',
    element: <ProfilePage />
  },
  {
    path: 'patientcontracts',
    element: <PatientContractsPage />,
    roles: ['PATIENT'],
    title: 'Договора',
    category: 'Оформление услуги',
  },
  {
    path: 'create-payment/:contractId',
    element: <CreatePaymentPage />,
  },
  {
    path: 'current-payment/:userId',
    element: <CurrentPaymentListPage />,
    roles: ['PATIENT'],
    title: 'Текущие платежи',
    category: 'Оформление услуги',
  },
  {
    path: 'history-payment/:userId',
    element: <HistoryPaymentListPage />,
    roles: ['PATIENT'],
    title: 'История платежей',
    category: 'Оформление услуги',
  },
  {
    path: '/payment/:id/confirm',
    element: <ConfirmPaymentPage />,
    roles: ['PATIENT'],
  },
  {
    path: '/medicalservicelist',
    element: <MedicalServiceList />,
    title: 'Медицинские услуги',
    roles: ['ADMIN', 'EMPLOYEE'],
    category: 'Услуги',
  },
  {
    path: '/medicalservicelist/create',
    element: <MedicalServiceCreatePage />,
    roles: ['ADMIN', 'EMPLOYEE'],
  },
  {
    path: '/medicalservicelist/update/:id',
    element: <UpdateMedicalServicePage />,
    roles: ['ADMIN', 'EMPLOYEE'],
  },
  {
    path: '/users',
    element: <UserListPage />,
    title: 'Все пользователи',
    roles: ['ADMIN'],
    category: 'Пользователи',
  },
  {
    path: '/patients',
    element: <PatientListPage />,
    title: 'Все пациенты',
    roles: ['ADMIN', 'EMPLOYEE'],
    category: 'Пользователи',
  },
  {
    path: '/patient/create',
    element: <CreatePatientPage />,
    roles: ['ADMIN', 'EMPLOYEE'],
  },
  {
    path: '/patient/update/:id',
    element: <UpdatePatientPage />,
    roles: ['ADMIN', 'EMPLOYEE']
  },
  {
    path: '/employees',
    element: <EmployeeListPage />,
    title: 'Все медицинские сотрудники',
    roles: ['ADMIN'],
    category: 'Пользователи',
  },
  {
    path: '/employee/create',
    element: <CreateEmployeePage />,
    roles: ['ADMIN'],
  },
  {
    path: '/employee/update/:id',
    element: <UpdateEmployeePage />,
    roles: ['ADMIN'],
  },
  {
    path: '/contracts/:userId',
    element: <ContractListPage />,
    role: ['ADMIN', 'EMPLOYEE'],
  },
  {
    path: '/contract/create/:userId',
    element: <CreateContractPage />,
    roles: ['ADMIN', 'EMPLOYEE']
  },
  {
    path: 'contract/update/:contractId',
    element: <UpdateContractPage />,
    roles: ['ADMIN', 'EMPLOYEE']
  },
  {
    path: '/analysis',
    element: <StatisticsPage />,
    roles: ['ADMIN', 'EMPLOYEE'],
    title: 'Статистика',
    category: "Отчёты и статистика"
  },
  {
    path: '/analysis/funnel',
    element: <FunnelChartPage />,
    roles: ['ADMIN', 'EMPLOYEE'],
  },
  {
    path: '/analysis/doctor-by',
    element: <DoctorContractsPage />,
    roles: ['ADMIN', 'EMPLOYEE'],
    title: 'Статистика по докторам',
    category: "Отчёты и статистика"
  },
  // другие приватные страницы по ролям
];

const allRoutes = [...publicroutes, ...privateRoutes];

const router = createBrowserRouter([
  {
    path: '/',
    element: <App routes={allRoutes} />,
    errorElement: <ErrorPage />,
    children: [
      // публичные роуты:
      ...publicroutes,

      // приватные роуты:
      {
        element: (
            <PrivateRoute>
              <Outlet />
            </PrivateRoute>
        ),
        children: privateRoutes.map(route => ({
          ...route,
          element: (
            <PrivateRoute roles={route.roles}>
              {route.element}
            </PrivateRoute>
          )
        }))
      }
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
        <AuthProvider>
    <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>,
)
