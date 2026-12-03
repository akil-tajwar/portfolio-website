import React from "react";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import { FiSend } from "react-icons/fi";
import Reveal from "../Effects/Reveal";
import SectionHead from "../Effects/SectionHead";
import { SOCIALS } from "../data";

const swal = (t, m, i) => Swal.fire({ title: t, text: m, icon: i, background: "#0b0914", color: "#f5f3ff", confirmButtonColor: "#8b5cf6" });

const Contact = () => {
  const sendEmail = (e) => {
    e.preventDefault();
    const form = e.target;
    if (!form.user_email.value || !form.user_name.value || !form.message.value) {
      swal("Your message has not been sent", "Please fill up the required fields", "error");
      return;
    }
    emailjs.sendForm("service_h2q9jan", "template_zv7j9vr", form, "WokdTe7q4sxZ2WTJz").then(
      () => { swal("Your message has been sent", "Thank you for contacting me", "success"); form.reset(); },
      () => swal("Something went wrong", "Please try again later", "error")
    );
  };

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="lg:w-[48%] space-y-7">
          <SectionHead index="06" label="contact" title="Let's build something together." sub="Have a project or an idea? Send a message — or reach out on any of my social accounts." />
          <Reveal delay={100}>
            <form onSubmit={sendEmail} className="glass p-6 space-y-3.5">
              <div className="grid sm:grid-cols-2 gap-3.5">
                <input name="user_name" type="text" placeholder="Your name *" className="field" />
                <input name="user_email" type="text" placeholder="Email address *" className="field" />
              </div>
              <input name="user_phone" type="text" placeholder="Phone number" className="field" />
              <textarea name="message" rows={5} placeholder="Your message *" className="field resize-none" />
              <div className="flex items-center justify-between gap-4 pt-1">
                <button type="submit" className="btn-primary">Send message <FiSend /></button>
                <div className="flex gap-2">
                  {SOCIALS.map(({ name, href, Icon }) => (
                    <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}
                      className="grid place-items-center w-9 h-9 rounded-lg border border-white/15 text-white/75 hover:text-white hover:border-brand hover:bg-brand/20 transition"><Icon className="text-sm" /></a>
                  ))}
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
export default Contact;
