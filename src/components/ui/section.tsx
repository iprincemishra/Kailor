import { ReactNode } from "react";
import clsx from "clsx";

type SectionProps = {
    id?: string;
    children: ReactNode;
    className?: string
}

const Section = ({ id,
    children,
    className
}: SectionProps) => {
    return (
        <section
            id={id}
            className={clsx("py-20 md:py-28", className)}
        >
            {children}
        </section>
    )
}

export default Section