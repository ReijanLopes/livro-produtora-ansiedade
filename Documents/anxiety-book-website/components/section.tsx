import React from "react";

interface SectionProps extends React.HTMLAttributes<HTMLDivElement> {
  classNameBg?: string;
}

const Section = React.forwardRef<HTMLDivElement, SectionProps>(
  ({ className, children, classNameBg, ...rest }, ref) => {
    return (
      <section
        className={`w-full flex items-center justify-center px-6 ${classNameBg || ""}`}
      >
        <div
          ref={ref}
          {...rest}
          className={`w-full max-w-5xl mx-auto ${className || ""}`}
        >
          {children}
        </div>
      </section>
    );
  }
);

Section.displayName = "Section";
export default Section;
