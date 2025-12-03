const ContactUs = () => {
  return (
    <>
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Contact Us</h3>
        <address className="not-italic text-primary">
          <p>SUNNYSIDE NY </p>
          <p>NEW YORK </p>
          <p className="mt-2">
            Email:{" "}
            <a
              href="shibappandey@gmail.com"
              className="hover:text-white transition"
            >
              shibappandey@gmail.com
            </a>
          </p>
          <p>
            Phone:{" "}
            <a href="tel:6315655576" className="hover:text-white transition">
              +1 6315655576
            </a>
          </p>
        </address>
      </div>
    </>
  );
};

export default ContactUs;
