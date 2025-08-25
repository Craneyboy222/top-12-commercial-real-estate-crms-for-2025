import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { loginUser, selectAuthError, selectAuthLoading } from '../store/authSlice';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

interface LoginFormInputs {
  email: string;
  password: string;
}

const LoginPage: React.FC = () => {
  const dispatch = useDispatch();
  const { register, handleSubmit } = useForm<LoginFormInputs>();
  const loading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);

  const onSubmit = (data: LoginFormInputs) => {
    dispatch(loginUser(data));
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
          <input type="email" id="email" {...register('email', { required: true })} className="mt-1 block w-full border-gray-300 rounded-md" />
        </div>
        <div className="mb-4">
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
          <input type="password" id="password" {...register('password', { required: true })} className="mt-1 block w-full border-gray-300 rounded-md" />
        </div>
        {loading && <Spinner />}
        {error && <ErrorMessage message={error} />}
        <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginPage;