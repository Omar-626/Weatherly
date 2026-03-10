import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircle } from '@fortawesome/free-solid-svg-icons'
// import { faCloud } from '@fortawesome/free-regular-svg-icons'

function Header() {
    return (
        <header className="flex justify-center items-center relative max-[399px]:pt-4">
            <div className="flex items-center gap-2 max-[399px]:gap-1 md:gap-4">
                <div>
                    <h1 className="font-semibold text-2xl max-[399px]:text-xl md:text-4xl pb-1 md:pb-2.5">
                        Weather App
                    </h1>
                    <h3 className="font-semibold text-sm max-[399px]:text-[10px] md:text-base text-neutral-400">
                        Weather updates every <strong className='text-[#c7c0c0]'>Minute</strong> ⚡
                    </h3>
                </div>
                {/* <div className="text-2xl max-[399px]:text-xl md:text-4xl md:px-1">
                    <FontAwesomeIcon icon={faCloud} />
                </div> */}
            </div>
            <div className="absolute -right-3.75 top-0  max-[500px]:top-1  md:top-auto text-sm max-[400px]:text-[11px] md:text-lg live-status inline-flex items-center rounded-full bg-black/20 px-2 py-0.5 max-[500px]:px-1.5 max-[500px]:py-0">
                Live
                <FontAwesomeIcon
                    icon={faCircle}
                    className="pl-1 text-[10px] md:text-xs text-green-500 live-dot"
                />
            </div>
        </header>
    )
}

export default Header
