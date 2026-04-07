import BeforeAfterSection from "../../components/sections/BeforeAfterSection";
import CredibilitySection from "../../components/sections/CredibilitySection";
import TestimonialsSection from "../../components/sections/TestimonialsSection";
import TrustSection from "../../components/sections/TrustSection";

export default function ProofStack({ credibility, beforeAfter, testimonials, trust }) {
  return (
    <>
      <CredibilitySection content={credibility} />
      <BeforeAfterSection content={beforeAfter} />
      <TestimonialsSection items={testimonials} />
      <TrustSection content={trust} />
    </>
  );
}
