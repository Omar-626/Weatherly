
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircle } from '@fortawesome/free-solid-svg-icons'

function Header() {

    return (
        <header className="flex justify-center items-center relative">
            <div className="flex items-center gap-4">
                <div className="text-4xl">⛅</div>
                <div>
                    <h1 className="font-semibold text-4xl pb-2">
                        Weather App
                    </h1>
                    <h3 className="font-semibold text-sm text-neutral-400">Weather updates every <strong>Minute</strong> ⚡</h3>
                </div>
            </div>
            <div className="absolute right-10 text-lg live-status">Live
                <FontAwesomeIcon
                    icon={faCircle}
                    className="pl-1 text-xs text-green-500 live-dot"
                />
            </div>
        </header>
    )
}

export default Header