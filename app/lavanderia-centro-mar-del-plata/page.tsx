import NeighborhoodLanding from "../NeighborhoodLanding";
import { landingMetadata } from "../SeoLanding";
import { localData } from "../LocalLanding";
export const metadata = landingMetadata(localData("lavanderia-centro-mar-del-plata"));
export default function Page() { return <NeighborhoodLanding slug="lavanderia-centro-mar-del-plata" />; }
