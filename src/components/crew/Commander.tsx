import Image from "next/image";

export default function Commander() {
    return (
        <Image
            width={539}
            height={734}
            src='/commander-image.png'
            alt='commander'
            className="crew-image"
        />
    );
}
