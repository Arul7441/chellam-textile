import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#222] text-white pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6" aria-label="Chellam Textile Home">
              <span className="text-2xl font-bold text-[#d4af37]">Chellam</span>
              <span className="text-2xl font-bold text-white">Textile</span>
            </Link>
            <p className="text-[#bbb] mb-6 leading-relaxed">
              Discover the timeless elegance of traditional Indian textiles, meticulously crafted for the modern connoisseur.
            </p>
            <address className="not-italic text-[#bbb] space-y-2">
              <p>Avaraikulam, Tirunelveli</p>
              <p>Tamil Nadu 627105</p>
              <p>Phone: 094427 70269</p>
              <p>Email: info@chellamtextile.com</p>
            </address>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#d4af37] mb-6">Collections</h3>
            <ul className="space-y-3">
              <li><Link href="#bridal" className="text-[#bbb] hover:text-white transition-colors">Bridal Sarees</Link></li>
              <li><Link href="#casual" className="text-[#bbb] hover:text-white transition-colors">Casual Cotton</Link></li>
              <li><Link href="#festive" className="text-[#bbb] hover:text-white transition-colors">Festive Wear</Link></li>
              <li><Link href="#contemporary" className="text-[#bbb] hover:text-white transition-colors">Kurtas & Tunics</Link></li>
              <li><Link href="#menswear" className="text-[#bbb] hover:text-white transition-colors">Menswear</Link></li>
              <li><Link href="#accessories" className="text-[#bbb] hover:text-white transition-colors">Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#d4af37] mb-6">Customer Care</h3>
            <ul className="space-y-3">
              <li><Link href="/track" className="text-[#bbb] hover:text-white transition-colors">Order Tracking</Link></li>
              <li><Link href="/shipping-returns" className="text-[#bbb] hover:text-white transition-colors">Shipping & Returns</Link></li>
              <li><Link href="/size-guide" className="text-[#bbb] hover:text-white transition-colors">Size Guide</Link></li>
              <li><Link href="/fabric-care" className="text-[#bbb] hover:text-white transition-colors">Fabric Care</Link></li>
              <li><Link href="/contact" className="text-[#bbb] hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/faq" className="text-[#bbb] hover:text-white transition-colors">FAQs</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#d4af37] mb-6">Follow Us</h3>
            <p className="text-[#bbb] mb-4">Stay connected for exclusive offers and new collections.</p>
            <div className="flex gap-4 mb-6">
              <a href="#" className="w-10 h-10 bg-[#444] rounded-full flex items-center justify-center hover:bg-[#9b2c2c] transition-colors" aria-label="Facebook">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 bg-[#444] rounded-full flex items-center justify-center hover:bg-[#9b2c2c] transition-colors" aria-label="Instagram">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" stroke="currentColor" strokeWidth="2"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke="currentColor" strokeWidth="2"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="currentColor" strokeWidth="2"/></svg>
              </a>
              <a href="#" className="w-10 h-10 bg-[#444] rounded-full flex items-center justify-center hover:bg-[#9b2c2c] transition-colors" aria-label="Pinterest">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.372-12 12 0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 bg-[#444] rounded-full flex items-center justify-center hover:bg-[#9b2c2c] transition-colors" aria-label="YouTube">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
            <form className="flex gap-2" action="/newsletter" method="POST">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg bg-[#333] border-none text-white placeholder-[#888] focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
                required
              />
              <button type="submit" className="px-4 py-2 bg-[#d4af37] text-[#9b2c2c] font-semibold rounded-lg hover:bg-[#c49f2e] transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-[#444] pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#aaa] text-sm">
              &copy; {currentYear} Chellam Textile. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-[#aaa]">
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link href="/refund" className="hover:text-white transition-colors">Refund Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}