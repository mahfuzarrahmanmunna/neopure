import Image from "next/image";
import CustomerExperience from "./components/home/CustomerExperience";
import PurificationJourney from "./components/purification/PurificationJourney";

export default function Home() {
  return (
   <>
   <PurificationJourney />
   <CustomerExperience />
   <PurificationJourney />
   </>
  );
}
