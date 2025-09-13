import React from 'react'
import { useRef, useState, useEffect } from 'react';
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef()
    const passRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passArray, setpassArray] = useState([])

    const getpass = async () => {
        let req = await fetch('http://localhost:3000/')
        let passwords = await req.json()
        setpassArray(passwords)
    }

    useEffect(() => {
        getpass()
    }, []);

    const showPassword = () => {
        passRef.current.type = 'text'
        if (ref.current.src.includes('icons/eyecross.jpeg')) {
            ref.current.src = 'icons/eye.png'
            passRef.current.type = 'password'
        }
        else {
            ref.current.src = 'icons/eyecross.jpeg'
            passRef.current.type = 'text'
        }
    }

    const savePass = async() => {
        if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
            setpassArray([...passArray, { ...form, id: uuidv4() }])
            let res = await fetch('http://localhost:3000/', { 
                method: 'post', 
                headers:{ 'Content-Type': "application/json" },
                body: JSON.stringify({ ...form, id: uuidv4() })
            })
            setform({ site: "", username: "", password: "" })
            toast('Saved successfully', {
                position: "top-right",
                autoClose: 1500,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light"
            });
        } else {
            toast('Not Saved', {
                position: "top-right",
                autoClose: 1500,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light"
            });
        }
    }

    const deletePass = async(id) => {
        let c = confirm("do u really wanna delete")
        if (c) {
            setpassArray(passArray.filter(item => item.id !== id))
            let res = await fetch('http://localhost:3000/', { 
                method: 'delete', 
                headers:{ 'Content-Type': "application/json" },
                body: JSON.stringify({ id })
            })
            toast('Deleted successfully', {
                position: "top-right",
                autoClose: 1500,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light"
            });
        }
    }

    const edit = async(id) => {
        setform(passArray.filter(item => item.id === id)[0])
        setpassArray(passArray.filter(item => item.id !== id))
        let res = await fetch('http://localhost:3000/', { 
                method: 'delete', 
                headers:{ 'Content-Type': "application/json" },
                body: JSON.stringify({ id })
            })
    }

    const handleChange = (event) => {
        setform({ ...form, [event.target.name]: event.target.value })
    }

    const copyText = (item) => {
        toast('copied to clipboard', {
            position: "top-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light"
        });
        navigator.clipboard.writeText(item)
    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={1500}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss={false}
                draggable
                pauseOnHover
                theme="light"
                transition={Bounce}
            />
            <div className="absolute inset-0 -z-10 h-full w-full 
                bg-green-50 bg-[linear-gradient(to_right,#8080800a_1px,
                transparent_1px),linear-gradient(to_bottom,#8080800a_1px,
                transparent_1px)] bg-[size:14px_24px]">
                <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] 
                    w-[310px] rounded-full bg-fuchsia-400 opacity-20 blur-[100px]">
                </div></div>
            <div className="p-3 md:mycontainer">
                <h1 className='text-4xl font-bold text-center'>
                    <span className='text-green-500'>&lt;</span>
                    Pass
                    <span className='text-green-500'>Mgr/&gt;</span>
                </h1>
                <p className='text-green-900 text-lg text-center'>Used For Managing Passwords</p>

                <div className="text-black flex flex-col p-4 gap-8 items-center">
                    <input value={form.site} onChange={handleChange} placeholder='Enter Website URL' className='rounded-full border border-green-500 w-full p-4 py-1' type="text" name='site' id='site' />

                    <div className="flex w-full justify-between gap-8 md:flex-row flex-col">
                        <input value={form.username} onChange={handleChange} placeholder='Enter User Name' className='rounded-full border border-green-500 w-full p-4 py-1' type="text" name='username' id='username' />

                        <div className="relative">
                            <input ref={passRef} value={form.password} onChange={handleChange} placeholder='Enter Password' className='rounded-full border border-green-500 w-full p-4 py-1' type="password" name='password' id='password' />
                            <span className='absolute right-[3px] top-[3px] cursor-pointer' onClick={showPassword}>
                                <img ref={ref} className='p-1' width={30} src="icons/eye.png" alt="eye" />
                            </span>
                        </div>
                    </div>

                    <button onClick={savePass} className='flex justify-center items-center gap-2 bg-green-400 rounded-full px-8 py-2 w-fit
                        hover:bg-green-300 cursor-pointer border border-green-900'>
                        <lord-icon
                            src="https://cdn.lordicon.com/efxgwrkc.json"
                            trigger="hover">
                        </lord-icon>
                        Save
                    </button>
                </div>

                <div className="passwords">
                    <h2 className='font-bold text-2xl py-4'>Your Passwords</h2>
                    {passArray.length === 0 && <div>No Passwords To Show</div>}
                    {passArray.length != 0 && <table className="table-auto w-full  rounded-md overflow-hidden">
                        <thead className=' bg-green-800 text-white'>
                            <tr>
                                <th className='py-2'>Site</th>
                                <th className='py-2'>Userame</th>
                                <th className='py-2'>Password</th>
                                <th className='py-2'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='bg-green-100'>
                            {passArray.map((item, index) => {
                                return <tr key={index}>
                                    <td className='flex items-center justify-center gap-2 py-2 border-white text-center'>
                                        <a href={item.site} target='_blank'>{item.site}</a>
                                        <div className='copyiconsize-7 cursor-pointer' onClick={() => { copyText(item.site) }}>
                                            <lord-icon
                                                style={{ 'width': '25px', 'height': '25px' }}
                                                src="https://cdn.lordicon.com/iykgtsbt.json"
                                                trigger="hover">
                                            </lord-icon>
                                        </div>
                                    </td>
                                    <td className='py-2 border-white text-cente items-center justify-center'>
                                        <div className='flex items-center justify-center' onClick={() => { copyText(item.username) }}>
                                            <span>{item.username}</span>
                                            <div className='copyiconsize-7 cursor-pointer'>
                                                <lord-icon
                                                    style={{ 'width': '25px', 'height': '25px' }}
                                                    src="https://cdn.lordicon.com/iykgtsbt.json"
                                                    trigger="hover">
                                                </lord-icon>
                                            </div>
                                        </div>
                                    </td>
                                    <td className='flex items-center justify-center py-2 border-white text-center'>
                                        <span>{"*".repeat(item.password.length)}</span>
                                        <div className='copyiconsize-7 cursor-pointer' onClick={() => { copyText(item.password) }}>
                                            <lord-icon
                                                style={{ 'width': '25px', 'height': '25px' }}
                                                src="https://cdn.lordicon.com/iykgtsbt.json"
                                                trigger="hover">
                                            </lord-icon>
                                        </div>
                                    </td>
                                    <td className='py-2 border-white text-center'>
                                        <span className='cursor-pointer mx-1' onClick={() => { edit(item.id) }}>
                                            <lord-icon
                                                src="https://cdn.lordicon.com/gwlusjdu.json"
                                                trigger="hover"
                                                style={{ 'width': '25px', 'height': '25px' }}>
                                            </lord-icon>
                                        </span>
                                        <span className='cursor-pointer mx-1' onClick={() => { deletePass(item.id) }}>
                                            <lord-icon
                                                src="https://cdn.lordicon.com/xyfswyxf.json"
                                                trigger="hover"
                                                style={{ 'width': '25px', 'height': '25px' }}>
                                            </lord-icon>
                                        </span>
                                    </td>
                                </tr>
                            })}
                        </tbody>
                    </table>}
                </div>
            </div>
        </>
    )
}

export default Manager
