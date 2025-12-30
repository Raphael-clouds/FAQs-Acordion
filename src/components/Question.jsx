import React from "react";
import { useState } from "react";
import plus from "../assets/images/icon-plus.svg";
import minus from "../assets/images/icon-minus.svg";
import { motion, AnimatePresence } from "motion/react";

const Question = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };
  
  return (
    <>
      <section>
        <div className="question-conatiner" onClick={handleToggle}>
          {/* Pregunta */}
          <span>{question}</span>
          {/* Boton de mostrar/ocultar --> ANIMACIÓN */}
          <AnimatePresence initial={false}>
            {isOpen == false ? (
              // Mostrar boton de abrir --> +
              <motion.button whileTap={{ rotate: 100 }} transition={0.1} className="show-btn">
                <img src={plus} alt="plus icon" onClick={handleToggle} />
              </motion.button>
            ) : (
              // Mostrar boton de cerrar --> -
              <motion.button whileTap={{ rotate: 100 }} transition={0.1} className="show-btn">
                <img src={minus} alt="minus icon" onClick={handleToggle} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
        {/* Respuesta --> ANIMACIÓN */}
        <AnimatePresence initial={false}>
          {isOpen && (
            // Mostrar respuesta --> animacion hacia abajo y hacia arriba
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={"answer-container"}
            >
              {/* Respuesta */}
              <p>{answer}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </>
  );
};

export default Question;
