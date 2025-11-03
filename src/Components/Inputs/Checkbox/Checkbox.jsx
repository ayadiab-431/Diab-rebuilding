import './Checkbox.css';

export default function Checkbox({label='', checked, onChange}){
    return (
        <>
            <label className='checkbox-inp d-flex align-items-center gap-2 mb-3'>
                <input type="checkbox" name="phone" checked={checked} onChange={onChange}/> 
                <span>{label}</span>
            </label>
        </>
    );
}