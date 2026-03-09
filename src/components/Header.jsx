import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircle } from '@fortawesome/free-solid-svg-icons'

function Header() {
    return (
        <header className="flex justify-center items-center relative">
            <div className="flex items-center gap-2 md:gap-4">
                <div className="text-3xl md:text-4xl">☀️</div>
                <div>
                    <h1 className="font-semibold text-2xl md:text-4xl pb-1 md:pb-2">
                        Weather App
                    </h1>
                    <h3 className="font-semibold text-xs md:text-sm text-neutral-400">Weather updates every <strong>Minute</strong> ⚡</h3>
                </div>
            </div>
            <div className="absolute right-0 top-0 md:right-10 md:top-auto text-sm md:text-lg live-status">Live
                <FontAwesomeIcon
                    icon={faCircle}
                    className="pl-1 text-xs text-green-500 live-dot"
                />
            </div>
        </header>
    )
}

export default Header
