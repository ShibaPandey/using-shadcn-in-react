import Company from "./footer/Company";
import ContactUs from "./footer/ContactUs";
import FooterBar from "./footer/FooterBar";
import QuickLink from "./footer/QuickLink";
import Service from "./footer/Service";

const Footer = () => {
  return (
    <>
      <footer className="bg-background  text-primary  pt-12 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <Company />
            {/* Quick Links */}
            <QuickLink />
            {/* Services */}
            <Service />
            {/* Contact */}
            <ContactUs />
          </div>
          <FooterBar />
        </div>
      </footer>
    </>
  );
};

export default Footer;
