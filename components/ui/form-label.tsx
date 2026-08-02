import * as React from "react";

import { Label } from "@/components/ui/label";

export type FormLabelProps = React.ComponentProps<typeof Label>;

export function FormLabel(props: FormLabelProps) {
  return <Label {...props} />;
}
