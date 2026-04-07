import SolutionSection from "../../components/sections/SolutionSection";
import SciencePreview from "../../components/sections/SciencePreview";

export default function TriActiveSystem({ solutionContent, scienceContent }) {
  return (
    <>
      <SolutionSection content={solutionContent} />
      <SciencePreview content={scienceContent} />
    </>
  );
}
