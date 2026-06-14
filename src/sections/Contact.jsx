import { useState } from "react";
import { ChevronDown } from "lucide-react";
import ReCAPTCHA from "react-google-recaptcha";

export default function ContactForm() {
  const [captchaToken, setCaptchaToken] = useState(null);

  const handleCaptcha = (value) => {
    setCaptchaToken(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!captchaToken) {
      alert("Veuillez valider le reCAPTCHA pour envoyer le formulaire.");
      return;
    }
    console.log("Formulaire prêt à être envoyé avec le token:", captchaToken);
  };

  return (
    <section className="bg-[#f5f5f5] py-24 px-4">
      <div className="max-w-5xl mx-auto">

        {/* TITRE */}
        <div className="text-center mb-16">
          <h2 className="font-black uppercase text-5xl text-[#050526] mb-6">
            Vous avez une question ?
          </h2>

          <div className="flex items-center justify-center gap-6 mb-8">
            <div className="w-14 h-[3px] bg-[#2d39ff]" />

            <p className="font-bold uppercase text-2xl text-[#111]">
              Remplissez le formulaire ci-dessous
            </p>

            <div className="w-14 h-[3px] bg-[#2d39ff]" />
          </div>

          <p className="text-gray-600 font-semibold text-lg">
            Nous vous recontactons dans les meilleurs délais.
          </p>

          <p className="text-gray-600 font-semibold text-lg">
            Notre assistance est disponible
            <span className="text-[#2d39ff] ml-2">
              24H/24, 7J/7.
            </span>
          </p>
        </div>

        {/* FORMULAIRE */}
        <div className="bg-[#eeeeee] rounded-[50px] p-10 md:p-14">

          <form className="space-y-8" onSubmit={handleSubmit}>

            {/* Ligne 1 */}
            <div className="grid md:grid-cols-2 gap-8">
              <input
                type="text"
                placeholder="Prénom"
                className="h-20 px-8 border border-slate-400 bg-white text-3xl outline-none"
                
              />

              <input
                type="text"
                placeholder="Nom"
                className="h-20 px-8 border border-slate-400 bg-white text-3xl outline-none"
              />
            </div>

            {/* Ligne 2 */}
            <div className="grid md:grid-cols-2 gap-8">
              <input
                type="email"
                placeholder="E-mail"
                className="h-20 px-8 border border-slate-400 bg-white text-3xl outline-none"
              />

              <input
                type="tel"
                placeholder="Téléphone"
                className="h-20 px-8 border border-slate-400 bg-white text-3xl outline-none"
              />
            </div>

            {/* Select */}
            <div className="relative">
              <select className="w-full h-20 px-8 border border-slate-400 text-black bg-white text-3xl appearance-none outline-none">
                <option>Type de réparation</option>
                <option>Vidéo Corporate</option>
                <option>Film Publicitaire</option>
                <option>Motion Design</option>
              </select>

              <ChevronDown
                size={34}
                className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
              />
            </div>

            {/* Adresse */}
            <input
              type="text"
              placeholder="Adresse d'intervention"
              className="w-full h-20 px-8 border border-slate-400 bg-white text-3xl outline-none"
            />

            {/* Message */}
            <textarea
              placeholder="Décrivez votre problème..."
              className="w-full h-72 p-8 border border-slate-400 bg-white text-3xl resize-none outline-none"
            />

            {/* Bas */}
            <div className="grid md:grid-cols-[1fr_400px] gap-8 items-center">

              {/* Captcha Placeholder */}
              <div className="flex justify-center md:justify-start">
                <ReCAPTCHA
                  sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
                  onChange={handleCaptcha}
                />
              </div>

              {/* Bouton */}
              <button
                type="submit"
                disabled={!captchaToken}
                className="
                  h-24
                  text-white
                  font-bold
                  text-3xl
                  transition-all
                  disabled:bg-gray-400
                  disabled:cursor-not-allowed
                  bg-[#2e56c5]
                  hover:bg-[#2448a9]
                "
              >
                Envoyer &gt;
              </button>

            </div>

            {/* RGPD */}
            <p className="text-xl text-gray-600 normal-case">
              En envoyant ce message vous acceptez notre{" "}
              <a
                href="#"
                className="underline text-red-500  text-[#2d39ff]"
              >
                politique de traitement des données personnelles
              </a>.
            </p>

          </form>
        </div>
      </div>
    </section>
  );
}