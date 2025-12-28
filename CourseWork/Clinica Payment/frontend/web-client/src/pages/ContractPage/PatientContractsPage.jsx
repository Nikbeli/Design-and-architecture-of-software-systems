import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../helper/axios_helper.js';
import useAuth from '../../helper/Hooks/useAuth.js';
import './PatientContractsPage.css';

function PatientContractsPage() {
    const { user } = useAuth(); // получаем текущего авторизованного пользователя
    const userId = user?.id;    // или userId из токена

    const [contracts, setContracts] = useState([]);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [doctorName, setDoctorName] = useState('');
    const [employeeName, setEmployeeName] = useState('');
    const [selectedContract, setSelectedContract] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const navigate = useNavigate();

    const fetchContracts = async () => {
        if (!userId) return; // если пользователь не авторизован - ничего не делаем
        try {
            const response = await api.get('/contracts', {
                params: { userId, search, page, size: 5 },
            });
            setContracts(response.data.content);
            setTotalPages(response.data.totalPages);
        } catch (err) {
            console.error('Ошибка при получении договоров', err);
        }
    };

    const fetchUserById = async (userId, setName) => {
        try {
            const response = await api.get(`/users/${userId}`);
            setName(response.data.fullName);
        } catch (err) {
            console.error(`Ошибка при получении пользователя с id=${userId}`, err);
            setName('Не найден');
        }
    };

    const fetchContractDetails = async (contractId) => {
        try {
            const response = await api.get(`/contract/${contractId}`);
            const contract = response.data;
            setSelectedContract(contract);
            setShowModal(true);

            if (contract.doctor) {
                fetchUserById(contract.doctor, setDoctorName);
            } else {
                setDoctorName('');
            }

            if (contract.employee) {
                fetchUserById(contract.employee, setEmployeeName);
            } else {
                setEmployeeName('');
            }
        } catch (err) {
            console.error('Ошибка при получении деталей договора', err);
            alert('Не удалось загрузить детали договора');
        }
    };

    useEffect(() => {
        fetchContracts();
    }, [userId, search, page]);

    const handleDelete = async (contractId) => {
        if (window.confirm('Вы уверены, что хотите удалить договор?')) {
            try {
                await api.delete(`/contract/${contractId}`);
                alert('Договор удалён');
                fetchContracts();
            } catch (err) {
                console.error('Ошибка при удалении договора', err);
                alert('Ошибка при удалении договора');
            }
        }
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedContract(null);
        setDoctorName('');
        setEmployeeName('');
    };

    if (!userId) {
        return <div>Пожалуйста, войдите в систему, чтобы просмотреть договоры.</div>;
    }

    const translateStatus = (status) => {
        switch(status) {
            case 'Rejected': return 'Отклонён';
            case 'Accept': return 'Принят';
            case 'Pending': return 'В обработке';
            default: return status;
        }
    };

    return (
        <div className="patient-contracts-page">
            <h2>Ваши договоры</h2>

            <input
                type="text"
                placeholder="Поиск по статусу"
                value={search}
                onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(0);
                }}
            />

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Статус</th>
                        <th>Дата создания</th>
                        <th>Сумма</th>
                        <th>Подробно</th>
                        <th>Оплатить</th>
                    </tr>
                </thead>
                <tbody>
                    {contracts.map((contract) => (
                        <tr key={contract.id}>
                            <td>{contract.id}</td>
                            <td>{translateStatus(contract.status)}</td>
                            <td>{new Date(contract.createdAt).toLocaleDateString()}</td>
                            <td>{contract.totalAmount}</td>
                            <td>
                                <button onClick={() => fetchContractDetails(contract.id)}>Подробно</button>
                            </td>
                            <td>
                                <button onClick={() => navigate(`/create-payment/${contract.id}`)}>Оплатить</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="pagination">
                <button disabled={page === 0} onClick={() => setPage(prev => prev - 1)}>Назад</button>
                {[...Array(totalPages)].map((_, i) => {
                    if (
                        i === 0 ||
                        i === totalPages - 1 ||
                        (i >= page - 1 && i <= page + 1)
                    ) {
                        return (
                            <button
                                key={i}
                                className={i === page ? 'active-page' : ''}
                                onClick={() => setPage(i)}
                            >
                                {i + 1}
                            </button>
                        );
                    }
                    if (
                        (i === 1 && page > 3) ||
                        (i === totalPages - 2 && page < totalPages - 4)
                    ) {
                        return <span key={i} className="dots">...</span>;
                    }
                    return null;
                })}
                <button disabled={page + 1 >= totalPages} onClick={() => setPage(prev => prev + 1)}>Далее</button>
            </div>
            <span>Страница {page + 1} из {totalPages}</span>

            {showModal && selectedContract && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <h3>Договор #{selectedContract.id}</h3>
                        <p><strong>Статус:</strong> {translateStatus(selectedContract.status)}</p>
                        <p><strong>Дата создания:</strong> {new Date(selectedContract.createdAt).toLocaleDateString()}</p>
                        <p><strong>Сумма:</strong> {selectedContract.totalAmount}</p>
                        <p><strong>Работник:</strong> {employeeName || 'Не указан'}</p>
                        <p><strong>Врач:</strong> {doctorName || 'Не указан'}</p>

                        <h4>Услуги:</h4>
                        {selectedContract.medicalServices && selectedContract.medicalServices.length > 0 ? (
                            <ul>
                                {selectedContract.medicalServices.map(service => (
                                    <li key={service.id}>
                                        {service.name} — Цена: {service.price}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p>Услуги отсутствуют</p>
                        )}

                        <button onClick={closeModal}>Закрыть</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default PatientContractsPage;
