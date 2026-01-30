import Image from "next/image";

export default function Home() {
    return (
        <section className='md:pt-50 pt-20'>
            <div className='container'>
                <div className='md:flex md:items-center md:justify-between'>
                    <div className='w-full md:w-1/2 text-center md:text-left'>
                        <h4 className='home-title-1 text-2xl'>
                            SO, YOU WANT TO TRAVEL TO
                        </h4>
                        <h1 className='home-title'>SPACE</h1>
                        <p className='home-subtitle'>
                            Let’s face it; if you want to go to space, you might
                            as well genuinely go to outer space and not hover
                            kind of on the edge of it. Well sit back, and relax
                            because we’ll give you a truly out of this world
                            experience!
                        </p>
                    </div>

                    <div className='explore-image w-full md:w-1/2 flex justify-center md:justify-end mt-12 md:mt-0 relative z-10'>
                        <Image
                            width={272}
                            height={272}
                            src='/home-explore.png'
                            alt='explore'
                            priority
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
