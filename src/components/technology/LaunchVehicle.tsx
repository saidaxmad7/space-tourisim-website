import Image from "next/image";

export default function LaunchVehicle() {
    return (
        <>
            {/* Desktop */}
            <Image
                src="/technology-desktop-image.jpg"
                alt="rocket"
                width={600}
                height={600}
                className="hidden lg:block"
                priority
            />

            {/* Tablet */}
            <Image
                src="/technology-tablet-image.jpg"
                alt="rocket"
                width={758}
                height={357}
                className="hidden md:block lg:hidden w-full h-auto"
            />

            {/* Mobile */}
            <Image
                src="/technology-tablet-image.jpg"
                alt="rocket"
                width={373}
                height={322}
                className="block md:hidden w-full h-auto"
            />
        </>
    );
}
