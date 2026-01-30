import Image from "next/image";

export default function SpaceCapcule() {
    return (
        <>
            <Image
                width={600}
                height={600}
                src='/spaceCapsule-desktop.png'
                alt='rocket'
                className='hidden lg:block'
            />
            <Image
                width={758}
                height={357}
                src='/spaceCapsule-tablet.jpg'
                alt='rocket'
                className='hidden lg:hidden md:block'
            />
            <Image
                width={373}
                height={322}
                src='/spaceCapsule-tablet.jpg'
                alt='rocket'
                className='block md:hidden'
            />
        </>
    );
}
