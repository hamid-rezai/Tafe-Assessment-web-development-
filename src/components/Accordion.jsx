import AccordionItem from "./AccordionItem.jsx";
import { offerings } from "../data/content.jsx";

export default function Accordion() {
  return (
    <div className="accordion-wrapper" role="region" aria-labelledby="offerings-heading">
      {offerings.map((offering) => (
        <AccordionItem
          key={offering.id}
          id={offering.id}
          icon={offering.icon}
          title={offering.title}>
          {offering.body}
        </AccordionItem>
      ))}
    </div>
  );
}
