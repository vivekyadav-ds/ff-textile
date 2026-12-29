import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  X,
} from "lucide-react";

const businessName = "F.F TEXTILES";
const whatsappNumber = "919839096179";
const whatsappLink = (message) =>
  `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
const imageUrl = (id, width = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=88`;
const fallbackImage = imageUrl("photo-1610030469983-98e550d6193c", 1400);

const categories = [
  { name: "Banarasi Sarees", note: "The poetry of a woven classic", image: "photo-1610030469983-98e550d6193c", number: "01" },
  { name: "Silk Collection", note: "A richness all their own", image: "photo-1606800052052-a08af7148866", number: "02" },
  { name: "Bridal Collection", note: "For the grandest of days", image: "photo-1539109136881-3be0616acf4b", number: "03" },
  { name: "Designer Fabrics", note: "Tradition, with a new point of view", image: "photo-1617627143750-d86bc21e42bb", number: "04" },
  { name: "Festive Collection", note: "Made for every gathering", image: "photo-1529139574466-a303027c1d8b", number: "05" },
  { name: "Premium Dress Materials", note: "Made for what comes next", image: "photo-1566174053879-31528523f8ae", number: "06" },
];

const products = [
  { name: "Royal Banarasi Silk", category: "Banarasi Sarees", story: "A timeless Banarasi expression", image: "photo-1610030469983-98e550d6193c", position: "center 35%" },
  { name: "Crimson Heritage Saree", category: "Bridal Collection", story: "A heritage-inspired bridal edit", image: "photo-1606800052052-a08af7148866", position: "center 43%" },
  { name: "Ivory Premium Organza", category: "Designer Fabrics", story: "A study in colour and drape", image: "photo-1566174053879-31528523f8ae", position: "center 40%" },
  { name: "Zari Elegance Collection", category: "Silk Collection", story: "Tradition expressed in fine detail", image: "photo-1529139574466-a303027c1d8b", position: "center 42%" },
  { name: "Floral Designer Fabric", category: "Designer Fabrics", story: "A contemporary point of view", image: "photo-1617627143750-d86bc21e42bb", position: "center 34%" },
  { name: "Velvet Bridal Collection", category: "Bridal Collection", story: "A little celebration in every fold", image: "photo-1539109136881-3be0616acf4b", position: "center 45%" },
  { name: "Festive Silk Edit", category: "Festive Collection", story: "A celebration in colour and texture", image: "photo-1606800052052-a08af7148866", position: "center 50%" },
  { name: "Premium Dress Material Edit", category: "Premium Dress Materials", story: "A versatile canvas for new creations", image: "photo-1566174053879-31528523f8ae", position: "center 56%" },
];

const rise = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
};

function Eyebrow({ children, light = false }) {
  return <p className={`eyebrow${light ? " eyebrow-light" : ""}`}>{children}</p>;
}

function Photo({ id, alt, width = 1400, position, className = "" }) {
  return (
    <img
      className={className}
      src={imageUrl(id, width)}
      alt={alt}
      loading="lazy"
      style={position ? { objectPosition: position } : undefined}
      onError={(event) => {
        event.currentTarget.onerror = null;
        event.currentTarget.src = fallbackImage;
      }}
    />
  );
}

function App() {
  const [activeFilter, setActiveFilter] = useState("All sarees");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!selectedProduct) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setSelectedProduct(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProduct]);

  const shownProducts =
    activeFilter === "All sarees"
      ? products
      : products.filter((product) => product.category === activeFilter);

  const navigateTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleEnquiry = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const phoneDigits = phone.replace(/\D/g, "");
    const interest = String(formData.get("interest") || "Wholesale saree collections");
    const message = String(formData.get("message") || "").trim();

    if (!name || phoneDigits.length < 10 || phoneDigits.length > 14 || !message) {
      setFormStatus("Please enter your name, a valid 10–14 digit phone number, and enquiry.");
      return;
    }

    const enquiry = [
      `Hello ${businessName},`,
      `My name is ${name}.`,
      `My phone number is ${phone}.`,
      `I am interested in: ${interest}.`,
      `My enquiry: ${message}`,
    ].join("\n");
    window.open(whatsappLink(enquiry), "_blank", "noopener,noreferrer");
    setFormStatus("Your message is ready in WhatsApp. Review it and tap send.");
  };

  return (
    <div className="site-shell">
      <div className="announcement">
        <span>A MAU TEXTILE HOUSE · FOR THE BUSINESS OF BEAUTIFUL</span>
        <span className="announcement-place"><MapPin size={13} /> MAU, UTTAR PRADESH, INDIA</span>
      </div>

      <header className={`site-header${scrolled ? " header-scrolled" : ""}`}>
        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav className={`nav-links${menuOpen ? " nav-open" : ""}`} aria-label="Main navigation">
          <button onClick={() => navigateTo("home")}>Home</button>
          <button onClick={() => navigateTo("collections")}>Collections</button>
          <button onClick={() => navigateTo("wholesale")}>Wholesale</button>
          <button onClick={() => navigateTo("story")}>Our story</button>
          <button onClick={() => navigateTo("contact")}>Contact</button>
        </nav>
        <button className="wordmark" onClick={() => navigateTo("home")} aria-label="F.F TEXTILES home">
          <span className="wordmark-monogram">F<span>.</span>F</span>
          <span className="wordmark-title">TEXTILES</span>
        </button>
        <a
          className="header-cta"
          href={whatsappLink(`Hello ${businessName}, I'd like to enquire about wholesale collections.`)}
          target="_blank"
          rel="noreferrer"
        >
          <span>Wholesale enquiry</span><ArrowUpRight size={18} />
        </a>
        <button className="mobile-collection" onClick={() => navigateTo("collections")} aria-label="Explore collections"><ArrowDown size={20} /></button>
      </header>

      <main>
        <section className="hero" id="home">
          <Photo
            id="1610030469983-98e550d6193c"
            width={2400}
            alt="Premium Indian saree fashion in rich traditional colour"
            className="hero-image"
          />
          <div className="hero-veil" />
          <div className="hero-frame" />
          <div className="hero-topline"><span>F.F TEXTILES</span><span>MAU · UTTAR PRADESH, INDIA</span></div>
          <motion.div className="hero-content" initial="hidden" animate="visible" variants={rise}>
            <Eyebrow light>THREADS OF TRADITION</Eyebrow>
            <h1>Threads of<br /><em>Tradition.</em><br />Woven for<br />Tomorrow.</h1>
            <p className="hero-subtitle">Discover an exquisite world of textiles, timeless designs, and premium fabric collections.</p>
            <div className="hero-actions">
              <button className="button button-champagne" onClick={() => navigateTo("collections")}>Explore collection <ArrowRight size={19} /></button>
              <button className="button button-outline" onClick={() => navigateTo("wholesale")}>Wholesale enquiry <ArrowUpRight size={19} /></button>
            </div>
          </motion.div>
          <div className="hero-bottomline"><span>01 — 06</span><span>TEXTURE · COLOUR · CRAFT</span><button onClick={() => navigateTo("collections")}>SCROLL TO DISCOVER <ArrowDown size={16} /></button></div>
          <div className="hero-side-caption">ELEGANCE WOVEN IN EVERY THREAD</div>
        </section>

        <div className="marquee-band" aria-label="Sarees for every occasion">
          <div className="marquee-track"><span>THE ART OF THE DRAPE</span><i>✳</i><span>MADE FOR YOUR NEXT CHAPTER</span><i>✳</i><span>TRADITION, REIMAGINED</span><i>✳</i><span>THE ART OF THE DRAPE</span><i>✳</i><span>MADE FOR YOUR NEXT CHAPTER</span><i>✳</i></div>
        </div>

        <section className="collections-section section-pad" id="collections">
          <div className="section-topline"><span>01 / A WORLD IN EVERY WEAVE</span><span>THE COLLECTIONS</span></div>
          <div className="collections-intro">
            <div><Eyebrow>THE F.F TEXTILES EDIT</Eyebrow><h2>Made for your<br /><em>point of view.</em></h2></div>
            <p>From timeless sarees to expressive fabrics, discover collections to inspire retailers, boutiques, and textile enthusiasts.</p>
          </div>
          <div className="category-grid">
            {categories.map((category, index) => (
              <motion.button
                className={`category-card category-card-${index + 1}`}
                key={category.name}
                onClick={() => {
                  setActiveFilter(category.name);
                  navigateTo("featured");
                }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.14 }}
                variants={rise}
                transition={{ delay: (index % 2) * 0.06 }}
              >
                <Photo id={category.image} width={1300} alt={`${category.name} saree collection`} />
                <span className="category-shade" />
                <span className="category-number">{category.number}<i> / 06</i></span>
                <span className="category-caption"><small>{category.note}</small><strong>{category.name}</strong></span>
                <span className="category-arrow"><ArrowUpRight size={21} /></span>
              </motion.button>
            ))}
          </div>
          <div className="collection-bottomline"><span>F.F TEXTILES · MAU, INDIA</span><span>A COLLECTION TO COME BACK TO <ArrowRight size={15} /></span></div>
        </section>

        <section className="featured-section section-pad" id="featured">
          <div className="featured-heading">
            <div><div className="section-topline"><span>02 / THE COLLECTION</span><span>FOR RETAILERS &amp; BOUTIQUES</span></div><Eyebrow>PRODUCT PREVIEW</Eyebrow><h2>Explore the<br /><em>F.F collection.</em></h2></div>
            <p>Discover a preview of sarees, fabrics, and dress materials. Connect with us to ask about wholesale details.</p>
          </div>
          <div className="filter-toolbar" role="group" aria-label="Filter sarees by collection">
            {["All sarees", ...categories.map(({ name }) => name)].map((filter) => (
              <button key={filter} className={`filter-button${activeFilter === filter ? " filter-selected" : ""}`} onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter}>
                {filter}
              </button>
            ))}
          </div>
          <motion.div className="featured-grid" layout>
            <AnimatePresence mode="popLayout">
              {shownProducts.map((product, index) => (
                <motion.article
                  className="featured-product"
                  key={product.name}
                  layout
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: .97 }}
                  transition={{ duration: .36, delay: index * .035 }}
                >
                  <button className="featured-image-button" onClick={() => setSelectedProduct(product)} aria-label={`View ${product.name}`}>
                    <Photo id={product.image} width={1100} alt={product.name} position={product.position} />
                    <span className="image-index">MAU EDIT · 0{index + 1}</span>
                    <span className="image-open"><ArrowUpRight size={20} /></span>
                  </button>
                  <div className="featured-product-meta">
                    <div><span className="product-category">{product.category}</span><h3>{product.name}</h3><p>{product.story}</p></div>
                    <span className="wholesale-only">WHOLESALE<br />ENQUIRY</span>
                  </div>
                  <a className="product-whatsapp-link" href={whatsappLink(`Hello ${businessName}, I am interested in the ${product.name} (${product.category}). Please share current availability and wholesale details.`)} target="_blank" rel="noreferrer">Enquire about this saree <ArrowRight size={17} /></a>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
          <p className="demo-caption">Collection styles and photography are illustrative website-demo content. Please contact F.F TEXTILES for current product availability and wholesale information.</p>
        </section>

        <section className="story-section" id="story">
          <div className="story-image">
            <Photo id="1529139574466-a303027c1d8b" width={1800} alt="A vivid editorial view of Indian saree style" />
            <span className="story-image-label">A CLOSER LOOK AT THE ART OF DRESSING</span>
            <div className="story-image-number">M<br /><i>·</i></div>
          </div>
          <div className="story-copy">
            <div className="section-topline"><span>03 / OUR POINT OF VIEW</span><span>F.F TEXTILES</span></div>
            <Eyebrow>ROOTED IN MAU · MADE FOR EVERYWHERE</Eyebrow>
            <h2>Tradition Woven<br />Into <em>Every Thread</em></h2>
            <span className="story-rule" />
            <p>A saree is more than a silhouette. It’s a feeling carried from one moment to the next—the quiet confidence of a familiar weave, the joy of a colour that feels entirely your own.</p>
            <p>At F.F TEXTILES, every fabric tells a story of elegance, craftsmanship, and timeless style. Explore a curated collection designed to inspire retailers, boutiques, and textile enthusiasts.</p>
            <button className="text-link" onClick={() => navigateTo("contact")}>Get to know our collection <ArrowRight size={17} /></button>
            <span className="story-signature">Elegance woven in every thread.</span>
          </div>
        </section>

        <section className="interlude-section">
          <span className="interlude-mark">“</span>
          <p>A saree doesn’t simply dress a moment.<br /><em>It becomes part of the memory.</em></p>
          <span className="interlude-caption">THE F.F TEXTILES POINT OF VIEW</span>
        </section>

        <section className="wholesale-section" id="wholesale">
          <Photo id="1539109136881-3be0616acf4b" width={2200} alt="An elegant fashion editorial in deep festive tones" className="wholesale-image" />
          <div className="wholesale-shade" />
          <div className="wholesale-frame" />
          <div className="wholesale-content">
            <Eyebrow light>FOR RETAILERS, BOUTIQUES &amp; TEXTILE BUYERS</Eyebrow>
            <h2>Your Next Bestselling<br /><em>Collection Starts Here.</em></h2>
            <p>Explore our textile catalogue and connect with us for wholesale enquiries and product details.</p>
            <a className="button button-champagne wholesale-cta" href={whatsappLink(`Hello ${businessName}, I would like to enquire about wholesale saree collections. Please share product details.`)} target="_blank" rel="noreferrer">
              Contact for wholesale <ArrowUpRight size={20} />
            </a>
            <span className="wholesale-note">A DIRECT LINE TO F.F TEXTILES</span>
          </div>
          <div className="wholesale-edition"><span>THE WHOLESALE EDIT</span><span>04 / 06</span></div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="contact-heading">
            <div className="section-topline"><span>05 / SAY HELLO</span><span>YOUR NEXT COLLECTION STARTS HERE</span></div>
            <Eyebrow>LET’S BEGIN A CONVERSATION</Eyebrow>
            <h2>Good things<br />start with <em>hello.</em></h2>
            <p>Have a question about our saree collections or wholesale enquiries? We’re just a message away.</p>
          </div>
          <div className="contact-content">
            <div className="contact-information">
              <span className="contact-brand">F.F TEXTILES</span>
              <a className="contact-line" href="tel:+919839096179"><span className="contact-icon"><Phone size={20} /></span><span><small>CALL US</small>+91 98390 96179</span><ArrowUpRight size={17} /></a>
              <a className="contact-line" href={whatsappLink(`Hello ${businessName}, I'd like to learn about your saree collections.`)} target="_blank" rel="noreferrer"><span className="contact-icon"><MessageCircle size={20} /></span><span><small>WHATSAPP</small>Start a conversation</span><ArrowUpRight size={17} /></a>
              <a className="contact-line" href="https://maps.google.com/?q=Mau%2C+Uttar+Pradesh%2C+India" target="_blank" rel="noreferrer"><span className="contact-icon"><MapPin size={20} /></span><span><small>FIND US</small>Mau, Uttar Pradesh, India</span><ArrowUpRight size={17} /></a>
              <a className="contact-whatsapp-button" href={whatsappLink(`Hello ${businessName}, I would like to enquire about your wholesale saree collection.`)} target="_blank" rel="noreferrer">Message us on WhatsApp <ArrowUpRight size={20} /></a>
              <span className="contact-location-note">A TEXTILE DESTINATION IN MAU</span>
            </div>
            <div className="contact-form-panel">
              <div className="form-topline"><span>AN ENQUIRY, JUST FOR YOU</span><Sparkles size={17} /></div>
              <form className="contact-form" onSubmit={handleEnquiry}>
                <label><span>Your name <i>*</i></span><input name="name" type="text" autoComplete="name" placeholder="How should we address you?" maxLength={80} required /></label>
                <label><span>Phone number <i>*</i></span><input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. 98390 96179" pattern="[0-9+() -]{10,18}" title="Enter a phone number with 10 to 14 digits." required /></label>
                <label><span>What are you looking for?</span><span className="select-shell"><select name="interest" defaultValue=""><option value="" disabled>Select a collection</option>{categories.map((category) => <option key={category.name} value={category.name}>{category.name}</option>)}<option value="Wholesale enquiry">Wholesale enquiry</option></select><ChevronDown size={17} /></span></label>
                <label><span>Your message <i>*</i></span><textarea name="message" rows="3" placeholder="Tell us what you have in mind..." maxLength={1000} required /></label>
                <button className="button button-dark" type="submit">Continue to WhatsApp <ArrowUpRight size={18} /></button>
                <p className={`form-status${formStatus ? " form-status-active" : ""}`} aria-live="polite">{formStatus || "Your message will open in WhatsApp for you to review and send."}</p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-topline"><span>F.F TEXTILES</span><span>MAU · UTTAR PRADESH · INDIA</span></div>
        <div className="footer-main">
          <div className="footer-brand">
            <button className="footer-wordmark" onClick={() => navigateTo("home")}><span>F.F</span><small>TEXTILES</small></button>
            <p>Threads of tradition.<br />Woven for tomorrow.</p>
          </div>
          <div className="footer-column"><span>DISCOVER</span><button onClick={() => navigateTo("collections")}>The collections</button><button onClick={() => navigateTo("featured")}>Featured sarees</button><button onClick={() => navigateTo("story")}>Our story</button></div>
          <div className="footer-column"><span>FOR YOUR BUSINESS</span><button onClick={() => navigateTo("wholesale")}>Wholesale enquiries</button><button onClick={() => navigateTo("contact")}>Contact our team</button><a href="tel:+919839096179">+91 98390 96179</a></div>
          <a className="footer-contact-link" href={whatsappLink(`Hello ${businessName}, I'd like to connect about your wholesale textile collections.`)} target="_blank" rel="noreferrer"><span>HAVE SOMETHING IN MIND?</span><strong>Let’s talk <ArrowUpRight size={21} /></strong><small>MESSAGE US ON WHATSAPP</small></a>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} F.F TEXTILES</span><span>PRODUCT IMAGERY IS PRESENTED FOR WEBSITE-PROPOSAL PURPOSES.</span><button onClick={() => navigateTo("home")}>BACK TO TOP ↑</button></div>
      </footer>

      <a className="floating-whatsapp" href={whatsappLink(`Hello ${businessName}, I would like to enquire about your wholesale collections.`)} target="_blank" rel="noreferrer" aria-label="Contact F.F TEXTILES on WhatsApp"><MessageCircle size={20} /><span>WhatsApp us</span><ArrowUpRight size={16} /></a>

      <AnimatePresence>
        {selectedProduct && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProduct(null); }}>
            <motion.div className="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{ opacity: 0, y: 25, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 15, scale: .98 }}>
              <button className="modal-close" onClick={() => setSelectedProduct(null)} aria-label="Close product details"><X size={22} /></button>
              <div className="modal-image"><Photo id={selectedProduct.image} width={1200} alt={selectedProduct.name} /></div>
              <div className="modal-copy"><Eyebrow>{selectedProduct.category}</Eyebrow><h2 id="modal-title">{selectedProduct.name}</h2><p>{selectedProduct.story}. This is an illustrative collection preview; please enquire for current availability and wholesale details.</p><span className="modal-wholesale"><Check size={16} /> WHOLESALE ENQUIRY</span><a className="button button-dark" href={whatsappLink(`Hello ${businessName}, I am interested in ${selectedProduct.name} from the ${selectedProduct.category} collection. Please share current availability and wholesale details.`)} target="_blank" rel="noreferrer" onClick={() => setSelectedProduct(null)}>Enquire about this saree <ArrowUpRight size={18} /></a></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
