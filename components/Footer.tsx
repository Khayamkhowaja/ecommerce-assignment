import React from 'react';

const PhoneIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 6.75Z" />
    </svg>
);

const EnvelopeIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
    </svg>
);

const LocationIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
    </svg>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-light" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-1">
                 <a href="#" className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-white">UniCommerce</span>
                </a>
                <p className="mt-4 text-sm text-gray-400">Quality apparel for modern life.</p>
                <div className="mt-6 space-y-3">
                    <div className="flex items-center space-x-3">
                        <PhoneIcon className="h-5 w-5 text-gray-400"/>
                        <span className="text-sm text-gray-400">0336- 8095041</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <EnvelopeIcon className="h-5 w-5 text-gray-400"/>
                        <span className="text-sm text-gray-400">sindh.university@gmail.com</span>
                    </div>
                    <div className="flex items-start space-x-3">
                        <LocationIcon className="h-5 w-5 text-gray-400 mt-0.5"/>
                        <span className="text-sm text-gray-400">jamshoro Hyd, Sindh</span>
                    </div>
                </div>
            </div>
            <div>
                <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Shop</h3>
                <ul className="mt-4 space-y-2">
                    <li><a href="#products" className="text-base text-gray-400 hover:text-white">T-Shirts</a></li>
                    <li><a href="#products" className="text-base text-gray-400 hover:text-white">Hoodies</a></li>
                    <li><a href="#products" className="text-base text-gray-400 hover:text-white">New Arrivals</a></li>
                </ul>
            </div>
            <div>
                <h3 className="text-sm font-semibold text-white tracking-wider uppercase">About</h3>
                <ul className="mt-4 space-y-2">
                    <li><a href="#" className="text-base text-gray-400 hover:text-white">Our Story</a></li>
                    <li><a href="#testimonials" className="text-base text-gray-400 hover:text-white">Testimonials</a></li>
                    <li><a href="#" className="text-base text-gray-400 hover:text-white">Blog</a></li>
                </ul>
            </div>
             <div>
                <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Support</h3>
                <ul className="mt-4 space-y-2">
                    <li><a href="#contact" className="text-base text-gray-400 hover:text-white">Contact Us</a></li>
                    <li><a href="#" className="text-base text-gray-400 hover:text-white">FAQs</a></li>
                    <li><a href="#" className="text-base text-gray-400 hover:text-white">Shipping & Returns</a></li>
                </ul>
            </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center space-y-2">
          <p className="text-base text-gray-400">&copy; {new Date().getFullYear()} UniCommerce. All rights reserved.</p>
          <p className="text-sm text-gray-500">project created by khayam ul mulik 2k22/CSE/53 & Ibadullah khan 2K22/CSE/46</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
