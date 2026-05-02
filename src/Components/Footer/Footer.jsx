import React from 'react'

function Footer() {
    return (
        <footer className="bg-[#0f0f0f] text-white pt-16 pb-8 font-sans mt-auto">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-2 pr-4">
                        <h2 className="text-xl font-bold mb-4">CS — Ticket System</h2>
                        <p className="text-[#a1a1aa] text-sm leading-relaxed">
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                        </p>
                    </div>

                    {/* Company Column */}
                    <div>
                        <h3 className="text-[17px] font-semibold mb-5">Company</h3>
                        <ul className="flex flex-col gap-4 text-[#a1a1aa] text-sm">
                            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Our Mission</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Contact Sales</a></li>
                        </ul>
                    </div>

                    {/* Services Column */}
                    <div>
                        <h3 className="text-[17px] font-semibold mb-5">Services</h3>
                        <ul className="flex flex-col gap-4 text-[#a1a1aa] text-sm">
                            <li><a href="#" className="hover:text-white transition-colors">Products & Services</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Customer Stories</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Download Apps</a></li>
                        </ul>
                    </div>

                    {/* Information Column */}
                    <div>
                        <h3 className="text-[17px] font-semibold mb-5">Information</h3>
                        <ul className="flex flex-col gap-4 text-[#a1a1aa] text-sm">
                            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Join Us</a></li>
                        </ul>
                    </div>

                    {/* Social Links Column */}
                    <div>
                        <h3 className="text-[17px] font-semibold mb-5">Social Links</h3>
                        <ul className="flex flex-col gap-4 text-[#a1a1aa] text-sm">
                            <li className="flex items-center gap-3">
                                <div className="w-5 flex justify-center"><i className="fa-brands fa-x-twitter text-base"></i></div>
                                <a href="#" className="hover:text-white transition-colors">@CS — Ticket System</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="w-5 flex justify-center"><i className="fa-brands fa-linkedin-in text-base"></i></div>
                                <a href="#" className="hover:text-white transition-colors">@CS — Ticket System</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="w-5 flex justify-center"><i className="fa-brands fa-facebook-f text-base"></i></div>
                                <a href="#" className="hover:text-white transition-colors">@CS — Ticket System</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="w-5 flex justify-center"><i className="fa-regular fa-envelope text-base"></i></div>
                                <a href="#" className="hover:text-white transition-colors">support@cst.com</a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-[#27272a] pt-8 mt-8 flex justify-center">
                    <p className="text-[#71717a] text-sm">
                        © 2025 CS — Ticket System. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
