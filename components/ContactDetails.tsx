export default function ContactDetails() {
  return (
    <section>
      <p className="eyebrow">Direct contact</p>
      <h3>Telephone</h3>
      <a className="text-link" href="tel:+27784966714">+27 78 496 6714</a>
      <h3 style={{ marginTop: 30 }}>Email</h3>
      <a className="text-link" style={{ overflowWrap: 'anywhere' }} href="mailto:director@seepheephe.co.za">director@seepheephe.co.za</a>
      <h3 style={{ marginTop: 30 }}>WhatsApp</h3>
      <a className="text-link" href="https://wa.me/27784966714">Message STEC on WhatsApp →</a>
    </section>
  );
}
