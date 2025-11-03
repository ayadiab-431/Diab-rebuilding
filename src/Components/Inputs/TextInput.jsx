import ErrorMsg from '../ErrorMsg/ErrorMsg';
import './Inputs.css';
export default function TextInput({name,label="", type = "text",placeholder, value, onChange, errorMsg}){
    return (
        <div className="input d-flex align-items-start justify-content-center flex-column mb-3">
            {label && <label className='mb-2'>{label}</label>}
            <input className='w-100 p-2' type={type} name={name} placeholder={placeholder} value={value} onChange={(e) => {onChange(e)}}/>
            {errorMsg && <ErrorMsg msg = {errorMsg}/>}
        </div>
    );
}