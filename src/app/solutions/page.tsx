import { permanentRedirect } from "next/navigation";

/** Business systems now live in Selected work. */
export default function Page() {
  permanentRedirect("/portfolio");
}
