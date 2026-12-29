import NavBar from "@/components/NavBar"
import Footer from "@/components/Footer"
import { Spinner } from "@/components/ui/spinner"



export default function Loading (){
    return (
        <div className="text-white flex flex-col items-center min-h-screen bg-neutral-900">
            <NavBar/>
            <div className="flex flex-col items-center justify-center w-full max-w-3xl mx-auto my-auto text-center">
                <Spinner/>
            </div>
            <Footer />
        </div>
    )
}