import './SubmitBtn.css';

export default function SubmitBtn ({value}) {
    return (
        <>
            <input type="submit" value={value}  name="submit" id="submit-btn"/>
        </>
    );
}