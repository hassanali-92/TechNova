import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10">
  <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
    
    
    <div>
      <img src="/v.png" alt="" className="h-[150px]"/>
      <p className="text-gray-300">Your go-to place for amazing tech gadgets and solutions. Stay connected with us for the latest updates.</p>
    </div>

    
    <div>
      <h3 className="text-xl font-semibold mb-3 text-white">Quick Links</h3>
      <ul className="space-y-2 text-gray-300">
      
      <li><Link to="/" className="hover:text-blue-500 transition">Home</Link></li>

      </ul>
    </div>

   
    <div>
      <h3 className="text-xl font-semibold mb-3 text-white">Contact Us</h3>
      <ul className="space-y-2 text-gray-300">
        <li>Email: <a href="mailto:info@technexa.com" className="hover:text-blue-500 transition">info@technexa.com</a></li>
        <li>Phone: <a href="tel:+1234567890" className="hover:text-blue-500 transition">+1 234 567 890</a></li>
        <li>Address: 123 Tech Street, Silicon City</li>
      </ul>
    </div>

  </div>

  
  <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-400 text-sm">
    &copy; 2025 AuraTech. All rights reserved.
  </div>
</footer>

  );
};

export default Footer;
