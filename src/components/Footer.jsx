import{BsFacebook,BsInstagram,BsLinkedin,BsTwitter} from 'react-icons/bs';
function Footer() {
    const currentDate= new Date();
    const currentYear= currentDate.getFullYear();
    return (
        <footer className='relative left-0 bottom-0 h-[vh] py-5 flex flex-col sm:flex-row item-centre justify-between text-white bg-gray-800 sm:px-20'>
            <section classNmae='text-lg'>
                copyright &copy; {currentYear} All Rights Reserved
            </section>
            <section className='flex item-centre justify-centre gap-5 text-2xl text-white'>
                <a className='hover:text-blue-500 transition-all ease-in-out duration-300' href='https://www.facebook.com/' target='_blank' rel='noopener noreferrer'><BsFacebook /></a>
                <a className='hover:text-pink-500 transition-all ease-in-out duration-300' href='https://www.instagram.com/' target='_blank' rel='noopener noreferrer'><BsInstagram /></a>
                <a className='hover:text-blue-700 transition-all ease-in-out duration-300' href='https://www.linkedin.com/' target='_blank' rel='noopener noreferrer'><BsLinkedin /></a>
                <a className='hover:text-blue-400 transition-all ease-in-out duration-300' href='https://twitter.com/' target='_blank' rel='noopener noreferrer'><BsTwitter /></a>
            </section>
        </footer>
    )
}
export default Footer