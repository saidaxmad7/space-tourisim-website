import Image from "next/image";

export default function Pilot() {
    return (
                <Image
                    width={539}
                    height={734}
                    src='/pilot-image.png'
                    alt='pilot'
                    className="crew-image"
                />
    )
}