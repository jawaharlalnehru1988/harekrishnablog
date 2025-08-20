
// Footer Component
const Footer = () => {
  return (
    <footer className="mt-16 bg-gray-100 border-t border-gray-200">
      <div className="container mx-auto px-6 py-8 text-center text-gray-600">
        <p className="text-sm">&copy; {new Date().getFullYear()} My Blog. All rights reserved.</p>
        <div className="mt-3 flex justify-center gap-4">
          <a href="#" className="hover:text-blue-600">Twitter</a>
          <a href="#" className="hover:text-blue-600">GitHub</a>
          <a href="#" className="hover:text-blue-600">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;