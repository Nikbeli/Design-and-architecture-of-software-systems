// Пример хука useAuth (вам нужно использовать тот, что у вас реализован)
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext.jsx';

function useAuth() {
  const context = useContext(AuthContext);
  return {
    ...context,
    user: context.userInfo
  };
}

export default useAuth;