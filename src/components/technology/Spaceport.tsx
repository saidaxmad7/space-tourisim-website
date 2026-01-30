import Image from "next/image";

export default function SpacePort() {
    return (
                <>
                    <Image
                        width={600}
                        height={600}
                        src='/spaceport-desktop.jpg'
                        alt='rocket'
                        className='hidden lg:block'
                    />
                    <Image
                        width={758}
                        height={357}
                        src='/spaceport-tablet.jpg'
                        alt='rocket'
                        className='hidden lg:hidden md:block'
                    />
                    <Image
                        width={373}
                        height={322}
                        src='/spaceport-tablet.jpg'
                        alt='rocket'
                        className='block md:hidden'
                    />
                </>
    )
}