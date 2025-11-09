import React from 'react';

function GoogleMap() {
  const address = '109A Rowell Road, Singapore 208033';
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    address
  )}&output=embed`;

  return (
    <div className="w-full h-[500px] rounded-lg overflow-hidden shadow-md">
      <iframe
        src={mapUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Google Map - 109A Rowell Road"
      ></iframe>
    </div>
  );
}

export default GoogleMap;
