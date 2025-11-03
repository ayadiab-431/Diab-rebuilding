import {useState} from 'react';
import Cookies from 'js-cookie';
import { postAdmin } from "../../Services/api";
import Logo from "../../Components/Logo/Logo";
import TextInput from "../../Components/Inputs/TextInput";
import SubmitBtn from "../../Components/Inputs/SubmitBtn/SubmitBtn";
import LinkPath from "../../Components/Link/LinkPath";
import Checkbox from '../../Components/Inputs/Checkbox/Checkbox';
import AuthForm from '../../Components/Form/AuthForm/AuthForm';
import ErrorMsg from '../../Components/ErrorMsg/ErrorMsg';
import { useNavigate } from 'react-router-dom';
export default function LoginPage(){

    const [form, setForm] = useState({
        input: "",
        password: "",
        remember: ''
    })

    // Form Errors
    const [errors, setErrors] = useState({
        input: '',
        password: '',
        general : ''
    });

    const navigate = useNavigate();


    // Validate Inputs
    const validate = () => {
        let valid = true;
        let newErrors = {input:'', password:'', general:''};

        // Check identifier (email/username)
        if (!form.input.trim()) {
            newErrors.input = '* من فضلك ادخل الإيميل أو اسم المستخدم';
            valid = false;
        }
        else if (form.input.includes('@')) {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(form.input)){
                newErrors.input = '* من فضلك ادخل ايميل صحيح';
                valid = false;
            }
        }

        if (!form.password.trim()){
            newErrors.password = '* من فضلك ادخل كلمة السر';
            valid = false;
        }

        setErrors(newErrors);
        return valid;
    }

    // handle login submit form
    const handleLogin = async (e) => {
        e.preventDefault();

        if (!validate()) return;

        try {
            const res = await postAdmin(form);
            // console.log(res.data);
            const {
                access_token,
                access_token_expires_in,
                remember_token,
                remember_token_expires_in
            } = res;

            const accessExpiryDays = access_token_expires_in / 86400;

            Cookies.set('accessToken', access_token, {expires: accessExpiryDays})

            if (form.remember && remember_token) {
                const remeberExpiryDays = remember_token_expires_in / 86400;
                Cookies.set('rememberToken', remember_token, {expires: remeberExpiryDays});
            }
            console.log("Access Token:", Cookies.get("accessToken"));
            console.log("Remember Token:", Cookies.get("rememberToken"));
            console.log("Tokens saved successfully!");
            navigate('/admin/dashboard')
        } catch (err){
            console.log("Login failed", err);
        }

    }
    
    return (
        <div className="login-page px-4 d-flex align-items-center justify-content-center" style={{'height':'100vh'}}>
                <AuthForm>
                    {/* Logo */}
                    <Logo light = {true} maxWidth={'135px'}/>

                    {/* Login Form */}
                    <form onSubmit={handleLogin} className='w-100' id="login-form">
                        {/* Email/Username/input */}
                        <TextInput 
                            name = {'input'}
                            placeholder="الإيميل/ اسم المستخدم"
                            value={form.input}
                            errorMsg={errors.input}
                            onChange={(e) => setForm({...form, input: e.target.value})}
                            />
                        {/* Password Input */}
                        <TextInput 
                            name = {'password'}
                            type="password"
                            placeholder="كلمة السر"
                            value={form.password}
                            errorMsg={errors.password}
                            onChange={(e) => setForm({...form, password: e.target.value})}
                            />

                        <Checkbox 
                            label={'تذكرني'}
                            onChange={(e) => setForm({...form, remember: e.target.checked})}
                        />
                        {/* Submit btn */}
                        <SubmitBtn value={'تسجيل الدخول'} />
                    </form>
                    {/* General Error */}
                    {errors.general && <ErrorMsg msg={errors.general}/>}
                    {/* Forget Password? */}
                    <LinkPath path={'/forgot-password'} pathName={'هل نسيت كلمة السر؟'}/>
                </AuthForm>
        </div>
    );
}