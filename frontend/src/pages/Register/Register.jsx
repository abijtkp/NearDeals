import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../../features/auth/authSlice';
import './Register.css';
import api from '../../services/api';
import { useNavigate, Link } from 'react-router-dom';


function Register() {

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [errors, setErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        setErrors({});
        setSuccessMessage('');
        setIsSubmitting(true);

        try {
            const response = await api.post('register/', formData);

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

            navigate('/');

        } catch (error) {
            if (error.response?.data) {
            setErrors(error.response.data);
            } else {
            setErrors({
                general: 'Something went wrong. Please try again.'
            });
            }
        } finally {
            setIsSubmitting(false);
        }
    }


  return (
    <div className="register-page">
      <div className="register-container">
        <h2>Create an Account</h2>
        <p>Join NearDeals and start exploring great deals.</p>

        {successMessage && (
            <div className="success-message">
                {successMessage}
            </div>
            )}

            {errors.general && (
            <div className="error-message">
                {errors.general}
            </div>
        )}

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter your username"
            />

            {errors.username && (
                <span className="field-error">{errors.username[0]}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />

            {errors.email && (
                <span className="field-error">{errors.email[0]}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a password"
            />

            {errors.password && (
                <span className="field-error">
                    {errors.password[0]}
                </span>
            )}
          </div>

          <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Creating Account...' : 'Create Account'}
         </button>
        </form>

        <p className="register-login">
            Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;