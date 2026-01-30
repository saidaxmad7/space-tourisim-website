import Image from "next/image";

export default function Europa() {
    return (
        <Image
            src='/europa-desktop.png'
            alt='Europa'
            width={480}
            height={480}
            className='planet-image'
        />
    );
}
