import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";
import { achievements, certifications } from "../constants";

const Card = ({ index, eyebrow, title, body }) => (
  <Tilt className="xs:w-[320px] w-full">
    <motion.div
      variants={fadeIn("up", "spring", index * 0.2, 0.75)}
      className="w-full green-pink-gradient shadow-card rounded-[20px] p-[1px]"
    >
      <div className="bg-tertiary rounded-[20px] py-6 px-7 min-h-[190px] flex flex-col gap-3">
        <p className="text-[#915eff] text-[13px] font-semibold uppercase tracking-wider">
          {eyebrow}
        </p>
        <h3 className="text-white text-[20px] font-bold leading-snug">
          {title}
        </h3>
        {body && <p className="text-secondary text-[14px]">{body}</p>}
      </div>
    </motion.div>
  </Tilt>
);

const Achievements = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Problem solving & learning</p>
        <h2 className={styles.sectionHeadText}>Programming Achievements.</h2>
      </motion.div>

      <div className="mt-14 flex flex-wrap gap-7">
        {achievements.map((a, i) => (
          <Card
            key={a.platform}
            index={i}
            eyebrow="Coding Practice"
            title={a.platform}
            body={a.description}
          />
        ))}
      </div>

      <motion.div variants={textVariant()} className="mt-24">
        <p className={styles.sectionSubText}>Courses completed</p>
        <h2 className={styles.sectionHeadText}>Certifications.</h2>
      </motion.div>

      <div className="mt-14 flex flex-wrap gap-7">
        {certifications.map((c, i) => (
          <Card
            key={c.title}
            index={i}
            eyebrow={c.issuer}
            title={c.title}
            body={c.detail}
          />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Achievements, "achievements");
