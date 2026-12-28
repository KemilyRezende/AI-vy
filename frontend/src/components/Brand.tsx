import Logo from "../assets/Logo.svg";
import LogoText from "../assets/Logo_text.svg";
import Asset from "../assets/assest.svg";

export function Brand() {
  return (
    <section
      className="
        flex h-full flex-col
        flex-1
        items-center justify-center
        gap-3 lg:gap-10
        w-full lg:w-1/2
        bg-cream
        px-5 py-2 lg:py-12
        "
    >
      {/* Logo */}
      <div className="flex flex-col items-center gap-1">
        <img
          className="w-50 h-auto lg:w-70"
          src={Logo}
          alt="AI.vy botanical logo"
        />
        <img className="w-30 h-auto lg:w-45" src={LogoText} alt="AI.vy" />
      </div>

      {/* Slogan */}
      <div className="flex flex-col items-center gap-2">
        <img src={Asset} alt="" className="w-15 h-auto" />

        <p
          style={{ letterSpacing: "0.06em" }}
          className="
            text-xl lg:text-2xl
            font-sans
            text-heading
            text-center
            leading-relaxed
          "
        >
          Get to know your plant.
          <br />
          Help it thrive.
        </p>

        <img src={Asset} alt="" className="w-15 h-auto rotate-180" />
      </div>
    </section>
  );
}
