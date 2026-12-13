import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";
import { withTr } from "../utils/image";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
}) => {
  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
      <Tilt
        options={{
          max: 45,
          scale: 1,
          speed: 450,
        }}
        className="bg-tertiary p-5 rounded-2xl  min-w-[360px] sm:w-[360px]"
      >
        <div
          className="w-full h-[230px] relative cursor-pointer"
          onClick={() => {
            window.open(source_code_link, "_blank");
          }}
        >
          <img
            src={withTr(image)}
            alt={name}
            loading="lazy"
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>
        <div className="mt-5">
          <h3 className="text-white font-bold text-[24px]">{name}</h3>
          <p className="text-secondary mt-4 text-[15px]">{description}</p>
        </div>
        <div className="mt-4 flex items-center justify-between flex-wrap gap-2">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <p key={tag.name} className={`${tag.color} text-[15px]`}>
                #{tag.name}
              </p>
            ))}
          </div>
          <div className="mt-2 sm:mt-0">
            <button
              onClick={() => window.open(source_code_link, "_blank")}
              className="bg-[#915eff] text-white px-4 py-2 rounded-lg hover:opacity-90 transition"
            >
              GitHub
            </button>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Things I’ve Built</p>
        <h2 className={styles.sectionHeadText}>Projects.</h2>
      </motion.div>
      <div className="w-full flex">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-3 text-secondary text-[17px] sm:text-[17px] max-w-3xl sm:leading-[30px] leading-1"
        >
          Here are some of the projects I’ve built using Python, SQLite, HTML5,
          CSS3 and JavaScript. From a responsive portfolio site to CLI and
          database-driven applications, these works reflect my hands-on
          experience with core programming concepts, CRUD operations and clean
          user experience.
        </motion.p>
      </div>
      <div className=" mt-20 flex flex-wrap gap-7">
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} {...project} index={index} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "projects");
