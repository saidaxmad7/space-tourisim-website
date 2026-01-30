import Image from "next/image";

export default function Titan() {
    return (
        <Image
            src='/titan-desktop.png'
            alt='Titan'
            width={480}
            height={480}
            className='planet-image'
        />
    );
}
