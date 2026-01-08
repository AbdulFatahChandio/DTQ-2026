import React, { useState } from "react";

export default function QuranSurvey() {
  const GREEN = "#0d580f"; // ONLY THEME COLOR

  // Set page title and favicon
  React.useEffect(() => {
    document.title =
      "Quran Understanding - Ramadan 2026 | Transform Your Spiritual Journey";

    let link = document.querySelector("link[rel='icon']");
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }

    link.href = "https://cdn-icons-png.flaticon.com/512/2232/2232688.png";
  }, []);

  const [formData, setFormData] = useState({
    readEntireQuran: "",
    wantToRead: "",
    interestedInProgram: "",
    location: "",
    otherLocation: "",
    name: "",
    mobile: "",
    education: "",
    profession: "",
    age: "",
    address: "",
    shareWithOthers: false,
  });

  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [imageLoaded, setImageLoaded] = useState(false);

  // const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbztCO4bSaMNt95xVSqXtM8EA6OUIuXAPeSHN9FQWkoGJ5ZHhDfTueQmEOadbbFLxPIOQg/exec";

  // Preload background image (FIXED)
  React.useEffect(() => {
    const img = new Image();
    img.src = "/background.webp";
    img.onload = () => setImageLoaded(true);
    img.onerror = () => setImageLoaded(true);

    const timeout = setTimeout(() => setImageLoaded(true), 1200);
    return () => clearTimeout(timeout);
  }, []);

  const handleRadioChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (field === "interestedInProgram" && value === "Yes") {
      setShowLocationDropdown(true);
    } else if (field === "interestedInProgram" && value === "No") {
      setShowLocationDropdown(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e) => {
    setFormData((prev) => ({ ...prev, shareWithOthers: e.target.checked }));
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.mobile) {
      setErrorMessage("Please fill in Name and Mobile number");
      setTimeout(() => setErrorMessage(""), 4000);
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      setSubmitted(true);

      setTimeout(() => {
        setFormData({
          readEntireQuran: "",
          wantToRead: "",
          interestedInProgram: "",
          location: "",
          otherLocation: "",
          name: "",
          mobile: "",
          education: "",
          profession: "",
          age: "",
          address: "",
          shareWithOthers: false,
        });
        setShowLocationDropdown(false);
        setSubmitted(false);
      }, 3000);
    } catch (error) {
      console.error("Error submitting form:", error);
      setErrorMessage("Failed to submit form. Please try again.");
      setTimeout(() => setErrorMessage(""), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const SelectedBtn =
    "bg-[#0d580f] text-white border-[#0d580f] shadow-lg transform -translate-y-1";
  const NormalBtn =
    "bg-white border-gray-300 hover:border-[#0d580f] hover:shadow-md";

  return (
    <div className="min-h-screen relative py-4 sm:py-8 px-3 sm:px-4">
      {/* Loading Screen */}
      {!imageLoaded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: GREEN }}
        >
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white mb-4" />
            <p className="text-white text-xl font-semibold">Loading...</p>
          </div>
        </div>
      )}

      {/* Fixed Background Image */}
      <div
        className={`fixed inset-0 z-0 bg-cover bg-center bg-fixed transition-opacity duration-500 ${
          imageLoaded ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundImage: imageLoaded ? "url(/background.webp)" : "none",
          backgroundColor: GREEN,
          willChange: "transform",
        }}
      />

      {/* Soft overlay (green tint) */}
      <div className="fixed inset-0 z-0 bg-black/25" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="text-white p-6 sm:p-8 text-center">
          <p className="text-base sm:text-lg mb-2 opacity-90 tracking-wide">
            Ready to Understand
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold my-3 sm:my-4 drop-shadow-lg">
            THE QUR&apos;AN
          </h1>
          <p className="text-lg sm:text-xl opacity-90 mb-3">this Ramadan?</p>
          <div className="mt-4 pt-4 border-t border-white/30">
            <p className="text-lg sm:text-xl md:text-2xl font-semibold opacity-95">
              Open for Males &amp; Females
            </p>
          </div>

          {/* Video Section (NO BACKGROUND) */}
          <div className="mt-6 flex justify-center">
            <div className="rounded-lg overflow-hidden shadow-2xl">
              <video
                // src="/video.mp4"
                src="/DTQ.mp4"
                controls
                preload="metadata"
                playsInline
                className="
                  object-cover
                  w-[200px] h-[300px]
                  sm:w-[280px] sm:h-[420px]
                  md:w-[320px] md:h-[480px]
                  lg:w-[400px] lg:h-[600px]
                "
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="p-4 sm:p-8 bg-white/95 backdrop-blur-sm rounded-xl mx-4 sm:mx-8 mb-8 shadow-xl">
          <p className="text-red-600">
            *Only your name and phone number are required to proceed.
          </p>

          {/* Question 1 */}
          <div className="mb-6 sm:mb-8 mt-4">
            <label className="block text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
              Have you ever read or listened to the entire Holy Quran (Surah
              Fatiha to An-Nas) with translation?
            </label>
            <div className="flex gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => handleRadioChange("readEntireQuran", "Yes")}
                className={`flex-1 p-3 sm:p-4 rounded-lg border-2 text-center cursor-pointer transition-all font-bold text-base sm:text-lg ${
                  formData.readEntireQuran === "Yes" ? SelectedBtn : NormalBtn
                }`}
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => handleRadioChange("readEntireQuran", "No")}
                className={`flex-1 p-3 sm:p-4 rounded-lg border-2 text-center cursor-pointer transition-all font-bold text-base sm:text-lg ${
                  formData.readEntireQuran === "No" ? SelectedBtn : NormalBtn
                }`}
              >
                No
              </button>
            </div>
          </div>

          {/* Question 2 */}
          <div className="mb-6 sm:mb-8">
            <label className="block text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
              Do you want to read and listen to the entire Holy Quran with
              translation?
            </label>
            <div className="flex gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => handleRadioChange("wantToRead", "Yes")}
                className={`flex-1 p-3 sm:p-4 rounded-lg border-2 text-center cursor-pointer transition-all font-bold text-base sm:text-lg ${
                  formData.wantToRead === "Yes" ? SelectedBtn : NormalBtn
                }`}
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => handleRadioChange("wantToRead", "No")}
                className={`flex-1 p-3 sm:p-4 rounded-lg border-2 text-center cursor-pointer transition-all font-bold text-base sm:text-lg ${
                  formData.wantToRead === "No" ? SelectedBtn : NormalBtn
                }`}
              >
                No
              </button>
            </div>
          </div>

          {/* Question 3 */}
          <div className="mb-6 sm:mb-8">
            <label className="block text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
              Are you interested in participating in the "Quran Translation"
              program with Taraweeh during the nights of Ramadan?
            </label>
            <div className="flex gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => handleRadioChange("interestedInProgram", "Yes")}
                className={`flex-1 p-3 sm:p-4 rounded-lg border-2 text-center cursor-pointer transition-all font-bold text-base sm:text-lg ${
                  formData.interestedInProgram === "Yes" ? SelectedBtn : NormalBtn
                }`}
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => handleRadioChange("interestedInProgram", "No")}
                className={`flex-1 p-3 sm:p-4 rounded-lg border-2 text-center cursor-pointer transition-all font-bold text-base sm:text-lg ${
                  formData.interestedInProgram === "No" ? SelectedBtn : NormalBtn
                }`}
              >
                No
              </button>
            </div>
          </div>

          {/* Location Dropdown */}
          {showLocationDropdown && (
            <div className="mb-6 sm:mb-8 animate-fadeIn">
              <label className="block text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
                Select Your Location
              </label>
              <select
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                className="w-full p-3 sm:p-4 border-2 border-gray-300 rounded-lg focus:border-[#0d580f] focus:outline-none transition-all text-sm sm:text-base"
              >
                <option value="">Choose a location...</option>
               <option value="Abdullah Shah Ghazi Goth">Abdullah Shah Ghazi Goth</option>
<option value="Al Hira New Society">Al Hira New Society</option>
<option value="Capital Society">Capital Society</option>
<option value="Chappal Suncity">Chappal Suncity</option>
<option value="Daniyal Tower">Daniyal Tower</option>
<option value="Falcon Complex">Falcon Complex</option>
<option value="Garden Safoora Goth">Safoora Goth</option>
<option value="Gulstane e Jauhar">Gulstane e Jauhar</option>
<option value="Hansa Society">Hansa Society</option>
<option value="KESC Society">KESC Society</option>
<option value="Malir Cantt">Malir Cantt</option>
<option value="Malir Model Colony">Malir Model Colony</option>
<option value="Mehran Banglows">Mehran Banglows</option>
<option value="Police Society">Police Society & Rafi Premiere</option>
<option value="Ramzan Gabool Goth">Ramzan Gabool Goth</option>
<option value="Saadi Town">Saadi Town/Garden </option>
<option value="Sachal Goth">Sachal Goth</option>
<option value="Sanoober Tower">Sanoober Tower</option>
<option value="Sumaira Banglows">Sumaira Banglows</option>
<option value="Sunlay">Sunlay Safari</option>
<option value="Other">Other</option>
              </select>

              {formData.location === "Other" && (
                <input
                  type="text"
                  name="otherLocation"
                  value={formData.otherLocation}
                  onChange={handleInputChange}
                  placeholder="Please specify your location"
                  className="w-full p-3 sm:p-4 border-2 border-gray-300 rounded-lg mt-3 sm:mt-4 focus:border-[#0d580f] focus:outline-none transition-all text-sm sm:text-base"
                />
              )}
            </div>
          )}

          {/* Personal Information */}
          <div className="border-t-2 border-gray-200 pt-6 sm:pt-8 mt-6 sm:mt-8">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
              Personal Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {[
                { label: "Name", name: "name", type: "text" },
                { label: "Mobile", name: "mobile", type: "tel" },
                { label: "Education", name: "education", type: "text" },
                { label: "Profession/Occupation", name: "profession", type: "text" },
                { label: "Age", name: "age", type: "number" },
                { label: "Address", name: "address", type: "text" },
              ].map((f) => (
                <div key={f.name}>
                  <label className="block text-gray-900 font-bold mb-2 text-base sm:text-lg">
                    {f.label}
                  </label>
                  <input
                    type={f.type}
                    name={f.name}
                    value={formData[f.name]}
                    onChange={handleInputChange}
                    className="w-full p-2.5 sm:p-3 border-2 border-gray-300 rounded-lg focus:border-[#0d580f] focus:outline-none transition-all text-sm sm:text-base"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Share Checkbox */}
          <div className="mt-6 sm:mt-8 bg-[#0d580f]/5 border-2 border-[#0d580f]/20 rounded-lg p-4">
            <label className="flex items-start cursor-pointer group">
              <input
                type="checkbox"
                checked={formData.shareWithOthers}
                onChange={handleCheckboxChange}
                className="mt-1 w-5 h-5 border-gray-300 rounded accent-[#0d580f] focus:ring-2 focus:ring-[#0d580f]"
              />
              <span className="ml-3 text-sm sm:text-base text-gray-700 group-hover:text-[#0d580f] transition-colors">
                <strong>Share with Friends and Family</strong> - Help spread the
                word about this blessed opportunity to understand the Quran
                during Ramadan
              </span>
            </label>
          </div>

          {/* Submit Button (GREEN ONLY) */}
          <div className="mt-6 sm:mt-8">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={`w-full text-white py-3 sm:py-4 px-6 sm:px-8 rounded-lg text-base sm:text-lg font-semibold transform transition-all shadow-lg hover:shadow-xl ${
                isSubmitting
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#0d580f] hover:bg-[#0d580f] hover:scale-105"
              }`}
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </button>
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="mt-4 p-3 sm:p-4 bg-red-100 border-2 border-red-500 text-red-700 rounded-lg text-center font-semibold animate-fadeIn text-sm sm:text-base">
              ⚠️ {errorMessage}
            </div>
          )}

          {/* Success Message */}
          {submitted && (
            <div className="mt-4 p-3 sm:p-4 bg-[#0d580f]/10 border-2 border-[#0d580f] text-[#0d580f] rounded-lg text-center font-semibold animate-fadeIn text-sm sm:text-base">
              ✓ Survey submitted successfully! JazakAllah Khair
            </div>
          )}

          {/* Program Information */}
          <div className="bg-[#0d580f]/5 p-4 sm:p-6 rounded-lg sm:rounded-xl mt-6 sm:mt-8 border-2 border-[#0d580f]/20">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">
              About Our Taraweeh Program
            </h3>
            <div className="space-y-2 sm:space-y-3 text-gray-700 text-sm sm:text-base">
              <p className="leading-relaxed">
                <span className="font-semibold text-[#0d580f]">What:</span> During
                this blessed month of Ramadan, we offer a special Taraweeh
                program where the entire Quran will be recited with translation
                and brief explanation.
              </p>
              <p className="leading-relaxed">
                <span className="font-semibold text-[#0d580f]">How:</span> Each
                night, we will recite a portion of the Quran in Taraweeh prayers,
                followed by its translation in Urdu, along with a brief tafseer
                (explanation) to help you understand the meaning and context.
              </p>
              <p className="leading-relaxed">
                <span className="font-semibold text-[#0d580f]">When:</span> Every
                night during Ramadan after Isha prayer.
              </p>
              <p className="leading-relaxed">
                <span className="font-semibold text-[#0d580f]">Goal:</span> By the
                end of Ramadan, you will have listened to and understood the
                complete Quran, enriching your spiritual journey and connection
                with Allah&apos;s words.
              </p>

              <div className="mt-4 pt-4 border-t-2 border-[#0d580f]/25">
                <p className="leading-relaxed">
                  <span className="font-semibold text-[#0d580f]">📍 Address:</span>{" "}
              Eden Banquet & Hall, near Rimjhim Tower Saadi Town Road, Gulshan E Azeem Sector 35 A Gulzar E Hijri Scheme 33, Karachi
                </p>
                <p className="leading-relaxed mt-2">
                  <span className="font-semibold text-[#0d580f]">
                    👥 Arrangement:
                  </span>{" "}
                  Separate seating for Males and Females
                </p>
              </div>

              <div className="mt-4 pt-4 border-t-2 border-[#0d580f]/25 bg-white/70 rounded-lg p-4">
                <p className="font-bold text-[#0d580f] text-base sm:text-lg mb-2">
                  📹 For details about Taraweeh, please watch the video above
                </p>
                <p className="font-bold text-[#0d580f] text-base sm:text-lg">
                  📱 For more information, visit or contact us on WhatsApp
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky WhatsApp Button (GREEN ONLY) */}
      <a
        href="https://wa.me/+923299281966"
        //  href="https://wa.me/yourwhatsappnumberhere"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#0d580f] hover:bg-[#0d580f] text-white rounded-full p-4 shadow-2xl transition-all transform hover:scale-110 z-50 flex items-center gap-3"
        aria-label="Contact on WhatsApp"
      >
        <svg className="w-8 h-8" 
        fill="currentColor" 
        viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
        03299281966
        {/* <span className="font-semibold">03299281966</span> */}
      </a>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-in;
        }
      `}</style>
    </div>
  );
}








// import React, { useState } from 'react';

// export default function QuranSurvey() {
//   // Set page title and favicon
//   React.useEffect(() => {
//   document.title =
//     "Quran Understanding - Ramadan 2026 | Transform Your Spiritual Journey";

//   let link = document.querySelector("link[rel='icon']");
//   if (!link) {
//     link = document.createElement("link");
//     link.rel = "icon";
//     document.head.appendChild(link);
//   }

//   // 📘 Book Icon
//   link.href = "https://cdn-icons-png.flaticon.com/512/2232/2232688.png";
// }, []);

//   const [formData, setFormData] = useState({
//     readEntireQuran: '',
//     wantToRead: '',
//     interestedInProgram: '',
//     location: '',
//     otherLocation: '',
//     name: '',
//     mobile: '',
//     education: '',
//     profession: '',
//     age: '',
//     address: '',
//     shareWithOthers: false
//   });

//   const [showLocationDropdown, setShowLocationDropdown] = useState(false);
//   const [submitted, setSubmitted] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [errorMessage, setErrorMessage] = useState('');
//   const [imageLoaded, setImageLoaded] = useState(false);

//   // Use environment variable for security
//   const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

//   // Preload background image with error handling
//   React.useEffect(() => {
//     <div
//   className="fixed inset-0 z-0 bg-cover bg-center transition-opacity duration-700"
//   style={{
//     backgroundImage: "url('/background.webp')",
//     backgroundColor: '#1e3a8a'
//   }}
// />

//     // img.onload = () => setImageLoaded(true);
//     // img.onerror = () => {
//     //   console.error('Background image failed to load');
//     //   setImageLoaded(true); // Show page anyway
//     // };
    
//     // Fallback: force show page after 3 seconds
//     const timeout = setTimeout(() => {
//       setImageLoaded(true);
//     }, 0);
    
//     return () => clearTimeout(timeout);
//   }, []);

//   const handleRadioChange = (field, value) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
    
//     if (field === 'interestedInProgram' && value === 'Yes') {
//       setShowLocationDropdown(true);
//     } else if (field === 'interestedInProgram' && value === 'No') {
//       setShowLocationDropdown(false);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleCheckboxChange = (e) => {
//     setFormData(prev => ({ ...prev, shareWithOthers: e.target.checked }));
//   };

//   const handleSubmit = async () => {
//     // Validate only Name and Mobile fields
//     if (!formData.name || !formData.mobile) {
//       setErrorMessage('Please fill in Name and Mobile number');
//       setTimeout(() => setErrorMessage(''), 4000);
//       return;
//     }

//     setIsSubmitting(true);
//     setErrorMessage('');

//     try {
//       const response = await fetch(GOOGLE_SCRIPT_URL, {
//         method: 'POST',
//         mode: 'no-cors',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(formData)
//       });

//       // Note: no-cors mode doesn't allow reading the response
//       // We assume success if no error is thrown
//       setSubmitted(true);
      
//       // Reset form after successful submission
//       setTimeout(() => {
//         setFormData({
//           readEntireQuran: '',
//           wantToRead: '',
//           interestedInProgram: '',
//           location: '',
//           otherLocation: '',
//           name: '',
//           mobile: '',
//           education: '',
//           profession: '',
//           age: '',
//           address: '',
//           shareWithOthers: false
//         });
//         setShowLocationDropdown(false);
//         setSubmitted(false);
//       }, 3000);

//     } catch (error) {
//       console.error('Error submitting form:', error);
//       setErrorMessage('Failed to submit form. Please try again.');
//       setTimeout(() => setErrorMessage(''), 3000);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <div className="min-h-screen relative py-4 sm:py-8 px-3 sm:px-4">
//       {/* Loading Screen */}
//       {!imageLoaded && (
//         <div className="fixed inset-0 z-50 bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
//           <div className="text-center">
//             <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white mb-4"></div>
//             <p className="text-white text-xl font-semibold">Loading...</p>
//           </div>
//         </div>
//       )}

//       {/* Fixed Background Image with optimization */}
//       <div 
//         className={`fixed inset-0 z-0 bg-cover bg-center bg-fixed transition-opacity duration-500 ${
//           imageLoaded ? 'opacity-100' : 'opacity-0'
//         }`}
//         style={{
//           backgroundImage: imageLoaded ? 'url(/background.webp  )' : 'none',
//           backgroundColor: '#1e3a8a',
//           willChange: 'transform'
//         }}
//       />
      
//       {/* Overlay */}
//       {/* <div className="fixed inset-0 z-0 bg-gradient-to-br from-purple-900/40 to-blue-900/40" /> */}

//       {/* Content */}
//       <div className="relative z-10 max-w-4xl mx-auto rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden">
//         {/* Header */}
//         <div className=" from-blue-900 to-indigo-800 text-white p-6 sm:p-8 text-center">
//           <p className="text-base sm:text-lg mb-2 opacity-90 tracking-wide">Ready to Understand</p>
//           <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold my-3 sm:my-4 drop-shadow-lg">THE QUR'AN</h1>
//           <p className="text-lg sm:text-xl opacity-90 mb-3">this Ramadan?</p>
//           <div className="mt-4 pt-4 border-t border-white/30">
//             <p className="text-lg sm:text-xl md:text-2xl font-semibold opacity-95">
//               Open for Males & Females
//             </p>
//           </div>
          
//           {/* Video Section - Inside Header with lazy loading */}
//           <div className="mt-6 flex justify-center">
//             <div className="rounded-lg overflow-hidden shadow-2xl bg-gray-900">
//               <video
//   src="/video.mp4"
//   controls
//   preload="metadata"
//   playsInline
//   className="
//     object-cover
//     w-[200px] h-[300px]
//     sm:w-[280px] sm:h-[420px]
//     md:w-[320px] md:h-[480px]
//     lg:w-[400px] lg:h-[600px]
//     bg-black
//   "
// >
//   Your browser does not support the video tag.
// </video>


  
//             </div>
//           </div>
//         </div>

//         {/* Form Section */}
//         <div className="p-4 sm:p-8 bg-white/95 backdrop-blur-sm rounded-xl mx-4 sm:mx-8 mb-8 shadow-xl">

//         {/* required fields info */}
//         <p style={{ color: 'red' }}>*Only your name and phone number are required to proceed.</p>
//           {/* Question 1 */}
//           <div className="mb-6 sm:mb-8">
//             <label className="block text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
//               Have you ever read or listened to the entire Holy Quran (Surah Fatiha to An-Nas) with translation?
//             </label>
//             <div className="flex gap-3 sm:gap-4">
//               <button
//                 type="button"
//                 onClick={() => handleRadioChange('readEntireQuran', 'Yes')}
//                 className={`flex-1 p-3 sm:p-4 rounded-lg border-2 text-center cursor-pointer transition-all font-bold text-base sm:text-lg ${
//                   formData.readEntireQuran === 'Yes' 
//                     ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white border-purple-600 shadow-lg transform -translate-y-1' 
//                     : 'bg-gray-50 border-gray-300 hover:border-purple-400'
//                 }`}
//               >
//                 Yes
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleRadioChange('readEntireQuran', 'No')}
//                 className={`flex-1 p-3 sm:p-4 rounded-lg border-2 text-center cursor-pointer transition-all font-bold text-base sm:text-lg ${
//                   formData.readEntireQuran === 'No' 
//                     ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white border-purple-600 shadow-lg transform -translate-y-1' 
//                     : 'bg-gray-50 border-gray-300 hover:border-purple-400'
//                 }`}
//               >
//                 No
//               </button>
//             </div>
//           </div>

//           {/* Question 2 */}
//           <div className="mb-6 sm:mb-8">
//             <label className="block text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
//               Do you want to read and listen to the entire Holy Quran with translation?
//             </label>
//             <div className="flex gap-3 sm:gap-4">
//               <button
//                 type="button"
//                 onClick={() => handleRadioChange('wantToRead', 'Yes')}
//                 className={`flex-1 p-3 sm:p-4 rounded-lg border-2 text-center cursor-pointer transition-all font-bold text-base sm:text-lg ${
//                   formData.wantToRead === 'Yes' 
//                     ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white border-purple-600 shadow-lg transform -translate-y-1' 
//                     : 'bg-gray-50 border-gray-300 hover:border-purple-400'
//                 }`}
//               >
//                 Yes
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleRadioChange('wantToRead', 'No')}
//                 className={`flex-1 p-3 sm:p-4 rounded-lg border-2 text-center cursor-pointer transition-all font-bold text-base sm:text-lg ${
//                   formData.wantToRead === 'No' 
//                     ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white border-purple-600 shadow-lg transform -translate-y-1' 
//                     : 'bg-gray-50 border-gray-300 hover:border-purple-400'
//                 }`}
//               >
//                 No
//               </button>
//             </div>
//           </div>

//           {/* Question 3 */}
//           <div className="mb-6 sm:mb-8">
//             <label className="block text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
//               Are you interested in participating in the "Quran Translation" program with Taraweeh during the nights of Ramadan?
//             </label>
//             <div className="flex gap-3 sm:gap-4">
//               <button
//                 type="button"
//                 onClick={() => handleRadioChange('interestedInProgram', 'Yes')}
//                 className={`flex-1 p-3 sm:p-4 rounded-lg border-2 text-center cursor-pointer transition-all font-bold text-base sm:text-lg ${
//                   formData.interestedInProgram === 'Yes' 
//                     ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white border-purple-600 shadow-lg transform -translate-y-1' 
//                     : 'bg-gray-50 border-gray-300 hover:border-purple-400'
//                 }`}
//               >
//                 Yes
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleRadioChange('interestedInProgram', 'No')}
//                 className={`flex-1 p-3 sm:p-4 rounded-lg border-2 text-center cursor-pointer transition-all font-bold text-base sm:text-lg ${
//                   formData.interestedInProgram === 'No' 
//                     ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white border-purple-600 shadow-lg transform -translate-y-1' 
//                     : 'bg-gray-50 border-gray-300 hover:border-purple-400'
//                 }`}
//               >
//                 No
//               </button>
//             </div>
//           </div>

//           {/* Location Dropdown */}
//           {showLocationDropdown && (
//             <div className="mb-6 sm:mb-8 animate-fadeIn">
//               <label className="block text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
//                 Select Your Location
//               </label>
//               <select
//                 name="location"
//                 value={formData.location}
//                 onChange={handleInputChange}
//                 className="w-full p-3 sm:p-4 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none transition-all text-sm sm:text-base"
//               >
//                 <option value="">Choose a location...</option>
//                 <option value="Gulshan e Hadeed Phase 1">Gulshan e Hadeed Phase 1</option>
//                 <option value="Gulshan e Hadeed Phase 2">Gulshan e Hadeed Phase 2</option>
//                 <option value="Steel Town">Steel Town</option>
//                 <option value="Other">Other</option>
//               </select>

//               {formData.location === 'Other' && (
//                 <input
//                   type="text"
//                   name="otherLocation"
//                   value={formData.otherLocation}
//                   onChange={handleInputChange}
//                   placeholder="Please specify your location"
//                   className="w-full p-3 sm:p-4 border-2 border-gray-300 rounded-lg mt-3 sm:mt-4 focus:border-purple-600 focus:outline-none transition-all text-sm sm:text-base"
//                 />
//               )}
//             </div>
//           )}

//           {/* Personal Information */}
//           <div className="border-t-2 border-gray-200 pt-6 sm:pt-8 mt-6 sm:mt-8">
//             <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Personal Information</h3>
            
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
//               <div>
//                 <label className="block text-gray-900 font-bold mb-2 text-base sm:text-lg">Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleInputChange}
//                   className="w-full p-2.5 sm:p-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none transition-all text-sm sm:text-base"
//                 />
//               </div>

//               <div>
//                 <label className="block text-gray-900 font-bold mb-2 text-base sm:text-lg">Mobile</label>
//                 <input
//                   type="tel"
//                   name="mobile"
//                   value={formData.mobile}
//                   onChange={handleInputChange}
//                   className="w-full p-2.5 sm:p-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none transition-all text-sm sm:text-base"
//                 />
//               </div>

//               <div>
//                 <label className="block text-gray-900 font-bold mb-2 text-base sm:text-lg">Education</label>
//                 <input
//                   type="text"
//                   name="education"
//                   value={formData.education}
//                   onChange={handleInputChange}
//                   className="w-full p-2.5 sm:p-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none transition-all text-sm sm:text-base"
//                 />
//               </div>

//               <div>
//                 <label className="block text-gray-900 font-bold mb-2 text-base sm:text-lg">Profession/Occupation</label>
//                 <input
//                   type="text"
//                   name="profession"
//                   value={formData.profession}
//                   onChange={handleInputChange}
//                   className="w-full p-2.5 sm:p-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none transition-all text-sm sm:text-base"
//                 />
//               </div>

//               <div>
//                 <label className="block text-gray-900 font-bold mb-2 text-base sm:text-lg">Age</label>
//                 <input
//                   type="number"
//                   name="age"
//                   value={formData.age}
//                   onChange={handleInputChange}
//                   className="w-full p-2.5 sm:p-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none transition-all text-sm sm:text-base"
//                 />
//               </div>

//               <div>
//                 <label className="block text-gray-900 font-bold mb-2 text-base sm:text-lg">Address</label>
//                 <input
//                   type="text"
//                   name="address"
//                   value={formData.address}
//                   onChange={handleInputChange}
//                   className="w-full p-2.5 sm:p-3 border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none transition-all text-sm sm:text-base"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Share Checkbox */}
//           <div className="mt-6 sm:mt-8 bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
//             <label className="flex items-start cursor-pointer group">
//               <input
//                 type="checkbox"
//                 checked={formData.shareWithOthers}
//                 onChange={handleCheckboxChange}
//                 className="mt-1 w-5 h-5 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
//               />
//               <span className="ml-3 text-sm sm:text-base text-gray-700 group-hover:text-purple-700 transition-colors">
//                 <strong>Share with Friends and Family</strong> - Help spread the word about this blessed opportunity to understand the Quran during Ramadan
//               </span>
//             </label>
//           </div>

//           {/* Submit Button */}
//           <div className="mt-6 sm:mt-8">
//             <button
//               type="button"
//               onClick={handleSubmit}
//               disabled={isSubmitting}
//               className={`w-full text-white py-3 sm:py-4 px-6 sm:px-8 rounded-lg text-base sm:text-lg font-semibold transform transition-all shadow-lg hover:shadow-xl ${
//                 isSubmitting 
//                   ? 'bg-gray-400 cursor-not-allowed' 
//                   : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 hover:scale-105'
//               }`}
//             >
//               {isSubmitting ? 'Submitting...' : 'Submit'}
//             </button>
//           </div>

//           {/* Error Message */}
//           {errorMessage && (
//             <div className="mt-4 p-3 sm:p-4 bg-red-100 border-2 border-red-500 text-red-700 rounded-lg text-center font-semibold animate-fadeIn text-sm sm:text-base">
//               ⚠️ {errorMessage}
//             </div>
//           )}

//           {/* Success Message */}
//           {submitted && (
//             <div className="mt-4 p-3 sm:p-4 bg-green-100 border-2 border-green-500 text-green-700 rounded-lg text-center font-semibold animate-fadeIn text-sm sm:text-base">
//               ✓ Survey submitted successfully! JazakAllah Khair
//             </div>
//           )}

//           {/* Program Information - After Submit */}
//           <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 sm:p-6 rounded-lg sm:rounded-xl mt-6 sm:mt-8 border-2 border-purple-200">
//             <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">About Our Taraweeh Program</h3>
//             <div className="space-y-2 sm:space-y-3 text-gray-700 text-sm sm:text-base">
//               <p className="leading-relaxed">
//                 <span className="font-semibold text-purple-700">What:</span> During this blessed month of Ramadan, we offer a special Taraweeh program where the entire Quran will be recited with translation and brief explanation.
//               </p>
//               <p className="leading-relaxed">
//                 <span className="font-semibold text-purple-700">How:</span> Each night, we will recite a portion of the Quran in Taraweeh prayers, followed by its translation in Urdu, along with a brief tafseer (explanation) to help you understand the meaning and context.
//               </p>
//               <p className="leading-relaxed">
//                 <span className="font-semibold text-purple-700">When:</span> Every night during Ramadan after Isha prayer.
//               </p>
//               <p className="leading-relaxed">
//                 <span className="font-semibold text-purple-700">Goal:</span> By the end of Ramadan, you will have listened to and understood the complete Quran, enriching your spiritual journey and connection with Allah's words.
//               </p>
              
//               {/* Address Section */}
//               <div className="mt-4 pt-4 border-t-2 border-purple-300">
//                 <p className="leading-relaxed">
//                   <span className="font-semibold text-purple-700">📍 Address:</span> E-Complex College Auditorium, near Khayber Store, Gulshan e Hadeed Phase 1
//                 </p>
//                 <p className="leading-relaxed mt-2">
//                   <span className="font-semibold text-purple-700">👥 Arrangement:</span> Separate seating for Males and Females
//                 </p>
//               </div>
              
//               {/* Contact Section */}
//               <div className="mt-4 pt-4 border-t-2 border-purple-300 bg-white/50 rounded-lg p-4">
//                 <p className="font-bold text-purple-800 text-base sm:text-lg mb-2">
//                   📹 For details about Taraweeh, please watch the video above
//                 </p>
//                 <p className="font-bold text-purple-800 text-base sm:text-lg">
//                   📱 For more information, visit or contact us on WhatsApp
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Sticky WhatsApp Button */}
//       <a
//         // href="https://wa.me/yourwhatsappnumberhere"
//         target="_blank"
//         rel="noopener noreferrer"
//         className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-2xl transition-all transform hover:scale-110 z-50"
//         aria-label="Contact on WhatsApp"
//       >
//         <svg 
//           className="w-8 h-8" 
//           fill="currentColor" 
//           viewBox="0 0 24 24"
//         >
//           <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
//         </svg>
//         03313609709
//       </a>

//       <style jsx>{`
//         @keyframes fadeIn {
//           from { opacity: 0; transform: translateY(-10px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         .animate-fadeIn {
//           animation: fadeIn 0.3s ease-in;
//         }
//       `}</style>
//     </div>
//   );
// }