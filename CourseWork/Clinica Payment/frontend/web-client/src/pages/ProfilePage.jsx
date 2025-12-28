import React, { useContext } from 'react';
import { Container, Card, Image, Button, Stack } from 'react-bootstrap';
import { AuthContext } from '../context/AuthContext';
import UserAvatar from '../assets/user.jpg';
import DoctorAvatar from '../assets/doctor.jpg';
import './ProfilePage.css';

const ProfilePage = () => {
    const { userInfo, logout } = useContext(AuthContext);

    if (!userInfo) {
        return (
            <Container className="mt-5 text-center">
                <p>Данные пользователя не найдены.</p>
            </Container>
        );
    }

    const isMedOrAdmin = ['EMPLOYEE', 'ADMIN'].includes(userInfo.role);
    const avatarSrc = isMedOrAdmin ? DoctorAvatar : UserAvatar;

    const Field = ({ label, value }) =>
        value ? (
            <p className="profile-field">
                <strong>{label}:</strong> {value}
            </p>
        ) : null;

    // Обработчик удаления профиля
    const handleDelete = () => {
        if (window.confirm('Вы уверены, что хотите удалить свой профиль? ' +
            'У вас нет соответствующих прав доступа. Обратитесь в наш медицинский центр')) {
        }
    };

    return (
        <Container className="profile-card shadow p-4 animate-fade-in position-relative mt-5">
            <div className="profile-header d-flex align-items-center mb-4">
                <Image
                    src={avatarSrc}
                    alt="Аватар пользователя"
                    roundedCircle
                    className="profile-avatar me-3"
                />
                <h2 className="profile-title mb-0">Профиль пользователя</h2>
            </div>

            <Field label="ФИО" value={userInfo.fullName} />
            <Field label="Роль" value={userInfo.role} />
            <Field label="Email" value={userInfo.email} />
            <Field label="Телефон" value={userInfo.phoneNumber} />
            <Field label="Пол" value={userInfo.gender} />
            <Field label="Дата рождения" value={userInfo.birthDate} />
            <Field label="Номер паспорта" value={userInfo.passportNumber} />
            <Field label="Дата паспорта" value={userInfo.passportDate} />
            <Field label="Город проживания" value={userInfo.residenceCity} />
            <Field label="Стаж работы" value={userInfo.workExperience} />
            <Field label="Должность" value={userInfo.medicalPosition} />

            {/* Верхний блок с кнопками */}
            <Stack direction="horizontal" gap={3} className="mb-3 justify-content-end">
                <Button variant="outline-danger" size="sm" onClick={handleDelete}>
                    Удалить профиль
                </Button>
                <Button variant="outline-secondary" size="sm" onClick={logout}>
                    Выйти
                </Button>
            </Stack>
        </Container>
    );
};

export default ProfilePage;
