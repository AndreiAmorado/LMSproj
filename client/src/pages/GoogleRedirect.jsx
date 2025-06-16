import { useSearchParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from 'react'


export default function GoogleRedirect(){
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [ isSuccess, setIsSuccess ] = useState(null); 
    const token = searchParams.get('token');
    const user = searchParams.get('user')

    useEffect(() => {
        if(token){
            setIsSuccess(true)
            addTokenToLocalStorage()
            navigate('/')
        }


    }, [token])

    function addTokenToLocalStorage() {
        localStorage.setItem('token', token);
        localStorage.setItem('user', user)
    }
    
    return(
        <>
            {!isSuccess && <h4 className="text-center">Error logging in with Google.</h4>}
        </>
    )
}