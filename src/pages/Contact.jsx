import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import Navbar from '../components/Navbar';
import Topnav from '../components/Topnav';
import Footer from "../components/Footer";


function Contactus() {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [message, setmessage] = useState("");

  const sendemail = (e) => {
    e.preventDefault();

    const serviceid = "service_gt4pjds";
    const templateid = "template_t9564pw";
    const publickey = "RN1IAY2g2tdRE9L_S";

    const templateparams = {
      formname: name,
      formemail: email,
      message: message,
    };

    emailjs
      .send(serviceid, templateid, templateparams, publickey)
      .then(() => {
        alert("Email sent successfully ✅");
        setname("");
        setemail("");
        setmessage("");
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
      });
  };

  return ( <>
       <Topnav/>
            <Navbar/>
          
  <div className="grid md:grid-cols-2 w-full h-[600px]">


  <div className="h-full">
    <iframe
      title="Google Map"
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d94397.92539432814!2d-83.84816368489862!3d42.32258152365148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x883cac6c14603503%3A0x9e9ccc7c226832a8!2sLogan%2C%20Ann%20Arbor%2C%20Michigan%2048105!5e0!3m2!1sfr!2sus!4v1770974481073!5m2!1sfr!2sus"
      className="w-full h-full border-0"
      loading="lazy"
      allowFullScreen
    ></iframe>
  </div>


  <div className="h-full bg-gray-100 flex items-center justify-center">
    <form
      onSubmit={sendemail}
      className="bg-white p-8 rounded-lg shadow-lg w-[80%] max-w-md"
    >
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Send us your message
      </h1>

      <div className="mb-4">
        <label className="block text-sm text-gray-700">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setname(e.target.value)}
          required
          className="border border-gray-300 p-3 rounded w-full"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm text-gray-700">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setemail(e.target.value)}
          required
          className="border border-gray-300 p-3 rounded w-full"
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm text-gray-700">Message</label>
        <textarea
          value={message}
          onChange={(e) => setmessage(e.target.value)}
          required
          className="border border-gray-300 p-3 rounded w-full h-32"
        />
      </div>

      <button
        type="submit"
        className="bg-black text-white px-8 py-3 rounded-full"
      >
        SEND
      </button>
    </form>
  </div>

</div>




    <Footer/>
    </>
  );
}

export default Contactus;
