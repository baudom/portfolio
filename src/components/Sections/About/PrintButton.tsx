"use client";

import { FC } from "react";
import { IconPrinter } from "@tabler/icons-react";
import IconButton from "@/components/IconButton";

const PrintButton: FC = () => (
  <IconButton
    name="Drucken"
    className="print:hidden"
    onClick={() => window.print()}
  >
    <IconPrinter />
  </IconButton>
);

export default PrintButton;
