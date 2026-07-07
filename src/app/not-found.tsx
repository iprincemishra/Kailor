import Link from 'next/link'

const page = () => {
    return (
        <div className='bg-black/90 min-h-screen flex items-center justify-center text-white'>
            <div className='flex items-center justify-center flex-col gap-2'>
                <h1 className='font-body text-8xl'>404</h1>
                <p className='font-heading mb-5'>This page could not be found.</p>
                <Link href={"/"} ><span className='font-body rounded-xl bg-white px-5 py-3 text-black font-bold'>Back to Home</span></Link>
            </div>
        </div>
    )
}

export default page
