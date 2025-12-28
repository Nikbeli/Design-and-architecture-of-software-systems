import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../../helper/axios_helper.js';
import './ContractListPage.css';

function ContractListPage() {
    const { userId } = useParams();
    const [contracts, setContracts] = useState([]);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [fullName, setFullName] = useState('');
    const [selectedContract, setSelectedContract] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const navigate = useNavigate();
    const [doctorName, setDoctorName] = useState('');
    const [employeeName, setEmployeeName] = useState('');

    const fetchContracts = async () => {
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

    const fetchUser = async () => {
        try {
            const response = await api.get(`/users/${userId}`);
            setFullName(response.data.fullName);
        } catch (err) {
            console.error('Ошибка при получении пользователя', err);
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
            console.log(response.data);

            // Если есть doctor и employee, загрузить их имена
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

    useEffect(() => {
        if (userId) {
            fetchUser();
        }
    }, [userId]);

    const handleDelete = async (contractId) => {
        if (window.confirm('Вы уверены, что хотите удалить договор?')) {
            try {
                await api.delete(`/contract/${contractId}`);
                alert('Договор успешно удалён');
                fetchContracts();
            } catch (err) {
                console.error('Ошибка при удалении договора', err);
                
                // Пробрасываем понятное сообщение об ошибке
                const errorMessage = err.response?.data?.message 
                    || err.message 
                    || 'Не удалось удалить договор. Попробуйте позже или обратитесь в поддержку.';
                
                //alert(`Ошибка: ${err}`);
                alert(`Не удалось удалить договор. Данный договор не является отклонённым`);
            }
        }
    };


    const closeModal = () => {
        setShowModal(false);
        setSelectedContract(null);
        setDoctorName('');
        setEmployeeName('');
    };

    const fetchContractExport = async (contractId) => {
  try {
    const response = await api.get(`/report/contracts/${contractId}/pdf`, {
      responseType: 'blob',  // Важно, чтобы получить бинарный файл
    });

    // Создаем URL из blob
    const url = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));

    // Создаем временную ссылку для скачивания
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `contract_${contractId}.pdf`); // имя файла при скачивании

    document.body.appendChild(link);
    link.click();

    // Убираем временную ссылку
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);

  } catch (error) {
    console.error('Ошибка при экспорте договора в PDF', error);
    alert('Не удалось скачать PDF-файл');
  }
};

const fetchMedicalAgreementExport = async (userId) => {
  try {
    const response = await api.get(`/report/medicalAgreement/${userId}/pdf`, {
      responseType: 'blob',
    });

    const url = window.URL.createObjectURL(new Blob([response.data], { type: 'application/pdf' }));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `medical_agreement_user_${userId}.pdf`);

    document.body.appendChild(link);
    link.click();
    link.parentNode.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Ошибка при экспорте мед. согласия', error);
    alert('Не удалось скачать медицинское согласие');
  }
};

    const translateStatus = (status) => {
        switch(status) {
            case 'Rejected': return 'Отклонён';
            case 'Accept': return 'Принят';
            case 'Pending': return 'В обработке';
            default: return status;
        }
    };

    return (
        <div className="contract-list-page">
            <h2>Договоры пользователя: {fullName || userId}</h2>

            <Link to={`/contract/create/${userId}`}>
                <button>Создать договор</button>
            </Link>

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
                        <th>Экспорт</th>
                        <th>Согласие</th>
                        <th>Оплатить</th>
                        <th>Обновить</th>
                        <th>Удалить</th>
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
                                <button onClick={() => fetchContractDetails(contract.id)}>Подробно</button>{' '}
                            </td>
                             <td>
                                <button onClick={() => fetchContractExport(contract.id)}>Экспорт</button>{' '}
                            </td>
                              <td>
                                <button onClick={() => fetchMedicalAgreementExport(userId)}>Согласие</button>{' '}
                            </td>
                             <td>
                                <button onClick={() => navigate(`/create-payment/${contract.id}`)}>Оплатить</button>
                            </td>
                            <td>
                                <button disabled={!contract.id} onClick={() => navigate(`/contract/update/${contract.id}`)}>Обновить</button>{' '}
                            </td>
                            <td>
                                <button onClick={() => handleDelete(contract.id)}>Удалить</button>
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

            {/* Модальное окно */}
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

export default ContractListPage;
