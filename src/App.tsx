import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MapPin, 
  Star, 
  Scale, 
  Users, 
  Award, 
  ChevronRight, 
  Menu, 
  X,
  Gavel,
  Briefcase,
  MessageSquare,
  Building2,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SERVICES = [
  {
    id: 1,
    title: 'Αστικό Δίκαιο',
    description: 'Ολοκληρωμένη νομική υποστήριξη σε υποθέσεις ενοχικού, εμπραγμάτου και κληρονομικού δικαίου.',
    icon: <Scale className="w-8 h-8" />
  },
  {
    id: 2,
    title: 'Οικογενειακό Δίκαιο',
    description: 'Εξειδικευμένη διαχείριση ευαίσθητων οικογενειακών ζητημάτων, διαζυγίων και επιμέλειας τέκνων.',
    icon: <Users className="w-8 h-8" />
  },
  {
    id: 3,
    title: 'Δίκαιο Ακινήτων',
    description: 'Νομικός έλεγχος, αγοραπωλησίες, μισθώσεις και διαχείριση ακίνητης περιουσίας με ασφάλεια.',
    icon: <Building2 className="w-8 h-8" />
  },
  {
    id: 4,
    title: 'Εμπορικό Δίκαιο',
    description: 'Συμβουλευτική υποστήριξη επιχειρήσεων, συστάσεις εταιρειών και εμπορικές συμβάσεις.',
    icon: <Briefcase className="w-8 h-8" />
  }
];

const REVIEWS = [
  {
    id: 1,
    name: 'Γιώργος Π.',
    rating: 5,
    text: 'Εξαιρετική επαγγελματίας, με βαθιά γνώση του αντικειμένου. Με βοήθησε σε μια δύσκολη υπόθεση με απόλυτη επιτυχία.'
  },
  {
    id: 2,
    name: 'Μαρία Κ.',
    rating: 5,
    text: 'Αξιόπιστη και πάντα διαθέσιμη να λύσει κάθε απορία. Το γραφείο λειτουργεί με άψογο επαγγελματισμό.'
  },
  {
    id: 3,
    name: 'Νίκος Λ.',
    rating: 5,
    text: 'Άψογοι επαγγελματίες. Η Φωτεινή και οι συνεργάτες της εμπνέουν σιγουριά από την πρώτη στιγμή.'
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('home')}>
            <Gavel className={`w-8 h-8 ${scrolled ? 'text-slate-800' : 'text-white'}`} />
            <div className="flex flex-col">
              <span className={`text-lg font-bold font-serif leading-tight ${scrolled ? 'text-slate-800' : 'text-white'}`}>
                Φωτεινή Σπ. Μάστορη
              </span>
              <span className={`text-[10px] uppercase tracking-[0.2em] ${scrolled ? 'text-slate-500' : 'text-slate-300'}`}>
                & Συνεργάτες
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {['home', 'about', 'services', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`text-sm font-medium uppercase tracking-wider transition-colors hover:text-amber-600 ${
                  scrolled ? 'text-slate-600' : 'text-white'
                }`}
              >
                {item === 'home' ? 'Αρχική' : 
                 item === 'about' ? 'Το Γραφείο' : 
                 item === 'services' ? 'Υπηρεσίες' : 'Επικοινωνία'}
              </button>
            ))}
            <a 
              href="tel:2102284121"
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                scrolled 
                  ? 'bg-slate-800 text-white hover:bg-slate-700' 
                  : 'bg-white text-slate-800 hover:bg-slate-100'
              }`}
            >
              210 2284121
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? (
              <X className={scrolled ? 'text-slate-800' : 'text-white'} />
            ) : (
              <Menu className={scrolled ? 'text-slate-800' : 'text-white'} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-white shadow-xl py-6 px-4 md:hidden flex flex-col gap-4"
            >
              {['home', 'about', 'services', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-left text-lg font-medium text-slate-800 py-2 border-b border-slate-100"
                >
                  {item === 'home' ? 'Αρχική' : 
                   item === 'about' ? 'Το Γραφείο μας' : 
                   item === 'services' ? 'Υπηρεσίες' : 'Επικοινωνία'}
                </button>
              ))}
              <a 
                href="tel:2102284121"
                className="flex items-center gap-2 text-amber-600 font-bold text-xl py-2"
              >
                <Phone className="w-5 h-5" /> 210 2284121
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=2000" 
            alt="Law Office"
            className="w-full h-full object-cover brightness-[0.3]"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-600/20 border border-amber-600/30 text-amber-400 text-sm font-medium mb-6 backdrop-blur-sm">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>5.0/5 Αξιολόγηση από τους πελάτες μας</span>
            </div>
            <h1 className="text-4xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Κύρος, Εμπιστοσύνη & <br />
              <span className="text-amber-500">Νομική Υπεροχή</span>
            </h1>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Στο Δικηγορικό Γραφείο Φωτεινής Σπ. Μάστορη και Συνεργατών, η ομαδική δουλειά και η προσωπική ενασχόληση αποτελούν τη βάση για την επιτυχή έκβαση κάθε υπόθεσης.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2"
              >
                Επικοινωνήστε μαζί μας <ChevronRight className="w-5 h-5" />
              </button>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Πατησίων+322+Αθήνα+11141"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-lg font-bold text-lg transition-all backdrop-blur-md flex items-center justify-center gap-2"
              >
                <MapPin className="w-5 h-5" /> Βρείτε μας στον Χάρτη
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 cursor-pointer"
          onClick={() => scrollToSection('about')}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=1000" 
                  alt="Professional Law Environment"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-slate-800 text-white p-8 rounded-2xl shadow-xl hidden lg:block">
                <div className="flex items-center gap-4 mb-2">
                  <Award className="w-10 h-10 text-amber-500" />
                  <span className="text-4xl font-bold">5.0</span>
                </div>
                <p className="text-slate-400 text-sm uppercase tracking-widest font-semibold">
                  Βαθμολογία Πελατών
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-amber-600 font-bold uppercase tracking-[0.3em] text-sm mb-4 block">
                Γιατί εμάς
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">
                Προσωπική Ενασχόληση & <br />Απόλυτος Επαγγελματισμός
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Στο γραφείο μας, πιστεύουμε ότι κάθε νομική υπόθεση είναι μοναδική και απαιτεί εξατομικευμένη προσέγγιση. Η Φωτεινή Σπ. Μάστορη και η ομάδα των συνεργατών της δεσμεύονται για την παροχή υπηρεσιών υψηλού επιπέδου, με επίκεντρο τον άνθρωπο και το συμφέρον του.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Η αξιοπιστία μας επιβεβαιώνεται καθημερινά από τους πελάτες μας, οι οποίοι μας περιγράφουν ως "εξαιρετικούς" και "άψογους επαγγελματίες". Δεν προσφέρουμε απλώς νομικές συμβουλές· προσφέρουμε σιγουριά και λύσεις.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-slate-100 rounded-lg text-slate-800">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Άμεση Ανταπόκριση</h4>
                    <p className="text-sm text-slate-500">Είμαστε δίπλα σας σε κάθε βήμα.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-slate-100 rounded-lg text-slate-800">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Ομαδική Δουλειά</h4>
                    <p className="text-sm text-slate-500">Συνεργασία για το βέλτιστο αποτέλεσμα.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Τομείς Δραστηριότητας</h2>
            <div className="w-20 h-1 bg-amber-600 mx-auto mb-6"></div>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Παρέχουμε εξειδικευμένες νομικές υπηρεσίες σε ένα ευρύ φάσμα δικαίου, εξασφαλίζοντας την πληρέστερη δυνατή κάλυψη των αναγκών σας.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-slate-100 group"
              >
                <div className="w-16 h-16 bg-slate-50 rounded-xl flex items-center justify-center text-slate-800 mb-6 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-800/50 rounded-full blur-3xl -ml-48 -mb-48"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="flex justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-amber-500 text-amber-500" />
              ))}
            </div>
            <h2 className="text-4xl font-bold mb-4">Τι λένε οι πελάτες μας</h2>
            <p className="text-slate-400">Η εμπιστοσύνη σας είναι η μεγαλύτερη ανταμοιβή μας.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map((review) => (
              <div key={review.id} className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <p className="text-lg italic text-slate-300 mb-6 leading-relaxed">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center font-bold text-white">
                    {review.name[0]}
                  </div>
                  <span className="font-bold">{review.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-8">Επικοινωνήστε μαζί μας</h2>
              <p className="text-lg text-slate-600 mb-12">
                Είμαστε στη διάθεσή σας για οποιαδήποτε νομική συμβουλή ή διευκρίνιση. Καλέστε μας για να προγραμματίσουμε μια συνάντηση στο γραφείο μας.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-amber-600 flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">Διεύθυνση</h4>
                    <p className="text-slate-600">Πατησίων 322, Αθήνα - Άνω Πατήσια, Τ.Κ. 11141</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-amber-600 flex-shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">Τηλέφωνο</h4>
                    <a href="tel:2102284121" className="text-slate-600 hover:text-amber-600 transition-colors">210 2284121</a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-amber-600 flex-shrink-0">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">Email</h4>
                    <p className="text-slate-600">info@mastori-law.gr</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-[500px] rounded-2xl overflow-hidden shadow-lg border border-slate-200">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3143.468244248446!2d23.7334743!3d38.012586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14a1a2e79679f727%3A0x673003058864870!2zzqDOsc-EzrfPg86vz4nOvSAzMjIsIM6RzrjOrs69zrEgMTExIDQx!5e0!3m2!1sel!2sgr!4v1712290000000!5m2!1sel!2sgr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div className="col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <Gavel className="w-8 h-8 text-amber-500" />
                <div className="flex flex-col">
                  <span className="text-xl font-bold font-serif leading-tight">
                    Φωτεινή Σπ. Μάστορη
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
                    & Συνεργάτες
                  </span>
                </div>
              </div>
              <p className="text-slate-400 leading-relaxed">
                Νομικές υπηρεσίες υψηλού επιπέδου με έμφαση στην αξιοπιστία, την εξειδίκευση και την προσωπική ενασχόληση με κάθε υπόθεση.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Γρήγοροι Σύνδεσμοι</h4>
              <ul className="space-y-4 text-slate-400">
                <li><button onClick={() => scrollToSection('home')} className="hover:text-amber-500 transition-colors">Αρχική</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-amber-500 transition-colors">Το Γραφείο μας</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-amber-500 transition-colors">Υπηρεσίες</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-amber-500 transition-colors">Επικοινωνία</button></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Ωράριο Λειτουργίας</h4>
              <ul className="space-y-4 text-slate-400">
                <li className="flex justify-between">
                  <span>Δευτέρα - Παρασκευή:</span>
                  <span>09:00 - 20:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Σάββατο:</span>
                  <span>Κατόπιν Ραντεβού</span>
                </li>
                <li className="flex justify-between">
                  <span>Κυριακή:</span>
                  <span>Κλειστά</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 text-center text-slate-500 text-sm">
            <p>© {new Date().getFullYear()} Δικηγορικό Γραφείο Φωτεινής Σπ. Μάστορη και Συνεργατών. Με επιφύλαξη παντός δικαιώματος.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
