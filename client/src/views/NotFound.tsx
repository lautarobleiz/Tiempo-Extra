import NavBar from "@/components/NavBar"
import Footer from "@/components/Footer"
import { Spinner } from "@/components/ui/spinner"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import { DotLottieReact } from "@lottiefiles/dotlottie-react"



export default function NotFound (){

    const [segundos, setSegundos] = useState(5);
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setInterval(() => {
            setSegundos((prev) => prev - 1);
        }, 1000);

        const redirect = setTimeout(() => {
            navigate('/');
        }, 5000);

        //Sirve para cancelar tanto el intervalo como el timeout para evitar bugs,
        //por si el usuario sale antes que no se siga ejecutando.
        return () => {
            clearInterval(timer);
            clearTimeout(redirect);
        };
    }, [navigate]);

    return (
        <div className="text-white flex flex-col items-center min-h-screen bg-neutral-900">
            <NavBar/>
            <DotLottieReact 
                className="w-1/2 h-1/2 object-contain pt-5" 
                src="https://lottie.host/678c4fd0-e8cf-47cf-b39b-c23e75525059/UGjy46FISJ.lottie" 
                autoplay 
            />
            <div className="flex flex-col items-center justify-center w-full max-w-3xl mx-auto my-auto text-center">
                ¡Oops! La página que buscas no existe. Volviendo en {segundos} segundos...
            </div>
            <Footer />
        </div>
    )
    
}