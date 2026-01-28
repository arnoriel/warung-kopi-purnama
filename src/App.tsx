import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Coffee, 
  MapPin, 
  Clock, 
  Phone, 
  Star, 
  Utensils, 
  Wifi, 
  CreditCard, 
  ArrowRight, 
  Menu as MenuIcon,
  X
} from 'lucide-react';

// --- Components ---

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="px-3 py-1 text-xs font-semibold tracking-wider text-white uppercase bg-purnama-brown rounded-full">
    {children}
  </span>
);

const SectionTitle = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div className="mb-12 text-center">
    <motion.span 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-sm font-bold tracking-[0.2em] text-purnama-accent uppercase"
    >
      {subtitle}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 }}
      className="mt-2 text-4xl md:text-5xl font-serif font-bold text-purnama-dark"
    >
      {title}
    </motion.h2>
    <div className="w-24 h-1 mx-auto mt-6 bg-purnama-gold rounded-full" />
  </div>
);

// --- Main App ---

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Sejarah', href: '#history' },
    { name: 'Menu', href: '#menu' },
    { name: 'Suasana', href: '#ambience' },
    { name: 'Lokasi', href: '#location' },
  ];

  return (
    <div className="min-h-screen font-sans bg-purnama-cream text-purnama-dark selection:bg-purnama-gold selection:text-white overflow-x-hidden">
      
      {/* --- Navbar --- */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-4' : 'bg-transparent py-6'}`}>
        <div className="container px-6 mx-auto flex justify-between items-center">
          <a href="#" className="font-serif text-2xl font-bold tracking-tight text-purnama-dark flex items-center gap-2">
            <Coffee className="w-6 h-6 text-purnama-gold" />
            <span>PURNAMA</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-sm font-medium hover:text-purnama-accent transition-colors">
                {link.name}
              </a>
            ))}
            <a href="#location" className="px-6 py-2 bg-purnama-dark text-white text-sm font-medium rounded-full hover:bg-purnama-brown transition-colors">
              Kunjungi Kami
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-lg py-4 flex flex-col items-center space-y-4 md:hidden">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* --- Hero Section --- */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background with Parallax */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1559496417-e7f25cb247f3?q=80&w=2000&auto=format&fit=crop" 
            alt="Old Coffee Shop Vibe" 
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-purnama-dark/80 via-purnama-dark/40 to-transparent" />
        </div>

        <motion.div 
          style={{ opacity: heroOpacity, y: heroY }}
          className="relative z-10 text-center px-6 max-w-4xl mx-auto text-white"
        >
          <Badge>EST. 1930</Badge>
          <h1 className="mt-6 text-5xl md:text-7xl font-serif font-bold leading-tight">
            Cita Rasa Legendaris <br />
            <span className="text-purnama-gold italic">Kota Bandung</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light">
            "Chang Chong Se" — Silakan Mencoba. Menikmati secangkir nostalgia dan roti srikaya resep leluhur di jantung Braga.
          </p>
          <div className="mt-10 flex flex-col md:flex-row gap-4 justify-center">
            <a href="#menu" className="px-8 py-4 bg-purnama-gold text-purnama-dark font-bold rounded-full hover:bg-white transition-all flex items-center justify-center gap-2">
              Lihat Menu Andalan <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </header>

      {/* --- History Section --- */}
      <section id="history" className="py-24 bg-white relative">
         
        <div className="container px-6 mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                {/* Image Placeholder - Replace with Real Historical Photo */}
                <img 
                  src="https://d1r9hss9q19p18.cloudfront.net/uploads/2019/09/2-1.jpg" 
                  alt="Interior Klasik Warung Kopi Purnama" 
                  className="rounded-lg shadow-2xl sepia-[0.3]"
                />
                <div className="absolute -bottom-6 -right-6 bg-purnama-cream p-6 rounded-lg shadow-xl border border-purnama-brown/20 max-w-xs">
                  <p className="text-purnama-dark font-serif italic">"Harapan akan keberuntungan yang terus bersinar seperti bulan purnama."</p>
                </div>
              </div>
            </motion.div>

            <motion.div
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.8 }}
            >
              <h3 className="text-purnama-accent font-bold tracking-widest uppercase mb-2">Sejarah Kami</h3>
              <h2 className="text-4xl font-serif font-bold text-purnama-dark mb-6">Dari "Chang Chong Se" ke Purnama</h2>
              <div className="prose text-gray-600 space-y-4">
                <p>
                  Didirikan pada tahun <strong>1930</strong> oleh Jong A Tong, seorang perantau dari Medan, kami bermula dengan nama <em>"Chang Chong Se"</em>. Kini, tongkat estafet telah sampai ke tangan generasi keempat, Aldi Yonas.
                </p>
                <p>
                  Nama <strong>"Purnama"</strong> lahir di tahun 1960-an, sebuah simbol harapan yang tak pernah padam. Hingga hari ini, kami tetap mempertahankan lokasi, interior, dan resep asli yang sama selama hampir satu abad.
                </p>
                <div className="flex gap-4 mt-6">
                  <div className="flex flex-col">
                    <span className="text-3xl font-serif font-bold text-purnama-gold">90+</span>
                    <span className="text-sm text-gray-500">Tahun Berdiri</span>
                  </div>
                  <div className="w-px bg-gray-300 mx-2" />
                  <div className="flex flex-col">
                    <span className="text-3xl font-serif font-bold text-purnama-gold">4</span>
                    <span className="text-sm text-gray-500">Generasi</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- Signature Menu --- */}
      <section id="menu" className="py-24 bg-purnama-cream">
        <div className="container px-6 mx-auto">
          <SectionTitle title="Menu Legendaris" subtitle="Resep Asli Sejak 1930" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Menu Item 1 */}
            <MenuCard 
              image="https://i.gojekapi.com/darkroom/gofood-indonesia/v2/images/uploads/a4d917be-4f4c-4fce-b490-9effc3a7af4b_Go-Biz_20210714_112030.jpeg"
              title="Roti Selai Srikaya"
              desc="Menu paling ikonik. Roti lembut tebal dengan selai srikaya homemade resep turun-temurun."
              tags={['Must Try', 'Homemade']}
            />
             {/* Menu Item 2 */}
             <MenuCard 
              image="https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop"
              title="Kopi Susu Purnama"
              desc="Campuran Arabika & Robusta dari Kopi Aroma. Disajikan tubruk dengan susu kental manis."
              tags={['Signature', 'Authentic']}
            />
             {/* Menu Item 3 */}
             <MenuCard 
              image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSwx408QDfqx_Y_Oy_dfhqY5vKgVFfBwLr8g&s"
              title="Nasi Rawon"
              desc="Pilihan makanan berat favorit pengunjung untuk sarapan atau makan siang yang mengenyangkan."
              tags={['Heavy Meal']}
            />
          </div>

          <div className="mt-12 p-6 bg-white rounded-xl border border-purnama-brown/20 flex items-start gap-4 shadow-sm max-w-2xl mx-auto">
            <div className="bg-red-100 p-2 rounded-full text-red-600">
              <Utensils className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-purnama-dark text-lg">Catatan Kuliner</h4>
              <p className="text-gray-600 text-sm mt-1">
                Kami menyajikan variasi menu yang beragam. Harap dicatat bahwa kami juga menyediakan menu <strong>non-halal</strong> (ham, sekba, bakut). Pengunjung Muslim disarankan bertanya kepada staf kami yang ramah saat memesan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- Ambience & Facilities --- */}
      <section id="ambience" className="py-24 bg-purnama-dark text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purnama-gold/10 rounded-full blur-3xl" />
        <div className="container px-6 mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
                Vibe 1930-an dengan <br/> Kenyamanan Modern
              </h2>
              <p className="text-white/80 text-lg mb-8 font-light">
                Masuk ke Warung Kopi Purnama seperti masuk ke kapsul waktu. Langit-langit tinggi, lantai ubin klasik, dan furnitur jati asli menciptakan suasana kolonial yang kental.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <FeatureItem icon={<Wifi />} title="Free Wi-Fi" desc="Tetap terkoneksi" />
                <FeatureItem icon={<CreditCard />} title="Pembayaran Digital" desc="QRIS & Card accepted" />
                <FeatureItem icon={<Coffee />} title="Area Indoor/Outdoor" desc="Pilih suasana nyama-mu" />
                <FeatureItem icon={<Star />} title="Heritage Spot" desc="Bangunan cagar budaya" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <img src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=600&auto=format&fit=crop" className="rounded-2xl transform translate-y-8 shadow-xl" alt="Ambience 1" />
               <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600&auto=format&fit=crop" className="rounded-2xl transform -translate-y-8 shadow-xl" alt="Ambience 2" />
            </div>
          </div>
        </div>
      </section>

      {/* --- Testimonials --- */}
      <section className="py-20 bg-white">
        <div className="container px-6 mx-auto text-center">
           <Star className="w-8 h-8 text-purnama-gold mx-auto mb-4 fill-current" />
           <h2 className="text-3xl font-serif font-bold text-purnama-dark mb-12">Kata Mereka</h2>
           
           <div className="grid md:grid-cols-3 gap-8">
             <TestimonialCard 
                quote="Tempat klasik penuh kenangan. Roti srikaya dan kopi susunya sederhana tapi sangat memuaskan."
                author="Pengunjung Setia"
             />
             <TestimonialCard 
                quote="Vibes-nya sangat old-school. Berasa balik ke zaman dulu. Cocok banget buat sarapan santai di akhir pekan."
                author="Local Guide"
             />
             <TestimonialCard 
                quote="Salah satu permata kuliner Bandung. Wajib mampir kalau ke daerah Braga/Alun-alun."
                author="Food Blogger"
             />
           </div>
        </div>
      </section>

      {/* --- Footer & Info --- */}
      <footer id="location" className="bg-purnama-dark text-white pt-20 pb-10 border-t border-white/10">
        <div className="container px-6 mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-2">
               <h3 className="text-2xl font-serif font-bold mb-6 text-purnama-gold">Warung Kopi Purnama</h3>
               <p className="text-white/70 max-w-sm mb-6">
                 Melestarikan cita rasa dan sejarah sejak 1930. Tempat di mana cerita masa lalu bertemu dengan kenikmatan secangkir kopi hari ini.
               </p>
               <div className="flex gap-4">
                 <SocialButton icon={<Star />} /> {/* Placeholder for Socials */}
               </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 border-b border-white/10 pb-2 inline-block">Jam Operasional</h4>
              <ul className="space-y-4 text-white/80">
                <li className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-purnama-gold" />
                  <span>Setiap Hari: 06.30 – 22.00 WIB</span>
                </li>
                <li className="text-sm text-white/50 italic">
                  *Disarankan datang lebih pagi saat akhir pekan
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 border-b border-white/10 pb-2 inline-block">Kontak & Lokasi</h4>
              <ul className="space-y-4 text-white/80">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-purnama-gold shrink-0 mt-1" />
                  <span>Jl. Alkateri No.22, Braga, Kec. Sumur Bandung, Kota Bandung</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-purnama-gold" />
                  <span>+62 811-2131-930</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center text-white/40 text-sm">
            <p>&copy; {new Date().getFullYear()} Warung Kopi Purnama. Tribute Design.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- Helper Components ---

function MenuCard({ image, title, desc, tags }: { image: string, title: string, desc: string, tags: string[] }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="bg-white rounded-xl overflow-hidden shadow-lg shadow-purnama-brown/10 group"
    >
      <div className="h-48 overflow-hidden relative">
        <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute top-4 left-4 flex gap-2">
          {tags.map(tag => (
            <span key={tag} className="px-2 py-1 bg-white/90 backdrop-blur text-xs font-bold text-purnama-dark rounded-md shadow-sm">
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold font-serif text-purnama-dark mb-2">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
      </div>
    </motion.div>
  );
}

function FeatureItem({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="p-2 bg-purnama-gold/20 text-purnama-gold rounded-lg">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-white">{title}</h4>
        <p className="text-xs text-white/60">{desc}</p>
      </div>
    </div>
  );
}

function TestimonialCard({ quote, author }: { quote: string, author: string }) {
  return (
    <div className="bg-purnama-cream p-8 rounded-xl relative">
      <div className="text-4xl text-purnama-gold/30 absolute top-4 left-4 font-serif">"</div>
      <p className="text-gray-700 italic mb-6 relative z-10">{quote}</p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gray-300 rounded-full overflow-hidden">
             <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${author}`} alt="Avatar" />
        </div>
        <div>
          <h5 className="font-bold text-sm text-purnama-dark">{author}</h5>
          <div className="flex text-purnama-gold text-xs">
            <Star className="w-3 h-3 fill-current" />
            <Star className="w-3 h-3 fill-current" />
            <Star className="w-3 h-3 fill-current" />
            <Star className="w-3 h-3 fill-current" />
            <Star className="w-3 h-3 fill-current" />
          </div>
        </div>
      </div>
    </div>
  );
}

function SocialButton({ icon }: { icon: React.ReactNode }) {
  return (
    <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-purnama-gold hover:text-purnama-dark transition-all">
      {icon}
    </a>
  );
}

export default App;