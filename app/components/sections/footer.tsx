import Image from "next/image";
import { Camera, Clock3, MapPin, Phone, ThumbsUp } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-secondary px-6 py-14 text-background md:px-12 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Image
              src="/images/96_logo-rectangle.png"
              alt="Cafe 96"
              width={897}
              height={314}
              className="h-16 w-auto object-contain object-left"
            />
            <p className="mt-6 max-w-xs font-body text-sm leading-6 text-background/75">
              Good coffee, good food, and easy moments — all under one roof.
            </p>
          </div>

          <div>
            <h3 className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-background/60">Find us</h3>
            <address className="mt-5 flex not-italic font-body text-sm leading-6 text-background/90">
              <MapPin className="mr-3 mt-1 shrink-0" size={16} />
              96 East Café<br />
              Your neighbourhood, your city
            </address>
          </div>

          <div>
            <h3 className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-background/60">Open hours</h3>
            <p className="mt-5 flex font-body text-sm leading-6 text-background/90">
              <Clock3 className="mr-3 mt-1 shrink-0" size={16} />
              Mon - Sun<br />
              8:00 AM - 11:00 PM
            </p>
          </div>

          <div>
            <h3 className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-background/60">Get in touch</h3>
            <a href="tel:+910000000000" className="mt-5 flex font-body text-sm text-background/90 transition-opacity hover:opacity-65">
              <Phone className="mr-3 shrink-0" size={16} />
              +91 00000 00000
            </a>
            <div className="mt-6 flex gap-3">
              <a href="#" aria-label="Instagram" className="flex size-10 items-center justify-center rounded-full border border-background/30 transition-colors hover:bg-background hover:text-primary">
                <Camera size={18} strokeWidth={1.7} />
              </a>
              <a href="#" aria-label="Facebook" className="flex size-10 items-center justify-center rounded-full border border-background/30 transition-colors hover:bg-background hover:text-primary">
                <ThumbsUp size={18} strokeWidth={1.7} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-background/20 pt-6 font-body text-xs uppercase tracking-[0.14em] text-background/55">
          © 2026 96 East Café. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
