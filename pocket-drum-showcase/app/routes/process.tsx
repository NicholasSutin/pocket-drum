import { redirect } from "react-router";

/** The process record now lives at the bottom of the home page. Old links land there. */
export function loader() {
  return redirect("/#process");
}

export default function Process() {
  return null;
}
