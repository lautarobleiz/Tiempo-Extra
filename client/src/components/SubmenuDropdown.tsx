import { DropdownMenuPortal, DropdownMenuSubContent, DropdownMenuSub, DropdownMenuItem, DropdownMenuSubTrigger, DropdownMenuSeparator } from "./ui/dropdown-menu";



interface props {
    code: string
    name?: string
    tournament: string
    id: number
}

export default function SubmenuDropdown ({code, name, tournament, id}: props){
    return(
        <>
            {((code !== "UEFA") && (code !== "Conmebol")) ? (
                <DropdownMenuSub>
                    <DropdownMenuSubTrigger className="flex w-full items-center justify-between gap-2 text-white hover:bg-neutral-700 transition-colors">
                        <span className="flex items-center gap-2 whitespace-nowrap">
                            <img
                                src={`https://flagcdn.com/w40/${code.toLowerCase()}.png`}
                                alt={code}
                                className="w-5 h-auto object-cover inline-block"
                            />
                            {name}
                        </span>
                    </DropdownMenuSubTrigger>
                    <DropdownMenuPortal>
                        <DropdownMenuSubContent className="w-auto rounded-none">
                            <DropdownMenuItem className="p-0 whitespace-nowrap hover:bg-neutral-700">
                                <a href={`/league/${id}`} className="block w-full h-full px-2 py-1.5 hover:text-amber-300">
                                    {tournament}
                                </a>
                            </DropdownMenuItem>
                        </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                </DropdownMenuSub>
            ) : (
                <DropdownMenuSub>
                    <a href={`/league/${id}`} className="whitespace-nowrap">
                        <DropdownMenuSubTrigger className="flex w-full items-center justify-between gap-2 [&>svg]:hidden text-white cursor-pointer hover:text-amber-300 hover:bg-neutral-700 transition-colors">
                            {tournament}
                        </DropdownMenuSubTrigger>
                    </a>
                </DropdownMenuSub>
            )}
        </>
    )
}