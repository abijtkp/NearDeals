import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';

import api from '../../services/api';
import { setCredentials } from '../../features/auth/authSlice';
import './Login.css';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  
 async function handleSubmit(event) {
    event.preventDefault();

    setErrorMessage('');
    setIsSubmitting(true);

    try {
        
        const response = await api.post('token/', {
        username,
        password,
        });

        const { access, refresh } = response.data;

        localStorage.setItem('access', access);


        const userResponse = await api.get('current-user/');

        dispatch(
        setCredentials({
            access,
            refresh,
            username: userResponse.data.username,
            userId: userResponse.data.id,
        })
        );

        navigate('/dashboard');

    } catch (error) {
        localStorage.removeItem('access');
        localStorage.removeItem('refresh');
        localStorage.removeItem('username');
        localStorage.removeItem('userId');

        setErrorMessage(
        error.response?.data
            ? 'Invalid username or password.'
            : 'Unable to connect to the server. Please try again.'
        );
    } finally {
        setIsSubmitting(false);
    }
    }


  return (
    <section className="login-page">
      <div className="login-container">
        <h1>Welcome Back</h1>
        <p>Login to your NearDeals account</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Enter your username"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          {errorMessage && (
            <p className="login-error">{errorMessage}</p>
          )}

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="login-register">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </section>
  );
}

export default Login;
