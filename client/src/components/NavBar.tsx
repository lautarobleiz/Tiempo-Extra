import { TextLoop } from "./ui/text-loop";
import { Variants } from "motion/react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuSeparator, DropdownMenuLabel } from "./ui/dropdown-menu";
import { Menu } from "lucide-react";
import SubmenuDropdown from "./SubmenuDropdown";
import { useState } from "react";



export default function NavBar (){

    const [open, setOpen] = useState(false);
    const disableLPF = true

    const motionVariants: Variants = {
        initial: { y: -20, opacity: 0 },
        animate: { y: 0, opacity: 1 },
        exit: { y: 20, opacity: 0 },
    };

    const countries = [
        {code: "ar", name: "Argentina", league: "Liga Profesional Argentina", id: 85},
        {code: "br", name: "Brasil", league: "Brasileirao", id: 9},
        {code: "gb-eng", name: "Inglaterra", league: "Premier League", id: 1},
        {code: "fr", name: "Francia", league: "Ligue 1", id: 6}, 
        {code: "it", name: "Italia", league: "Serie A", id: 4},
        {code: "es", name: "España", league: "La Liga", id: 3},
        {code: "de", name: "Alemania", league: "Bundesliga", id: 5}
    ]

    const international = [
        {code: "UEFA", tournament: "Champions League", id: 7},
        {code: "UEFA", tournament: "Europa League", id: 8},
        {code: "UEFA", tournament: "Conference League", id: 83},
        {code: "Conmebol", tournament: "Copa Libertadores", id: 32},
        {code: "Conmebol", tournament: "Copa Sudamericana", id: 33}
    ]

    return (
        <div className="relative flex items-center justify-between w-full px-4 py-4 border-b bg-zinc-800 border-emerald-500 text-gray-200">
            <div className="flex items-center z-10">
                <DropdownMenu open={open} onOpenChange={setOpen}>
                    <DropdownMenuTrigger
                        className={`swap swap-rotate text-emerald-400 hover:text-emerald-500 active:text-emerald-600 ${open ? "swap-active" : ""}`}
                    >
                        {/* ícono abrir */}
                        <svg className="swap-off fill-current" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 512 512">
                        <path d="M64,384H448V341.33H64Zm0-106.67H448V234.67H64ZM64,128v42.67H448V128Z" />
                        </svg>

                        {/* ícono cerrar */}
                        <svg className="swap-on fill-current" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 512 512">
                        <polygon points="400 145.49 366.51 112 256 222.51 145.49 112 112 145.49 222.51 256 112 366.51 145.49 400 256 289.49 366.51 400 400 366.51 289.49 256 400 145.49" />
                        </svg>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="p-3 w-max min-w-56 bg-zinc-800 rounded-none border border-emerald-500">
                        <DropdownMenuGroup className="hover:bg-neutral-700 transition-colors">
                            <a href="/"><DropdownMenuLabel className="text-amber-300 hover:text-amber-400 bebas-neue-regular text-center text-lg">Inicio</DropdownMenuLabel></a>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator className="bg-zinc-600 my-3"/>
                        <DropdownMenuGroup>
                            <DropdownMenuLabel className="text-emerald-400 bebas-neue-regular text-center mb-2 text-lg">Países</DropdownMenuLabel>
                            {countries.map((country, index) => {
                                return (
                                    <>
                                        {
                                            //CUANDO QUIERA LA LIGA ARGENTINA, QUITAR LA RESTRICCIÓN.
                                            //country.id != 85 &&
                                            <SubmenuDropdown code={country.code} name={country.name} tournament={country.league} id={country.id}/>     
                                        }
                                    </>
                                );
                            })}
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator className="bg-zinc-600 my-3"/>
                        <DropdownMenuGroup>
                            <DropdownMenuLabel className="text-emerald-400 bebas-neue-regular text-center my-2 text-lg">Internacional</DropdownMenuLabel>
                            {international.map((country, index) => {
                                return (
                                    <SubmenuDropdown code={country.code} tournament={country.tournament} id={country.id}/>    
                                );
                            })}
                        </DropdownMenuGroup>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            <div id="tiempo-extra-navbar" className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
                <a href="/" className="text-shadow-md text-emerald-500 text-shadow-emerald-700 text-4xl flex items-center h-auto min-h-0">
                    <TextLoop interval={5} className="pr-2">
                        <span>Tiempo</span>
                        <span>Tiempo</span>
                    </TextLoop>
                    <TextLoop interval={5} variants={motionVariants}>
                        <span>Extra</span>
                        <span>Extra</span>
                    </TextLoop>
                </a>
            </div>

            <div className="tooltip tooltip-bottom tooltip-center flex items-center z-10 text-lg ">
                <div className="tooltip-content bg-rose-400">
                    <div className="text-sm font-black text-white">¡Pr&oacute;ximamente!</div>
                </div>
                <a className="btn-ghost pr-2 text-neutral-500 transition-colors cursor-pointer">
                    Iniciar sesión
                </a>
                <span className="text-neutral-500">|</span>
                <a className="btn-ghost pl-2 text-neutral-500 transition-colors cursor-pointer">
                    Registrarme
                </a>
            </div>
        </div>
    )
}