function Footer() {
  return (
    <footer className="bg-brand-blue py-8 text-white">
      <div className="container">
        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between text-sm">
          <div className="flex flex-col mb-4 md:mb-0">
            <div className="pb-1">UEN No: 202520113D</div>
            <div>EA License No: 25C2955</div>
          </div>
          <div className="flex flex-col md:text-right">
            <div className="pb-1">
              Copyright © {new Date().getFullYear()} All Rights Reserved.
            </div>
            <div>Site Credits: Bhushan Mohite</div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
