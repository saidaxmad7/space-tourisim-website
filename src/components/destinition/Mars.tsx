import Image from "next/image";

export default function Mars() {
    return (
        <Image
            src='/mars-desktop.png'
            alt='Mars'
            width={480}
            height={480}
            className='planet-image'
        />
    );
}
