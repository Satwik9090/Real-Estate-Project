import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  return isLoggedIn ? (
    <div>
      <h1>Login</h1>
    </div>
  ) : (
    <div>
      <h1>Sign In</h1>
    </div>
  );
};

export default Login;
