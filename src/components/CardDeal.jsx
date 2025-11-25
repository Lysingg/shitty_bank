import { card } from "../assets";
import style, { layout } from "../style";
import Button from "./Button";
import button from "./Button";
const CardDeal = () => (
  <section className={layout.section}>
    <div className={layout.sectionInfo}>
      <h2 className={style.heading2}>
        Find a better card deal <br className="sm:block hidden" /> in a few easy
        steps.
      </h2>
      <p className={`${style.paragraph} max-w-[470px] mt-5`}>
        Welcome to the ultimate course, where you will learn how to take Figma
        designs, turn them into four modern, responsive, beautifully-designed
        applications, and get hired as a front-end developer.
      </p>
      <Button style="mt-10" />
    </div>
    <div className={layout.sectionImg}>
      <img src={card} alt="card" className="w-[100%] h-[100%]" />
    </div>
  </section>
);

export default CardDeal;
