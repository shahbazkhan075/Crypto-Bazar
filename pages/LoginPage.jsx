import React, { useEffect, useState } from 'react';
import { Mail, Lock } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import FormInput from '../components/FormInput';
import Button from '../components/Button';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../features/auth/authSlice';
import { toast } from 'react-toastify';

const Login = () => {

    const { user, isLoading, isError, isSuccess, message } = useSelector(state => state.auth)


    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    })


    const handleChange = (e) => {
        e.preventDefault()
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        dispatch(loginUser(formData))
    }


    useEffect(() => {

        if (user) {
            navigate("/")
        }

        if (isError && message) {
            toast.error(message)
        }

    }, [user, isError, message])

    if (isLoading) {
        return (
            <h1 className="my-20 text-center text-4xl text-gray-400 uppercase">Loading...</h1>
        )
    }



    return (
        <AuthLayout
            title="Welcome Back"
            subtitle="Enter your credentials to access your account"
        >
            <form className="space-y-6" onSubmit={handleSubmit}>
                <FormInput
                    handleChange={handleChange}
                    id="email"
                    label="Email Address"
                    type="email"
                    placeholder="name@example.com"
                    autoComplete="email"
                    icon={<Mail className="h-5 w-5 text-gray-500" />}
                />

                <FormInput
                    handleChange={handleChange}
                    id="password"
                    label="Password"
                    type="password"
                    placeholder="••••••••"
                    autoComplete="current-password"
                    icon={<Lock className="h-5 w-5 text-gray-500" />}
                />

                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <input
                            id="remember-me"
                            name="remember-me"
                            type="checkbox"
                            className="h-4 w-4 text-indigo-600 bg-gray-900 border-gray-700 rounded focus:ring-indigo-500 focus:ring-offset-gray-900"
                        />
                        <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-400">
                            Remember me
                        </label>
                    </div>

                    <div className="text-sm">
                        <a href="#" className="font-medium text-indigo-400 hover:text-indigo-300 transition">
                            Forgot password?
                        </a>
                    </div>
                </div>

                <Button type="submit" fullWidth>
                    Sign In
                </Button>




                <p className="mt-6 text-center text-sm text-gray-400">
                    Don't have an account?{' '}
                    <a href="/register" className="font-medium text-indigo-400 hover:text-indigo-300 transition">
                        Sign up now
                    </a>
                </p>
            </form>
        </AuthLayout>
    );
};

export default Login;