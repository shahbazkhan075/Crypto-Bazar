import React, { useEffect, useState } from 'react';
import { User, Mail, Lock } from 'lucide-react';
import AuthLayout from '../components/AuthLayout';
import FormInput from '../components/FormInput';
import Button from '../components/Button';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../features/auth/authSlice';

const Register = () => {

    const { user, isLoading, isError, isSuccess, message } = useSelector(state => state.auth)


    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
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
        if (formData.password !== formData.confirmPassword) {
            toast.error("Passwords Not Match")
        } else {
            dispatch(registerUser(formData))
        }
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
            title="Create an Account"
            subtitle="Join CryptoPortal to track your favorite cryptocurrencies"
        >
            <form className="space-y-5" onSubmit={handleSubmit}>
                <FormInput
                    id="name"
                    label="Full Name"
                    type="text"
                    placeholder="John Doe"
                    autoComplete="name"
                    handleChange={handleChange}
                    icon={<User className="h-5 w-5 text-gray-500" />}
                />

                <FormInput
                    id="email"
                    label="Email Address"
                    type="email"
                    placeholder="name@example.com"
                    autoComplete="email"
                    handleChange={handleChange}
                    icon={<Mail className="h-5 w-5 text-gray-500" />}
                />

                <FormInput
                    id="password"
                    label="Password"
                    type="password"
                    placeholder="••••••••"
                    autoComplete="new-password"
                    handleChange={handleChange}
                    icon={<Lock className="h-5 w-5 text-gray-500" />}
                />

                <FormInput
                    id="confirmPassword"
                    label="Confirm Password"
                    type="password"
                    placeholder="••••••••"
                    autoComplete="new-password"
                    handleChange={handleChange}
                    icon={<Lock className="h-5 w-5 text-gray-500" />}
                />

                <div className="flex items-start">
                    <div className="flex items-center h-5">
                        <input
                            id="terms"
                            name="terms"
                            type="checkbox"
                            className="h-4 w-4 text-indigo-600 bg-gray-900 border-gray-700 rounded focus:ring-indigo-500 focus:ring-offset-gray-900"
                        />
                    </div>
                    <div className="ml-3 text-sm">
                        <label htmlFor="terms" className="text-gray-400">
                            I agree to the{' '}
                            <a href="#" className="text-indigo-400 hover:text-indigo-300">
                                Terms of Service
                            </a>{' '}
                            and{' '}
                            <a href="#" className="text-indigo-400 hover:text-indigo-300">
                                Privacy Policy
                            </a>
                        </label>
                    </div>
                </div>

                <Button type="submit" fullWidth>
                    Create Account
                </Button>




                <p className="mt-6 text-center text-sm text-gray-400">
                    Already have an account?{' '}
                    <a href="/login" className="font-medium text-indigo-400 hover:text-indigo-300 transition">
                        Sign in
                    </a>
                </p>
            </form>
        </AuthLayout>
    );
};

export default Register;