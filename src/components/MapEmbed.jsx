import { useState, useEffect } from 'react';

export default function MapEmbed() {
  const [mapUrl, setMapUrl] = useState('');

  useEffect(() => {
    // Default to New York
    const defaultUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215393969204!2d-73.98784492416415!3d40.7484409713896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1712345678901!5m2!1sen!2sus";

    // Try to get user's location for personalized map
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const customUrl = `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1500!2d${longitude}!3d${latitude}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus!4v1712345678901!5m2!1sen!2sus`;
          setMapUrl(customUrl);
        },
        () => {
          // Fallback to default if location access denied
          setMapUrl(defaultUrl);
        }
      );
    } else {
      setMapUrl(defaultUrl);
    }
  }, []);

  return (
    <div className="h-full w-full rounded-lg overflow-hidden shadow-lg">
      <iframe
        src={mapUrl || "map.html"}
        className="w-full h-full border-none"
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}