import { EntranceMotion } from "@/components/motion/EntranceMotion";
import { SplitHeading } from "@/components/ui/SplitText";
import { BookingForm } from "./BookingForm";
import "./booking.css";

export function Booking() {
  return (
    <section id="book">
      <div className="in">
        <div id="bh">
          <SplitHeading text="Pick a time and tell us what’s missing" />
          <p>
            Choose a day, add a line about the project and copy your request. Times are in Pakistan, with yours shown
            next to them if it’s different.
          </p>
        </div>
        <BookingForm />
      </div>
      <EntranceMotion
        targets="#bk"
        trigger="#bk"
        start="top 90%"
        vars={{ y: 100, scale: 0.95, duration: 1.1, ease: "power4.out", clearProps: "transform" }}
      />
    </section>
  );
}
