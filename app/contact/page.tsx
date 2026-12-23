import ContactDetails from '@/components/ContactDetails';

export const metadata = { title: 'Contact STEC' };

export default function Page() {
  return (
    <>
      <header className="page-hero">
        <p className="eyebrow">Contact us</p>
        <h1>Talk to our technical team.</h1>
        <p className="lead">For product selection, service enquiries, parts and project requirements.</p>
      </header>
      <div className="page-body">
        <div className="content-grid">
          <section>
            <h2>Start with the right conversation.</h2>
            <p>Share what you know about the application. If the technical details are not yet available, our team can help identify the information needed.</p>
            <a className="button" href="mailto:director@seepheephe.co.za">Email our team</a>
          </section>
          <ContactDetails />
        </div>
      </div>
    </>
  );
}
