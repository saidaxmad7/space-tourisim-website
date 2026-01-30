import Image from "next/image";

export default function Moon() {
    return (
        <Image
            src='/moon-desktop.png'
            alt='Moon'
            width={480}
            height={480}
            className='planet-image'
        />
    );
}
