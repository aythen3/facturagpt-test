import { useContext, createContext } from 'react';
import { useSelector } from 'react-redux';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
const reduxUser = useSelector((state) => state.user?.user ?? null);
const loading = useSelector((state) => state.user?.loading ?? false);


let persisted = null;
try { persisted = JSON.parse(localStorage.getItem("user")); } catch {}

const user = reduxUser || persisted;

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};


export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}; 