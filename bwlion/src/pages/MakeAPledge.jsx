import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import hands from  "../assets/image//make-a-pledge-main(1).jpg"


export default function MakeAPledge() {

    const [tab, setTab] = useState("english");
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        gender: 'Male',
        bloodGroup: 'A +ve',
        dateOfBirth: '',
        doorNo: '',
        landmark: '',
        area: '',
        city: '',
        state: '',
        pincode: '',
        relativeName: '',
        relativeEmail: '',
        relativeMobile: ''
    });
    const [loading, setLoading] = useState(false);
    const [notification, setNotification] = useState({ show: false, message: '', type: '' });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setNotification({ show: false, message: '', type: '' });

        try {
            const response = await fetch('http://localhost:5000/api/pledge', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (data.success) {
                setNotification({
                    show: true,
                    message: data.message,
                    type: 'success'
                });
                // Reset form
                setFormData({
                    name: '',
                    email: '',
                    mobile: '',
                    gender: 'Male',
                    bloodGroup: 'A +ve',
                    dateOfBirth: '',
                    doorNo: '',
                    landmark: '',
                    area: '',
                    city: '',
                    state: '',
                    pincode: '',
                    relativeName: '',
                    relativeEmail: '',
                    relativeMobile: ''
                });
            } else {
                setNotification({
                    show: true,
                    message: data.message,
                    type: 'error'
                });
            }
        } catch (error) {
            setNotification({
                show: true,
                message: 'Failed to submit pledge. Please try again.',
                type: 'error'
            });
        } finally {
            setLoading(false);
        }
    };



    return (
        <div className="w-full bg-white">
            {/* 1️⃣ Breadcrumb Section */}
            <div className="w-full bg-white px-4 sm:px-8 md:px-16 lg:px-12 xl:px-48 py-12">
                <div className=" mx-auto">
                    <h1 className="text-3xl font-bold text-gray-800">Make A Pledge</h1>
                    <div className="flex items-center text-sm mt-2">
                        <Link to="/" className="text-blue-600 hover:underline">
                            Home
                        </Link>
                        <span className="mx-2 text-gray-400">{">"}</span>
                        <span className="text-green-600 font-medium">Make A Pledge</span>
                    </div>
                </div>
            </div>

 <div className="bg-white px-4 sm:px-8 md:px-16 lg:px-32 xl:px-48 py-12">
      {/* Notification */}
      {notification.show && (
        <div className={`mb-6 p-4 rounded ${
          notification.type === 'success' 
            ? 'bg-green-100 text-green-800 border border-green-400' 
            : 'bg-red-100 text-red-800 border border-red-400'
        }`}>
          {notification.message}
        </div>
      )}

      {/* Section 1: Tabs */}
      <div className="mb-16">
        {/* Tabs */}
        <div className="flex  space-x-2 mb-4">
          <button
            onClick={() => setTab("kannada")}
            className={`px-4 py-2 border rounded-t-md ${
              tab === "kannada"
                ? "bg-blue-900 text-white"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            ಕನ್ನಡ
          </button>
          <button
            onClick={() => setTab("english")}
            className={`px-4 py-2 border rounded-t-md ${
              tab === "english"
                ? "bg-blue-900 text-white"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            English
          </button>
        </div>

        {/* Content */}
        <div className="border border-gray-400 p-6 rounded-b-md text-gray-700 leading-relaxed">
          {tab === "kannada" ? (
            <div className="flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-1/2"> 
              <h3 className="font-semibold mb-2">ನೀವೇಕೆ ನೇತ್ರದಾನಿಗಳಾಗಬೇಕು?</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li className="flex items-start gap-2">
                        <span className="text-blue-900">👁</span>
                 ನೇತ್ರದಾನ ಮಾಡಲು ವಯಸ್ಸು,ಲಿಂಗ, ಜನಾಂಗ ಮತ್ತು ದೃಷ್ಟಿದೋಷ ಮುಖ್ಯವಲ್ಲ
                </li>
                <li className="flex items-start gap-2">
                        <span className="text-blue-900">👁</span>
                 ನೇತ್ರದಾನವನ್ನು ಎಲ್ಲಾ ಪ್ರಮುಖ ಧರ್ಮಗಳು ಬೆಂಬಲಿಸುತ್ತವೆ.
                </li>
                <li className="flex items-start gap-2">     <span className="text-blue-900">👁</span>
                ಕೆಲವರು ನೇತ್ರದಾನವನ್ನು ದಾನವೆಂದು ಪರಿಗಣಿಸಿದರೆ, ಮತ್ತೆ  ಕೆಲವರು ವೈಯಕ್ತಿಕ ಆಯ್ಕೆಯಂತೆ ನೋಡುತ್ತಾರೆ
                </li>
                 <li className="flex items-start gap-2">     <span className="text-blue-900">👁</span>
              ನೇತ್ರದಾನವು ಉಡುಗೊರೆಯಾಗಿದೆ – ನಿಮಗೆ ಅಥವಾ ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ನೇತ್ರದಾನ ಮಾಡಲು ಯಾವುದೇ ವೆಚ್ಚವಾಗುವುದಿಲ್ಲ
                </li>
                 <li className="flex items-start gap-2">     <span className="text-blue-900">👁</span>
               ನೇತ್ರದಾನ ದೈವಿಕವಾದುದು. ಹೆಚ್ಚಿನ ವಿವರಗಳಿಗೆ FAQ ಸೆಕ್ಷನ್ ಓದುವ ಮೂಲಕ ನೇತ್ರದಾನದ ಬಗ್ಗೆ ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ.
                </li>
              </ul>
            </div>

            <div className="w-full md:w-1/2">
             <h1 className="font-semibold mb-2">ನೇತ್ರದಾನಿಗಳ ಅರ್ಹತೆ</h1>
            <p>ಪ್ರತಿಯೊಬ್ಬರೂ ನೇತ್ರದಾನಿಗಳಾಗಬಹುದು. ನೇತ್ರದಾನಿಯಾಗಲು ಎಲ್ಲರನ್ನು ಪ್ರೋತ್ಸಾಹಿಸಲಾಗುತ್ತದೆ. ಅರ್ಹತೆಯನ್ನು ಮರಣದ ಹತ್ತಿರ ಅಥವಾ ಸಾವಿನ ಸಮಯದಲ್ಲಿ ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಸಂಪೂರ್ಣ ವೈದ್ಯಕೀಯ ಪರಿಶೀಲನೆಯ ನಂತರ ಪ್ರಕರಣದ ಆಧಾರದ ಮೇಲೆ ನಿರ್ಧರಿಸಲಾಗುತ್ತದೆ. ಕ್ಯಾನ್ಸರ್, ಮಧುಮೇಹ ಮತ್ತು ಮ್ಯಾಕ್ಯುಲರ್ ಡಿಜೆನರೇಶನ್ ಹೊಂದಿರುವ ರೋಗಿಗಳು ಕಾರ್ನಿಯಾ ಕಸಿ ಬಳಕೆಗೆ ದಾನಿಗಳಾಗಿ ಅರ್ಹರಾಗಬಹುದು, ಜೊತೆಗೆ ಕನ್ನಡಕ ಅಥವಾ ಕಾಂಟ್ಯಾಕ್ಟ್ ಲೆನ್ಸ್ ಧರಿಸುವ ಅನೇಕ ರೋಗಿಗಳು ಕೂಡ ನೇತ್ರದಾನ ಮಾಡಬಹುದು.</p>
            </div>  
            
            </div>
          ) : (
            <div className="flex flex-col md:flex-row gap-6">
                <div className="w-full md:w-1/2"> 
              <h3 className="font-semibold mb-2">Why should you be a donor?</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li className="flex items-start gap-2">     <span className="text-blue-900">👁</span>
                  Age, gender, race, and quality of sight are not causes in cornea donation.
                </li>
                <li className="flex items-start gap-2">     <span className="text-blue-900">👁</span>
                  Eye donation is supported by all major religions. Some view donation as an act of charity and/or a personal choice.
                </li>
                <li className="flex items-start gap-2">     <span className="text-blue-900">👁</span>
                  Donation is a gift – there is no cost to you or your family to donate.
                </li> 
                <li className="flex items-start gap-2">    <span className="text-blue-900">👁</span>
                    Eye donation is divine. Know more about Eye donation by readings FAQs and Myth Busters.</li>
              </ul> </div>
              <div className="w-full md:w-1/2">
                <h1 className="font-semibold mb-2"> Donor Eligibility</h1>
                <p>Everyone can be an Eye Donor. Everyone is encouraged to become a donor, with the knowledge that eligibility will be determined near or at the time of death, and on a case by case basis after a thorough medical review. Patients with cancers, malignancies, diabetes, and macular degeneration may often be eligible as donors for transplant use, as well as many patients who wear glasses or contact lenses.</p>
                </div>
            </div>
          )}
        </div>
      </div>

      {/* Section 2: Image + Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left Image */}
        <div className="flex justify-center">
          <img
            src={hands}
            alt="Hands Unity"
            className=" max-w-sm"
          />
        </div>

        {/* Right Form */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            className="border border-blue-900 p-2 rounded"
            required
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Id"
            className="border border-blue-900 p-2 rounded"
            required
          />
          <input
            type="tel"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            placeholder="Mobile Number"
            className="border border-blue-900 p-2 rounded"
            required
          />

          <select 
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="border border-blue-900 p-2 rounded"
          >
            <option>Male</option>
            <option>Female</option>
          </select>

          <select 
            name="bloodGroup"
            value={formData.bloodGroup}
            onChange={handleChange}
            className="border border-blue-900 p-2 rounded"
          >
            <option>A +ve</option>
            <option>A -ve</option>
            <option>B +ve</option>
            <option>B -ve</option>
            <option>O +ve</option>
            <option>O -ve</option>
            <option>AB +ve</option>
            <option>AB -ve</option>
          </select>

          <input
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleChange}
            className="border border-blue-900 p-2 rounded"
            required
          />

          {/* Address Fields */}
          <input
            type="text"
            name="doorNo"
            value={formData.doorNo}
            onChange={handleChange}
            placeholder="Door No./ Street No."
            className="border border-blue-900 p-2 rounded"
          />
          <input
            type="text"
            name="landmark"
            value={formData.landmark}
            onChange={handleChange}
            placeholder="Landmark"
            className="border border-blue-900 p-2 rounded"
          />
          <input
            type="text"
            name="area"
            value={formData.area}
            onChange={handleChange}
            placeholder="Area"
            className="border border-blue-900 p-2 rounded"
          />
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="City"
            className="border border-blue-900 p-2 rounded"
          />
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleChange}
            placeholder="State"
            className="border border-blue-900 p-2 rounded"
          />
          <input
            type="text"
            name="pincode"
            value={formData.pincode}
            onChange={handleChange}
            placeholder="Pincode"
            className="border border-blue-900 p-2 rounded"
          />

          {/* Relative Details */}
          <input
            type="text"
            name="relativeName"
            value={formData.relativeName}
            onChange={handleChange}
            placeholder="Relative Name"
            className="border border-blue-900 p-2 rounded"
          />
          <input
            type="email"
            name="relativeEmail"
            value={formData.relativeEmail}
            onChange={handleChange}
            placeholder="Relative Email"
            className="border border-blue-900 p-2 rounded"
          />
          <input
            type="tel"
            name="relativeMobile"
            value={formData.relativeMobile}
            onChange={handleChange}
            placeholder="Relative Mobile Number"
            className="border border-blue-900 p-2 rounded"
          />

          {/* Submit Button */}
          <div className="col-span-2 flex justify-center mt-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-900 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {loading ? 'Submitting...' : 'Submit'}
            </button>
          </div>
        </form>
      </div>
    </div>



    </div>
    )
}