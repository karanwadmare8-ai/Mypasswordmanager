import React, { useState, useEffect } from 'react'
import plusIcon from '../assets/plus.png'
import eyesIcon from '../assets/eyes.png'
import eyecrossIcon from '../assets/eyecross.png'
import copyIcon from '../assets/copy.png'
import editIcon from '../assets/edit.png'
import deleteIcon from '../assets/delete.png'

// Import Toastify components and styles
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Manager = () => {
    const [showPassword, setShowPassword] = useState(false)
    const [form, setForm] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])
    const [visibleRows, setVisibleRows] = useState({})

    useEffect(() => {
        let passwords = JSON.parse(localStorage.getItem("passwords")) || []
        setPasswordArray(passwords)
    }, [])

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword)
    }

    const toggleRowVisibility = (index) => {
        setVisibleRows(prev => ({
            ...prev,
            [index]: !prev[index]
        }))
    }

    const savePassword = () => {
        if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
            const updatedArray = [...passwordArray, form]
            setPasswordArray(updatedArray)
            localStorage.setItem("passwords", JSON.stringify(updatedArray))
            setForm({ site: "", username: "", password: "" })
            toast.success('Password saved successfully!', { position: "top-right", autoClose: 1500 })
        } else {
            toast.error('Error: Fields must be longer than 3 characters!', { position: "top-right", autoClose: 1500 })
        }
    }

    const deletePassword = (index) => {
        const confirmed = window.confirm("Are you sure you want to delete this password?")
        if (confirmed) {
            const updatedArray = passwordArray.filter((_, i) => i !== index)
            setPasswordArray(updatedArray)
            localStorage.setItem("passwords", JSON.stringify(updatedArray))
            toast.info('Password deleted successfully!', { position: "top-right", autoClose: 1500 })
        }
    }

    const editPassword = (index) => {
        setForm(passwordArray[index])
        const updatedArray = passwordArray.filter((_, i) => i !== index)
        setPasswordArray(updatedArray)
        localStorage.setItem("passwords", JSON.stringify(updatedArray))
        toast.info('Password loaded for editing...', { position: "top-right", autoClose: 1500 })
    }

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const copyText = (text) => {
        navigator.clipboard.writeText(text)
        toast('Copied to clipboard!', {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
        })
    }

    return (
        <div className="relative min-h-screen">
            {/* Toast Container to display the notifications */}
            <ToastContainer />

            {/* Background Container */}
            <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-size-[6rem_4rem]">
                <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#C9EBFF,transparent)]"></div>
            </div>

            {/* Your Content Container */}
            <div className="container mx-auto p-6 text-center">
                <h1 className="text-3xl font-bold mb-4">Password Manager</h1>
                <p className="mb-6">Manage your passwords securely and efficiently.</p>
            </div>

            {/* Form Card */}
            <div className="bg-white p-6 w-11/12 md:w-3/4 mx-auto rounded shadow-md">
                <input
                    value={form.site}
                    name="site"
                    onChange={handleChange}
                    type="text"
                    placeholder="Website Name"
                    className="border p-2 rounded w-full mb-4 outline-none focus:border-blue-500"
                />

                <div className="flex flex-col md:flex-row py-2 gap-4 md:gap-6 items-center justify-center">
                    <input
                        value={form.username}
                        name="username"
                        onChange={handleChange}
                        type="text"
                        placeholder="Username"
                        className="border p-2 rounded w-full md:w-1/3 h-9 outline-none focus:border-blue-500"
                    />

                    {/* Password Input with Icon Wrapper */}
                    <div className="relative w-full md:w-1/3">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            value={form.password}
                            name="password"
                            onChange={handleChange}
                            className="w-full h-9 px-3 pr-10 border rounded outline-none focus:border-blue-500"
                        />
                        <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center" onClick={togglePasswordVisibility}>
                            <img
                                src={showPassword ? eyecrossIcon : eyesIcon}
                                alt="Toggle visibility"
                                className="w-4 h-4 object-contain opacity-60 hover:opacity-100 cursor-pointer"
                            />
                        </button>
                    </div>

                    <button
                        onClick={savePassword}
                        className="bg-blue-500 text-white px-4 rounded w-full md:w-auto hover:bg-blue-300 h-9 mt-2 md:mt-0 flex items-center justify-center gap-2 font-medium transition-colors"
                    >
                        <img src={plusIcon} alt="" className="w-5 h-5 object-contain" />
                        <span>Add Password</span>
                    </button>
                </div>
            </div>

            {/* Saved Passwords Table */}
            <div className="w-11/12 md:w-3/4 mx-auto bg-blue-50 p-4 mt-6 rounded shadow-md mb-12 overflow-x-auto">
                <h2 className="text-xl font-bold mb-4 w-full text-center">Your Saved Passwords</h2>

                {passwordArray.length === 0 && (
                    <p className="text-gray-500 text-center">No passwords saved yet.</p>
                )}

                {passwordArray.length > 0 && (
                    <table className="table-auto text-center w-full min-w-125">
                        <thead className="bg-blue-500 text-white">
                            <tr>
                                <th className="p-2">Website Name</th>
                                <th className="p-2">Username</th>
                                <th className="p-2">Password</th>
                                <th className="p-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {passwordArray.map((item, index) => {
                                const isRowVisible = visibleRows[index] || false

                                return (
                                    <tr key={index} className="border-b border-blue-200">
                                        <td className="p-2">
                                            <a href={item.site} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">
                                                {item.site}
                                            </a>
                                        </td>
                                        <td className="p-2">
                                            <div className="flex items-center justify-center gap-2">
                                                <span>{item.username}</span>
                                                <img
                                                    src={copyIcon}
                                                    alt="copy"
                                                    className="w-4 h-4 cursor-pointer opacity-60 hover:opacity-100"
                                                    onClick={() => copyText(item.username)}
                                                />
                                            </div>
                                        </td>
                                        <td className="p-2">
                                            <div className="flex items-center justify-center gap-2">
                                                <span>{isRowVisible ? item.password : "••••••••"}</span>

                                                <div className="flex items-center gap-2 ml-2">
                                                    <img
                                                        src={isRowVisible ? eyecrossIcon : eyesIcon}
                                                        alt="toggle visibility"
                                                        className="w-4 h-4 cursor-pointer opacity-60 hover:opacity-100"
                                                        onClick={() => toggleRowVisibility(index)}
                                                    />
                                                    <img
                                                        src={copyIcon}
                                                        alt="copy"
                                                        className="w-4 h-4 cursor-pointer opacity-60 hover:opacity-100"
                                                        onClick={() => copyText(item.password)}
                                                    />
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-2">
                                            <div className="flex items-center justify-center gap-3">
                                                {/* Edit Icon */}
                                                <img
                                                    src={editIcon}
                                                    alt="edit"
                                                    className="w-4 h-4 cursor-pointer opacity-60 hover:opacity-100"
                                                    onClick={() => editPassword(index)}
                                                    title="Edit Password"
                                                />
                                                {/* Delete Icon */}
                                                <img
                                                    src={deleteIcon}
                                                    alt="delete"
                                                    className="w-4 h-4 cursor-pointer opacity-60 hover:opacity-100"
                                                    onClick={() => deletePassword(index)}
                                                    title="Delete Password"
                                                />
                                            </div>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}

export default Manager