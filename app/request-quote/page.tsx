import ContactDetails from '@/components/ContactDetails';

export const metadata = { title: 'Request a Quote' };

export default function Page() {
  return (
    <>
      <header className="page-hero">
        <p className="eyebrow">Industrial enquiries</p>
        <h1>Request a quotation.</h1>
        <p className="lead">Contact STEC directly for pricing, availability and technical assistance.</p>
      </header>
      <div className="page-body">
        <div className="content-grid">
          <section>
            <h2>Tell us what you need.</h2>
            <p>Email your requirements, including the pump model, application, quantity or technical specifications where available. Our team will assist you directly.</p>
            <a className="button" href="mailto:director@seepheephe.co.za?subject=STEC%20quotation%20request">Email a quotation request</a>
          </section>
          <ContactDetails />
        </div>
      </div>
    </>
  );
}
